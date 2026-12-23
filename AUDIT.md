# AUDIT — Aeralis (runtime, headless SwiftShader)
Sumber: `qa/playtest.mjs` + `window.__AERALIS__.audit()` di browser headless. FPS headless = SwiftShader di VM bersama (load tinggi), BUKAN GPU desktop asli — jangan dipakai menilai performa desktop.

## Ukuran (definisi eksplisit)
- Sable Dawn: radius 9.400 → luas π·9400² = 277.591.127 unit².
- Aeralis: radius playable 66.468 → luas 13.879.540.711 unit² (π·66468²), diameter 132.936.
- Rasio luas terukur audit: **50,000×** (target 50× ±3% ✅), linear 7,07×.

## Streaming
- Chunk 2.048; total chunk pusat-di-cakram dunia: **3.313**; ter-load di sekitar pemain: **25/25 (5×5)** ✅.
- Seed deterministik per chunk; chunk jauh di-dispose; hero pulau dibangun <8.200, dibuang >9.800; impostor LOD pulau jauh >9.200.
- Fast travel ke Gurun Kristal terverifikasi: chunk kembali 25/25, hero zona baru ter-load.

## Penempatan & jalan (sampel chunk ter-load)
- Rumah sampel (desa): pelanggaran di air/di jalan **0**; pohon sampel: pelanggaran **0** (audit runtime, beberapa lokasi).
- Lebar jalan desa terukur dari geometri ribbon: rata-rata **10,000** (400 sampel) ✅ konstan.
- Lebar jembatan gantung: **8,000** ✅ konstan.
- Tidak ada bangunan melayang tak sengaja: penempatan ditolak bila di luar tanah pulau / di jalan / lereng curam; sisi bawah pulau meruncing + akar + kristal.

## Render ter-load (contoh lokasi)
- Desa hub: ±357 draw call, ±200k segitiga. Gurun kristal: ±405 draw call, ±115k segitiga. Hujan kampung nelayan: ±741 draw call, ±213k segitiga.
- Instancing per chunk untuk rumah/pohon/kristal/rumput/props; LOD segmen terrain per ring; fog; 1 shadow mengikuti pemain.

## Playtest otomatis (0 console/page error)
- Load chunk 25/25 ✅ · jalan kaki bergerak ✅ · glider dari ketinggian ✅ · naik naga (F) mode mount ✅ · terbang naik+ maju ✅ · fast travel zona jauh + streaming ✅ · malam+hujan ✅ · peta besar terbuka ✅.

## Gun-unslop self-audit (jujur, fondasi)
Skor **17/24**. Kuat: identitas pulau terbang terbaca, landmark biome beda, naga detail, densitas desa, aktivitas lengkap, HUD bersih. Lemah: pohon masih lollipop low-poly, rumah modular sederhana, vista spawn belum sekuat konsep (air terjun belum dominan di frame pertama), impostor pulau jauh datar, tekstur prosedural terbatas, NPC belum dialog bercabang. Perbaikan entry 24 Des: vista spawn, variasi pohon/rumah, shader air/awan, interior tambahan.
