# BLUEPRINT — Aeralis: Kepulauan Langit (satu potong demi satu potong)
Blueprint = game, audit ±3% via `window.__AERALIS__.audit()`.

## 0. Ukuran
Sable Dawn radius 9.400 → luas 277.591.127 unit². 100× = 13.879.556.344 unit² → **radius playable 66.468**, diameter 132.936, linear 7,07×. Chunk 2.048, ter-load **5×5=25**, total chunk pusat-di-cakram dihitung audit.

## 1. Pulau / biome
| Pulau | Pusat | Radius | Y dasar | Biome/isi |
|---|---|---|---|---|
| Desa Langit Aeralis (hub, spawn) | 0,0 | 5.200 | 0 | desa, pasar, lonceng, penginapan interior, dermaga kapal udara, air terjun |
| Hutan Jamur Bercahaya | -11.000,-8.000 | 4.200 | 350 | jamur raksasa glow, kunang-kunang |
| Gurun Kristal | 13.000,7.000 | 4.600 | -250 | pasir, kristal ungu raksasa, kaktus kristal |
| Puncak Beku | -18.000,11.000 | 4.800 | 700 | salju, pinus bersalju, danau beku |
| Bara Vulkanik | 9.000,-19.000 | 5.000 | 150 | kerucut vulkan, lava, asap, batu bara |
| Reruntuhan Kuno | -28.000,-16.000 | 4.600 | 500 | pilar, gerbang, obelisk runtuh |
| Danau Langit | 24.000,-11.000 | 4.400 | 250 | danau di puncak, dermaga, air terjun |
| Hutan Hujan Air Terjun | -9.000,26.000 | 5.400 | 100 | pohon raksasa, 3 air terjun, sungai |
| Savana Angin | 32.000,16.000 | 5.000 | -100 | akasia payung, rumput kering |
| Mercusuar Langit | 44.000,-28.000 | 3.000 | 450 | mercusuar belang, berkas berputar malam |
| Pasar Terapung Udara | -36.000,3.000 | 4.200 | 200 | kios, kapal udara tambat, balon |
| Karst Kristal Biru | 20.000,32.000 | 4.800 | 600 | menara karst, kristal biru |
| Kampung Nelayan Awan | -22.000,-34.000 | 4.000 | -350 | rumah warna, jemuran, jaring awan |
Pulau kecil pengisi deterministik (grid 14.000) + batu melayang + laut awan di y=-950. Landmark segitiga: vulkan, mercusuar, air terjun, kristal raksasa, menara lonceng.

## 2. Terrain pulau
Height analitik per pulau (kubah + noise fbm; vulkan kerucut+kawah; danau cekungan; desa diratakan di pusat) + tepi meruncing turun. Sisi bawah: kerucut batu terbalik terdisplace + akar melengkung + kristal menggantung (hero saat dekat). Warna vertex per biome + pita pasir/buih tepi danau.

## 3. Jalan / jembatan
Jalan desa segmen lurus **lebar konstan 10,0**, marka tepi; jembatan gantung antar-pulau dekat **lebar 8,0** papan+tali melengkung sag. Audit mengukur geometri. Penempatan ditolak di jalan / di luar tanah pulau → 0 melayang tak sengaja.

## 4. Bangunan / hero
Rumah modular instanced (badan warna, atap pelana/limas, jendela menyala malam, cerobong berasap hero), kios pasar, pagar, lampu, papan tanda teks fiktif, bangku, peti/tong, jemuran. Hero per pulau <7.500 dibangun, >9.000 dibuang: penginapan interior, menara lonceng, mercusuar, gerbang reruntuhan, dermaga+kapal udara, jamur/kristal raksasa, air terjun+kabut.

## 5. Aktivitas
Delivery antar-pulau berantai, balap cincin langit berurutan, 39 kristal (30 tersebar + 9 jejak spawn) collectible, titik foto landmark, quest desa (bicara NPC). HUD objektif + beacon + skor.

## 6. NPC / makhluk
Manusia proporsional (torso meruncing, lengan/kaki 2 segmen, rambut/hijab/topi, sayap kain kecil sebagian warga langit), rutinitas jalan/duduk/kerja, sapa+balon kata, payung hujan. Burung langit berkelompok+hinggap, ubur-ubur melayang berdenyut, paus langit ambient jauh, kupu-kupu, kunang-kunang, kucing, ayam awan menyebar.

## 7. Cuaca / siang-malam / suara
Siklus kontinu matahari/bulan/bintang/langit/fog/lampu malam/glow desa. Cuaca cerah/berawan/hujan/badai petir/kabut + genangan + payung. WebAudio prosedural: angin, burung, lonceng, air terjun dekat, pasar, kepak naga, hujan, guntur; mute N. T ganti cuaca, Y majukan waktu (QA).

## 8. Traversal desktop
WASD+mouse orbit, Shift lari, Space lompat / tahan saat jatuh = glider, F naik/turun naga angin (terbang WASD, Space naik, C turun, Shift boost, G raung/klakson langit), E interaksi, M peta klik hub fast travel, 1-9 hub, H bantuan, Esc menu. Jatuh ke laut awan → respawn hub. Tanpa sentuh.

## 9. UI & performa
Menu, HUD objektif/skor/jam/cuaca/pulau, kompas, minimap, peta besar nama pulau+marker, speedometer terbang, prompt, toast. Streaming chunk antrian ≤4/frame, dispose, instancing, LOD segmen 40/28/18, rumput ring dekat, fog, 1 shadow mengikuti pemain. FPS headless SwiftShader ≠ GPU asli (caveat jujur).
