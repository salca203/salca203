#!/usr/bin/env python3
"""Erhöht die Versionsnummer (Cache-Busting) in js/config.js und allen ?v=-Angaben in index.html.
Aufruf im Projektordner:  python3 tools/bump-version.py"""
import re, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
cfg = root/'js'/'config.js'
t = cfg.read_text(encoding='utf-8')
old = int(re.search(r"VER='(\d+)'", t).group(1)); new = old + 1
cfg.write_text(t.replace(f"VER='{old}'", f"VER='{new}'"), encoding='utf-8')
idx = root/'index.html'
h = idx.read_text(encoding='utf-8')
idx.write_text(re.sub(r'\?v=\d+', f'?v={new}', h), encoding='utf-8')
print(f'Version {old} -> {new}')
