# BLUEPRINT — Aeralis: Kepulauan Langit (terkunci, audit ±3%)
Angka blueprint = angka kode (`window.__AERALIS__.audit()`). Perubahan desain: blueprint dulu, baru kode (Aturan B2).
Desktop-first keyboard+mouse, tanpa sentuh. Dimensi: 3D sejati, kamera miring 2.5D-diorama (pitch awal 0,34 rad, jarak 118, zoom 42–420).

## 1. Konsep
Janji: open world pulau terbang yang bisa dijelajahi bebas naik naga angin, desa hidup, quest masuk akal.
Pembeda: 27 pulau bernama berbiome beda ornamen, rute langit berpenanda, cuaca+siang-malam, NPC berkegiatan.
Batas scope: satu file HTML + three.js lokal, offline, tanpa gacha/pay-to-win (Bagian H: tidak ada — tidak ada mata uang beli, semua hadiah dari bermain), tanpa combat.

## 2. Dunia / map terukur — skala terkunci (Gun 24 Des: maks 200× Sable)
**1 unit = 1 meter** di peta. Radius playable **132.936 m (132,9 km)**, lebar dunia/diameter **265.872 m (265,9 km)**, luas π·132.936² = **55.518.162.844 m² (55.518 km²) = 200,0×** Sable Dawn (radius 9.400 m, luas 277.591.127 m²). Chunk **2.048 m**, ter-load **5×5=25**, total chunk pusat-di-cakram **13.229**.
Catatan jujur skala: karakter/bangunan gaya diorama diperbesar agar terbaca dari kamera miring; angka meter/km di atas adalah ukuran peta, kecepatan di bawah kecepatan gameplay. Speedometer menampilkan km/jam asli (m/detik × 3,6).

### Kecepatan terkunci (`SPEED` di kode)
| Gerak | m/detik | km/jam | Catatan |
|---|---|---|---|
| Jalan | 62 | 223 | WASD |
| Lari | 118 | 425 | Shift |
| Glider | 235 | 846 | tahan Space saat jatuh, turun maks 58 m/detik |
| Naga melayang/idle | 300 | 1.080 | tanpa W |
| Naga cruise | 720 | 2.592 | W |
| Naga boost | 1.250 | 4.500 | W+Shift |
| Naga naik/turun | 330 | 1.188 | Space/C |
| Fast travel | seketika | — | klik pulau di peta (M) / tombol 1–9, chunk tujuan dimuat ulang |

### Waktu tempuh per bagian peta (menit, garis lurus)
| Rute (jarak) | Jalan | Lari | Glider | Naga cruise | Naga boost |
|---|---|---|---|---|---|
| Melintasi Desa Langit (10,4 km) | 2,80 | 1,47 | 0,74 | 0,24 | 0,14 |
| Pusat: hub → Hutan Jamur (19,3 km) | 5,19 | 2,73 | 1,37 | 0,45 | 0,26 |
| Dalam: hub → Mercusuar Langit (73,7 km) | 19,81 | 10,41 | 5,23 | 1,71 | 0,98 |
| Luar: hub → Air Terjun Raksasa (103,2 km) | 27,74 | 14,58 | 7,32 | 2,39 | 1,38 |
| Tepi: hub → Ladang Lavender (118,9 km) | 31,96 | 16,79 | 8,43 | 2,75 | 1,59 |
| Ujung ke ujung / diameter (265,9 km) | 71,47 | 37,55 | 18,86 | 6,15 | 3,54 |
Bagian peta: Pusat 0–30 km dari hub (5 pulau), Dalam 30–70 km (8 pulau), Luar 70–110 km (12 pulau), Tepi 110–132,9 km (2 pulau + pulau pengisi). Jalan kaki antar-pulau memang tidak praktis (laut awan) — naga/glider/fast-travel adalah alat tempuh utama, sesuai janji open world terbang.

