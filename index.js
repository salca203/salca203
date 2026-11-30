// Spielezimmer-Relay: reicht Schachzüge zwischen zwei Browsern weiter.
// Ein Durable Object pro Raumcode. Keine Konten, keine Namen; Räume werden nach 24 h ohne Aktivität gelöscht.
import { DurableObject } from "cloudflare:workers";

const J = JSON.stringify;
const ok = (x) => Array.isArray(x) && x.length >= 2 && x.length <= 4 &&
  Number.isInteger(x[0]) && x[0] >= 0 && x[0] < 64 && Number.isInteger(x[1]) && x[1] >= 0 && x[1] < 64 &&
  (x[2] === undefined || x[2] === null || typeof x[2] === "string") &&
  (x[3] === undefined || x[3] === null || typeof x[3] === "string") &&
  J(x).length < 40;

export class Room extends DurableObject {
  async fetch() {
    const p = new WebSocketPair();
    this.ctx.acceptWebSocket(p[1]);
    return new Response(null, { status: 101, webSocket: p[0] });
  }
  seatOf(ws) { const a = ws.deserializeAttachment(); return a ? a.seat : -1; }
  others(ws, seat) { return this.ctx.getWebSockets().filter((w) => w !== ws && this.seatOf(w) === seat); }
  async webSocketMessage(ws, raw) {
    if (typeof raw !== "string" || raw.length > 400) return;
    let m; try { m = JSON.parse(raw); } catch { return; }
    let st = await this.ctx.storage.get("s");
    if (m.t === "join") {
      const tok = String(m.tok || "");
      if (tok.length < 16 || tok.length > 64) { ws.close(1008, "tok"); return; }
      if (!st) {
        if (!m.c) { ws.send(J({ t: "err", e: "nf" })); ws.close(1000, "nf"); return; }
        st = { tok: [], moves: [] };
      } else if (m.c && st.tok.indexOf(tok) < 0) { ws.send(J({ t: "err", e: "taken" })); ws.close(1000, "taken"); return; }
      let seat = st.tok.indexOf(tok);
      if (seat < 0) {
        if (st.tok.length >= 2) { ws.send(J({ t: "err", e: "full" })); ws.close(1000, "full"); return; }
        seat = st.tok.push(tok) - 1;
      }
      await this.ctx.storage.put("s", st);
      await this.ctx.storage.setAlarm(Date.now() + 864e5);
      for (const w of this.others(ws, seat)) { try { w.send(J({ t: "err", e: "dup" })); w.close(1000, "dup"); } catch {} }
      ws.serializeAttachment({ seat });
      const opp = this.others(ws, 1 - seat).length > 0;
      ws.send(J({ t: "hi", seat, moves: st.moves, opp }));
      for (const w of this.others(ws, 1 - seat)) w.send(J({ t: "opp", on: 1 }));
    } else if (m.t === "mv") {
      const seat = this.seatOf(ws);
      if (seat < 0 || !st || st.tok.length < 2 || !ok(m.m)) return;
      if (st.moves.length % 2 !== seat) return; // Weiß beginnt, dann abwechselnd
      st.moves.push(m.m);
      await this.ctx.storage.put("s", st);
      await this.ctx.storage.setAlarm(Date.now() + 864e5);
      for (const w of this.others(ws, 1 - seat)) w.send(J({ t: "mv", m: m.m, n: st.moves.length }));
    }
  }
  async webSocketClose(ws) {
    const seat = this.seatOf(ws);
    if (seat < 0 || this.others(ws, seat).length) return;
    for (const w of this.others(ws, 1 - seat)) { try { w.send(J({ t: "opp", on: 0 })); } catch {} }
  }
  async webSocketError(ws) { await this.webSocketClose(ws); }
  async alarm() { await this.ctx.storage.deleteAll(); }
}

export default {
  async fetch(req, env) {
    const u = new URL(req.url);
    if (u.pathname !== "/ws") return new Response("Spielezimmer-Relay läuft.", { status: 200 });
    if (req.headers.get("Upgrade") !== "websocket") return new Response("WebSocket erforderlich", { status: 426 });
    if (env.ALLOWED_ORIGIN && req.headers.get("Origin") !== env.ALLOWED_ORIGIN) return new Response("Origin nicht erlaubt", { status: 403 });
    const room = (u.searchParams.get("r") || "").toUpperCase();
    if (!/^[A-HJ-NP-Z2-9]{5}$/.test(room)) return new Response("Ungültiger Code", { status: 400 });
    return env.ROOMS.getByName(room).fetch(req);
  },
};
