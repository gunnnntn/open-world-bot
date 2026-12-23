# AUDIT 16 ATURAN — Aeralis: Kepulauan Langit (24 Des 2026, sebelum bounty buka 07:00 WIB)
Acuan: `~/workspace/ATURAN-GAME-GUN.md` (induk) + aturan-utama 01/02/11/12/13/14/16 + aturan-600 + dimensi 2.5D.
Bukti: `window.__AERALIS__.audit()` headless SwiftShader (FPS BUKAN GPU desktop), playtest QA, screenshot `screenshots/`.
Skala terkunci Gun: **200× Sable, 1 unit = 1 meter, diameter 265,9 km** (detail + kecepatan + waktu tempuh di BLUEPRINT.md §2).

## Skor per grup (sebelum → sesudah perbaikan)
| # | Grup aturan | Sebelum | Sesudah | Bukti / catatan |
|---|---|---|---|---|
| 1 | Anti-AI-slop + detail kecil (A) | 2/5 emoji jadi ikon, menu basi 13 pulau/39 kristal | 4/5 | 0 emoji ikon (grep bersih, sisa glif ✦ ornamen), menu 27 pulau/63 kristal/4 quest, HUD objektif>meta>kompas. Kurang: pohon/rumah masih modular low-poly |
| 2 | Blueprint ±3% (B) | 1/5 blueprint 50×, README/menu beda angka | 5/5 | Blueprint ditulis ulang: 8 bagian, angka=audit (radius 132.936, rasio 200,000, jalan 10,000, jembatan 8,000, chunk 25/25 dari 13.229) |
| 3 | Per-tema wajib/dilarang + identitas (C) | 3/5 | 4/5 | Wajib/dilarang + 6 identitas visual terkunci blueprint §5; biome beda ornamen. Uji grayscale antar-tema belum dilakukan |
| 4 | 9 wajib: QA/bukti/feedback/performa/push/jujur (D) | 3/5 | 4/5 | Loading+error gaya game, 0 popup native, toast feedback, performa dilaporkan jujur headless. Draw call desa 543 (anggaran blueprint <600) |
| 5 | Save aman + pengaturan (E) | 0/5 tidak ada save/setting | 5/5 | Save v1+backup, korup→pulihkan (teruji), autosave 10 dtk+indikator, setting volume/sensitivitas/bayangan/mute persisten (teruji reload: 35/130 bertahan), hapus progres konfirmasi 2 langkah |
| 6 | Tamat tanpa soft-lock (F) | 2/5 quest selesai tanpa akhir | 4/5 | 4 quest = layar tamat Festival Angin + lanjut free-roam (teruji), jatuh=respawn hub, Esc/peta selalu jalan keluar. Playthrough manual penuh belum |
| 7 | Tutorial 7 aturan (G) | 1/5 dinding teks menu saja | 5/5 | 5 langkah sambil main, selesai karena dilakukan (teruji WASD→langkah 2), Lewati sejak langkah 1 (teruji), bisa dibuka lagi dari menu |
| 8 | Adil tanpa pay-to-win/gacha (H) | 5/5 | 5/5 | Tidak ada gacha/mata uang beli — ditulis eksplisit blueprint §1; semua hadiah dari bermain |
| 9 | Konten+NPC+dunia bereaksi (I) | 3/5 NPC tanpa nama | 4/5 | NPC bernama+berperan menyapa (Tabib Sari, Pak Bram, Lila, dll), 4 quest+6 delivery+8 cincin+63 kristal+9 foto; tamat→lampion festival menyala di desa |
| 10 | Suara satu dunia (J) | 3/5 mute tidak persisten | 4/5 | WebAudio prosedural angin/burung/lonceng/air terjun/pasar/naga/hujan/guntur, chime per kepentingan, volume+mute persisten. Tanpa suara karakter (tidak ada dialog suara) |
| 11 | Dimensi 2.5D | 4/5 | 4/5 | 3D sejati kamera miring pitch 0,34, zoom 42–420, HUD tidak menutup objektif |
| 12 | QA (16) | 3/5 | 4/5 | Screenshot menu/tutorial/settings/ending/village/map/aerial/outer, 0 console/page error, audit angka. FPS desktop asli belum terukur |
| 17 | Isi bangunan/interior (baru 03:13) | 2/5 | 2/5 | Penginapan Senja berinterior (meja/bangku/konter/rak/perapian/lampu); rumah lain masih kulit luar — pekerjaan entry |

**Total kasar: 31/60 → 49/60.** Sisa kelemahan jujur: visual modular (pohon lollipop, rumah kotak), interior baru 1 bangunan, FPS GPU asli belum terukur, playthrough manual penuh belum, uji grayscale C4 belum.

## Angka audit 200× (terukur)
Radius 132.936 m · diameter 265.872 m (265,9 km) · luas 55.518.162.844 m² · rasio **200,000×** Sable · chunk 13.229 total, 25 ter-load · 27 pulau · 25 rute · 355 penanda rute · rumah sampel 508 pelanggaran 0 · pohon 2.255 pelanggaran 0 · jalan 10,000 m · jembatan 8,000 m · densitas: rata-rata 2.751 m ke tepi pulau terdekat (100×: 2.828 m — densitas TIDAK runtuh karena pulau pengisi grid 11 km), maks 12.037 m · fast travel ke pulau tepi (Lavender) chunk kembali 25/25 · 0 error.
Kecepatan: jalan 62, lari 118, glider 235, naga cruise 720, boost 1.250 m/detik. Diameter: cruise 6,15 menit, boost 3,54 menit, glider 18,86 menit (tabel lengkap blueprint §2).

## Perbaikan yang dikerjakan sesi ini
1. Blueprint ditulis ulang akurat (200×, meter/km, kecepatan, waktu tempuh per bagian peta, save/tutorial/tamat/identitas/wajib-dilarang).
2. Skala dunia 100×→200×: jarak pulau ×√2, koordinat quest/delivery/foto/interaksi ikut, penanda rute 243→355, langit/awan/kamera diskalakan, speedometer km/jam jujur (×3,6).
3. Save aman v1+backup+autosave+indikator; pengaturan persisten; hapus progres 2 langkah.
4. Tutorial 5 langkah bisa dilewati + dibuka lagi.
5. Tamat Festival Angin + lampion dunia bereaksi + lanjut free-roam.
6. NPC bernama+berperan; 0 emoji ikon; loading+error gaya game; teks basi (13 pulau/39 kristal/94.000) dibersihkan semua.