### 27 pulau bernama (pusat m, radius m, jarak dari hub km)
Desa Langit Aeralis 0,0 r5.200 (0) · Hutan Jamur -15.600,-11.300 r4.200 (19,3) · Gurun Kristal 18.400,9.900 r4.600 (20,9) · Puncak Beku -25.500,15.600 r4.800 (29,9) · Bara Vulkanik 12.700,-26.900 r5.000 (29,7) · Reruntuhan Kuno -39.600,-22.600 r4.600 (45,6) · Danau Langit 33.900,-15.600 r4.400 (37,3) · Hutan Hujan -12.700,36.800 r5.400 (38,9) · Savana Angin 45.300,22.600 r5.000 (50,6) · Mercusuar 62.200,-39.600 r3.000 (73,7) · Pasar Terapung -50.900,4.200 r4.200 (51,1) · Karst Biru 28.300,45.300 r4.800 (53,4) · Kampung Nelayan -31.100,-48.100 r4.000 (57,3) · Kota Pelabuhan Senja 82.000,25.500 r5.400 (85,9) · Taman Bunga -73.500,42.400 r4.600 (84,9) · Perpustakaan Awan 87.700,-48.100 r4.400 (100,0) · Kebun Teh -90.500,-31.100 r5.200 (95,7) · Observatorium 42.400,87.700 r4.200 (97,4) · Desa Kincir -42.400,82.000 r5.000 (92,3) · Tambang Ungu 96.200,59.400 r4.600 (113,1) · Kuil Matahari -99.000,11.300 r4.400 (99,6) · Pelabuhan Paus 17.000,-96.200 r4.800 (97,7) · Hutan Aurora -67.900,-73.500 r5.000 (100,1) · Pasar Malam 73.500,-82.000 r4.600 (110,1) · Air Terjun Raksasa -17.000,101.800 r5.600 (103,2) · Benteng Awan 107.500,-11.300 r4.200 (108,1) · Ladang Lavender -107.500,-50.900 r5.000 (118,9).
Pulau pengisi deterministik grid 11.000 m (22% kosong) mengisi sela antar-pulau bernama agar densitas POI tidak runtuh di 200×; batu melayang + laut awan y=-950 m (respawn hub, tanpa soft-lock). Radius pulau bernama tidak diubah (densitas lokal tetap), yang diskalakan jarak antar-pulau ×√2 dari versi 100×.
Jalan desa lebar konstan **10,0 m**, jembatan gantung **8,0 m** — diaudit geometri. Penempatan ditolak di jalan/air/lereng curam/di luar tanah: target pelanggaran 0.
25 rute langit antar-pulau, penanda melayang tiap ±6.500 m (audit `routeBeacons`).

## 3. Karakter / NPC / kendaraan
Pemain manusia proporsional; naga angin tunggangan (F naik/turun, Space naik, C turun, Shift boost, G raungan).
NPC per pulau bernama+berperan (daftar nama/peran/sapa di kode `NPC_ROLES`, mis. Tabib Sari, Pak Bram, Lila kartografer, Nelayan Raka), rutinitas jalan/duduk/kerja, melambai+menyapa saat dekat, payung saat hujan. Variasi hijab/topi/rok/sayap kain/anak.
Makhluk: burung berkelompok, ubur-ubur melayang, paus langit, kupu-kupu, kunang-kunang, kucing/anjing, ayam awan, kapal udara ambient.

## 4. Mekanik + angka balance
WASD+mouse orbit, Shift lari, Space lompat/tahan jatuh=glider, E interaksi, M peta klik fast travel, 1–9 hub, H bantuan, N mute, T cuaca, Y waktu, Esc menu/pause.
Konten: **4 quest berantai** (pemberi+alasan→tujuan→hadiah 180/200/220/250), **6 delivery** antar-pulau berputar (+20 ambil/+150 antar), balap **8 cincin** (+60/cincin, +250 selesai), **63 kristal** (+40), **9 titik foto** (+80), sapa 3 warga (+15, +120 selesai), mancing Danau Langit (+25).
**Tamat:** 4 quest selesai = layar tamat "Festival Angin" + skor akhir, lalu lanjut free-roam (dunia bereaksi: lampion festival menyala di desa, warga menyapa sebagai pahlawan festival). Delivery/kristal/foto tetap bisa dilanjutkan; tidak ada sumber daya kunci yang bisa habis permanen.

## 5. UI/HUD + identitas visual tema (C4)
Identitas Aeralis: palet biru langit+emas lonceng+parchment gelap; tipografi Georgia serif judul + Verdana meta; panel sudut 12px garis emas tipis; ikon = glif ✦ + label teks (0 emoji ikon); ornamen kompas+ukiran angin; gerak toast meluncur 250ms.
HUD: objektif (prioritas 1) > meta skor/jam/cuaca/pulau > kompas > minimap lingkaran > prompt E > speedometer. Teks terkecil 12px, kontras panel gelap vs teks terang ≥4,5:1.
Keadaan: loading "Menyiapkan kepulauan…" sampai chunk pertama siap; kosong = objektif selalu ada; error = panel gaya game + tombol muat ulang; 0 popup native; hapus progres konfirmasi 2 langkah gaya game.

## 6. Tutorial (G, 7 aturan)
5 langkah sambil main, ≤2 baris/langkah, selesai karena dilakukan: (1) WASD jalan, (2) mouse kamera, (3) F naik naga, (4) Space terbang naik, (5) M peta. Tombol "Lewati" sejak langkah 1, bisa dibuka lagi dari menu, Esc/settings tetap bisa dibuka, target selesai <2 menit.

## 7. Save + pengaturan (E)
Save `aeralis.save.v1` berversi (skema 1) + backup 1 generasi `aeralis.save.bak`; tulis backup dulu baru utama; korup = pulihkan backup + pemberitahuan, bukan reset diam-diam. Autosave tiap 10 dtk + sesudah quest/delivery/kristal/foto; indikator "Tersimpan HH:MM" di meta. Isi: skor, quest+progres, delivery, kristal/foto terkumpul, posisi, jam dunia, tutorial, tamat.
Pengaturan `aeralis.settings.v1` persisten: volume 0–100 (default 80), sensitivitas kamera 50–150% (default 100), bayangan on/off (default on), mute. Bisa diubah dari menu pause di tengah main.

