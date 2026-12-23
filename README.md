# Aeralis: Kepulauan Langit — fondasi open world pulau terbang
Fondasi proof (bukan entry make.fun; bounty buka 24 Des 2026 07:00 WIB, builder fresh saat itu).
Desktop-first keyboard+mouse, tanpa kontrol sentuh.

- `RESEARCH.md` — isi/kenapa harus bagus/kenapa bisa bagus, checklist detail, riset kompetitor, pola pemenang yang diadopsi orisinal.
- `BLUEPRINT.md` — blueprint satu potong demi satu potong, angka terukur audit ±3%.
- `game/index.html` — game offline satu file + `game/vendor/three.min.js` lokal (tanpa CDN).
- `screenshots/` — screenshot asli dari game (headless SwiftShader).
- `qa/playtest.mjs` + `qa/report.json` — playtest otomatis + audit runtime.

Main: buka `game/index.html` lewat server lokal, klik "Mulai Terbang".
WASD jalan, Shift lari, Space lompat/glider, F naga, E interaksi, M peta/fast travel, H bantuan, N mute.
Dunia radius 66.468 unit = 100× luas Sable Dawn (9.400), chunk 2.048 streaming 5×5.
