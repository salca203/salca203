#!/usr/bin/env python3
"""Baut aus index.html + css/ + js/ wieder EINE einzelne Datei (dist/index-single.html),
z. B. zum Weitergeben oder Testen. Aufruf im Projektordner:  python3 tools/build-single.py"""
import re, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
h = (root/'index.html').read_text(encoding='utf-8')
rd = lambda p: (root/p.split('?')[0]).read_text(encoding='utf-8')
css = ''.join(rd(m) for m in re.findall(r'<link rel="stylesheet" href="([^"]+)">\n?', h))
h = re.sub(r'<link rel="stylesheet" href="[^"]+">\n?', '', h)
h = h.replace('</head>', '<style>' + css + '</style></head>', 1)
h = re.sub(r'<script defer src="([^"]+)"></script>\n?', lambda m: '<script>' + rd(m.group(1)) + '</script>\n', h)
h = h.replace("script-src 'self'", "script-src 'unsafe-inline'")
(root/'dist').mkdir(exist_ok=True)
(root/'dist'/'index-single.html').write_text(h, encoding='utf-8')
print('dist/index-single.html geschrieben,', len(h)//1024, 'KB')