## 8. Suara (J) + performa (D7)
WebAudio prosedural satu dunia: angin, burung, lonceng desa, air terjun dekat, pasar, kepak+raungan naga, hujan, guntur; chime beda per kepentingan (kristal 1175Hz, quest 1046Hz, delivery 880Hz). Volume/mute persisten, 0 clipping (gain master ≤0,8).
Performa: streaming chunk antrian ≤3/frame saat main, dispose chunk jauh, instancing, LOD terrain per ring, fog, 1 shadow mengikuti pemain. Anggaran: draw call desa <600 (terukur 543), segitiga ter-load <300k (diukur audit). FPS headless SwiftShader ≠ GPU desktop — dilaporkan jujur, tidak diklaim.

## Wajib / dilarang tema (C1)
Wajib: dunia terukur+zoning; NPC bernama berkegiatan; quest masuk akal dunia; gerak hidup (angin/naga/air terjun/kunang).
Dilarang: NPC patung; bangunan di laut awan/puncak tanpa penopang; quest template generik; pulau beda warna doang (tiap biome ornamen+makhluk khas); emoji jadi ikon; popup native.

## 9. Naga angin BESAR + monster penghuni (Gun, 24 Des 03:23–03:26 WIB)
Naga angin skala 2,25× model awal: panjang ±340 m diorama, bentang sayap ±370 m — dominan vs pemain (±11 m) dan rumah desa; kepala 1,28× bertanduk ganda+frill+brow, sisik pelat dua warna + cincin perut, sayap membran dua lapis oranye-merah berjari 4 + cakar sayap, ekor 8 segmen bergelombang per segmen + sirip ganda, pelana merah-emas + tas samping. Animasi: kepak + twist sayap, ekor undulasi fase, leher/kepala, banking halus (lerp) saat belok. Kamera mount jarak ≥330 agar terbaca; pemain duduk di pelana.
Monster bernama per habitat (sapa lore sekali saat <1.500 m, terikat quest):
- **Rokh Angin** (garuda raksasa, Savana Angin, lingkaran terbang r2.600) — bulu hadiah Festival Angin; sayap 2 sendi kepak berfase.
- **Banaspati** (kura-kura pulau, Danau Langit, berenang lingkaran r1.900) — cangkang taman+pohon+pondok; sirip dayung, kepala menoleh.
- **Silir** (roh angin, hub Desa Langit, hover) — pemandu cincin Festival Angin; 5 pita udara berputar.
- **Penjaga Tambang** (golem kristal, Gurun Kristal, patroli) — bangun bila kristal diambil, peringatan Tabib Sari; lengan/kaki ayun jalan, inti kristal berputar.
- **Kawah** (salamander bara, Bara Vulkanik, patroli) — sisik menyala sebelum gunung batuk; ekor gelombang, kaki scuttle.
- **Lentera** (peri jamur, Hutan Jamur, hover) — penuntun kristal hijau; lompat-lompat, topi bergoyang, cahaya berdenyut.

## Vegetasi & hutan padat (Gun 24 Des 03:53 WIB — pohon seragam/tidak ada besar/hutan tidak padat)
- Spesies per biome: broadleaf bercabang multi-blob (hutan/desa/reruntuhan), emergent+bambu (hutan hujan),
  pinus 3 lapis (salju, 6% raksasa 120–165 m), palem miring 6 pelepah (danau/nelayan),
  akasia payung pipih (savana), jamur raksasa 2,6–4,2× (hutan jamur), pohon mati bercabang (vulkanik).
- Ukuran lognormal 0,5–2,65× (tinggi ±18–127 m) + **raksasa kuno landmark 155–240 m**, kanopi 145–225 m,
  akar banir 6, cabang 6 — peluang 1,6% di hutan hujan/hutan/reruntuhan/jamur, ≥175 m dari jalan.
- Densitas per biome (hutan hujan .97, hutan .95, jamur .85, salju .78, desa .34) × rumpun noise
  (grove padat/clearing); attempt chunk ring0 1.250 pohon + 1.600 lapisan bawah, ring1 640+620, ring2 280+140.
- Lapisan bawah: semak, pakis, anakan, kayu tumbang, bunga, jamur kecil — tanah hutan tidak kosong.
- Jalan tetap bersih: pohon ≥16 m, kanopi besar ≥52 m, raksasa ≥175 m, semak ≥11 m dari sumbu jalan.
- Semua instanced (trunk/branch/canopy/bush/fern/log/bamboo/flower); audit hutan hujan: 7.343 pohon
  ter-sample 25 chunk, pelanggaran 0, error 0, rasio dunia tetap 200,000×.
