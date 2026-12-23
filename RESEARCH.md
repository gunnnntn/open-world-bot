# RESEARCH — "Aeralis: Kepulauan Langit" (fantasi pulau terbang)
23 Des 2026 · Fondasi saja, BUKAN entry make.fun (bounty buka 24 Des 2026 07:00 WIB, builder fresh saat itu).
Konsep dipilih Gun: **"Bangun fantasi pulau terbang"**. Desktop-first: "Untuk game bounty jangan mikirin hp" — detail/densitas desktop maksimal, keyboard+mouse, TANPA kontrol sentuh. Gaya orisinal, tanpa meniru IP mana pun (bukan Avatar/Ghibli).

## Isinya apa aja yang bagus
1. **Dunia terasa lived-in/alive**: NPC berutinitas, makhluk langit (burung, ubur-ubur melayang, paus langit), cuaca & siang-malam berubah, soundscape berlapis. Main sejam tanpa misi tetap terhibur.
2. **Landmark mengundang (triangle rule)**: gunung berapi melayang, mercusuar langit, air terjun jatuh ke awan, kristal raksasa bercahaya terlihat dari jauh → rasa penasaran menarik pemain → di tujuan ada aktivitas/collectible/foto.
3. **Densitas > luas kosong**: tiap pulau biome berbeda padat detail; laut awan + pulau kecil pengisi + batu melayang membuat perjalanan antar-pulau tidak kosong.
4. **Detail kecil sistemik**: jendela menyala malam, asap cerobong, jemuran bergoyang, lonceng desa, kunang-kunang, daun jatuh, genangan setelah hujan, payung NPC, debu langkah, burung hinggap. Detail yang bereaksi > pajangan.
5. **Street/path dressing**: jalan desa terbaca karena ritme lampu, pagar, bangku, peti/tong, papan tanda, kios pasar, kerb — penempatan mengikuti zona & ritme, bukan acak.
6. **Traversal adalah gameplay**: jalan kaki di pulau, glider antar-pulau, tunggangan naga angin, jembatan gantung, kapal udara ambient + fast travel hub. Vertikalitas = eksplorasi.
7. **Loop rasa penasaran**: lihat pulau/landmark → terbang → temukan quest/delivery/cincin balap/kristal/foto → lihat pulau berikutnya.

## Kenapa harus bagus
- Open world dinilai dari rasa tempat & momen (senja di desa langit, air terjun ke laut awan, malam kunang-kunang), bukan angka radius. Peta 50× kosong kalah dari slice padat yang hidup.
- Detail kecil = bukti kualitas tercepat di screenshot/video pendek; pembeda dari AI-slop generik.
- Densitas area ter-load menentukan kesan 30 detik pertama; streaming membuat luas raksasa mungkin tanpa mengorbankan densitas lokal.

## Kenapa bisa bagus (mekanisme)
- **Chunk streaming deterministik**: radius playable 66.468 (50× luas Sable Dawn 9.400), chunk 2.048, hanya 5×5=25 ter-load, seed per chunk, chunk jauh dibuang.
- **Instancing per chunk** (pohon/kristal/rumah/props/rumput), **LOD rings + fog**, hero pulau (sisi bawah meruncing+akar/kristal, air terjun, pasar, mercusuar) hanya saat dekat.
- **Penempatan berbasis aturan + audit angka**: tidak ada rumah/pohon melayang tak sengaja (semua di tanah pulau, jauh dari jalan), lebar jalan/jembatan konstan terukur, sisi bawah pulau meruncing berbatu + akar/kristal.
- **Sistem hidup murah**: NPC/makhluk hanya di pulau aktif; cuaca/siang-malam/suara WebAudio prosedural; partikel satu Points per sistem.
- **Budget desktop**: shadow, densitas, jarak pandang untuk GPU desktop; tanpa kompromi HP/sentuh.

## Checklist detail (prioritas × fase)
| Detail | Prioritas | Fondasi | Entry 24 Des |
|---|---|---|---|
| Streaming 5×5, seed, dispose, instancing, fog, LOD | MUST | ✅ | poles |
| 13 pulau biome beda + pulau pengisi + laut awan | MUST | ✅ | tambah POI |
| Sisi bawah pulau meruncing + akar + kristal bawah | MUST | ✅ | — |
| Air terjun jatuh ke langit/awan + kabut | MUST | ✅ | — |
| Kristal bercahaya (gurun, karst, bawah pulau, collectible) | MUST | ✅ | — |
| Desa langit: rumah, pasar, lonceng, penginapan interior | MUST | ✅ | +interior |
| Jalan desa lebar konstan 10 + jembatan gantung lebar 8 | MUST | ✅ | — |
| NPC proporsional rutinitas/sapa/payung hujan | MUST | ✅ | dialog cabang |
| Makhluk: burung langit, ubur-ubur melayang, paus langit, kupu-kupu, kunang-kunang, kucing, ayam awan | MUST | ✅ | tambah |
| Tunggangan naga angin detail + glider + kapal udara | MUST | ✅ | fisika poles |
| Siang-malam, matahari/bulan/bintang, awan bergerak | MUST | ✅ | — |
| Cuaca cerah/berawan/hujan/badai/kabut + genangan | MUST | ✅ | — |
| Soundscape prosedural (angin, burung, lonceng, air terjun, pasar, naga) + mute | MUST | ✅ | — |
| Minimap + peta besar + fast travel hub | MUST | ✅ | — |
| Aktivitas: delivery antar-pulau, balap cincin langit, collect kristal, foto landmark, quest desa | MUST | ✅ | quest chain |
| Jemuran, pagar, lampu, papan tanda, bangku, peti/tong, asap cerobong, daun jatuh, debu | MUST | ✅ | — |
| Ekonomi toko penuh, multiplayer | NICE | ⏳/❌ | pertimbangkan |

## Sumber
- Reddit r/videogames — open world yang bagus = lived-in/alive: https://reddit.com/r/videogames/comments/1ojwvsa/what_in_your_opinion_makes_an_open_world_a_good
- Reddit r/IndieGaming — dense compact vs large empty maps: https://reddit.com/r/IndieGaming/comments/1qaqmi3/what_makes_exploration_feel_rewarding_to_you_in
- Reddit r/gamedev — ideal density: https://reddit.com/r/gamedev/comments/198f010/is_there_an_ideal_density_for_openworld_games
- Captured Worlds — dress a street: zones, rhythm, clutter: https://capturedworlds.com/guides/how-to-dress-a-street-in-a-game
- Captured Worlds — open-world city asset checklist: https://capturedworlds.com/guides/open-world-city-asset-checklist
- IGN — 101 Amazing Little Details in RDR2: https://ign.com/en/ps4/153454/feature/101-amazing-little-details-in-red-dead-redemption-2
- IGN — Rockstar open worlds "exist when you're not in them": https://ign.com/articles/2018/05/04/how-rockstar-is-making-its-open-worlds-even-better
- Red Bull — 18 best little details RDR2: https://redbull.com/us-en/red-dead-redemption-2-cool-details
- GitHub boona13/threejs-grass-water-shaders: https://github.com/boona13/threejs-grass-water-shaders
- GitHub AskAlice/threejs-worldgen: https://github.com/AskAlice/threejs-worldgen
- GitHub theshanergy/three-terrain: https://github.com/theshanergy/three-terrain
Catatan jujur: GeekChamp/Analytics Insight/Audioscene disebut brief; yang terverifikasi langsung sesi ini sumber di atas — URL tak tercek tidak dikarang.

## Riset kompetitor bounty (pola saja, tanpa meniru desain/IP)
### Entry open-world/game bounty pada umumnya
Mayoritas entry berupa: arena/peta datar satu biome, aset primitif generik (kotak/bola), UI seadanya, tanpa landmark terbaca, screenshot pertama berupa tanah kosong + langit polos, fun baru terasa setelah membaca instruksi. Yang menonjol di blind round biasanya: satu vista kuat langsung terlihat, siluet dunia unik dalam 1 frame, warna/kontras berani tapi rapi, gerak langsung menyenangkan (terbang/meluncur/kecepatan), dan sinyal poles (UI bersih, bayangan, partikel, suara).

### Apa yang menang di blind round
1. **10 detik pertama**: spawn langsung menghadap vista terbaik (bukan tembok/tanah), ada gerakan hidup (air terjun, burung, NPC, awan), objektif jelas tanpa membaca manual.
2. **Screenshot/thumbnail appeal**: komposisi segitiga landmark, kedalaman (foreground-midground-background), satu warna aksen bercahaya (kristal/lampu malam) di atas palet harmonis.
3. **Immediate fun**: satu tombol langsung memberi rasa terbang/meluncur/cepat; bukan jalan kaki lambat ke konten.
4. **Polish signals**: UI rapi, tipografi konsisten, bayangan lembut, fog kedalaman, animasi idle, suara prosedural, tidak ada aset melayang/tembus.

### Pola final kita sebelumnya (semua $0)
- Lantern Skies peringkat 2.034; Sable Dawn unranked/~6.036; Escape Room 8.313/11.759.
- Pola kegagalan bersama: kesan pertama/visual polish kalah dari field — vista pembuka lemah, dunia terbaca generik/kosong di frame pertama, detail kecil tidak terlihat di screenshot, fun tidak instan. Bukan kurang luas/fitur di atas kertas, tapi kurang "wow terbaca dalam 3 detik".
- Pelajaran: luas 50× hanya angka pendukung; yang dijual adalah slice padat + vista + gerak instan. Screenshot adalah iklan game di blind round.

### Bagaimana desain pulau terbang mengalahkan pola itu
- **Instant wow aerial vista**: spawn di tepi desa hub menghadap air terjun jatuh ke laut awan + pulau-pulau berlapis + kristal bercahaya + naga tunggangan siap di samping — satu frame berisi foreground (desa/jemuran/lampu), midground (air terjun/jembatan), background (vulkan/mercusuar/awan).
- **Landmark terbaca**: tiap pulau siluet+warna biome beda, terlihat dari hub; navigasi tanpa peta pun jalan.
- **Fun instan**: Space tahan = glider, F = naga terbang; pemain terbang dalam <10 detik dari spawn.
- **Dense detail slice**: hub dipadatkan (pasar, lonceng, kios, NPC, hewan, jemuran, asap) agar screenshot dekat pun hidup.
- **Screenshot malam**: lampu jendela + kunang-kunang + kristal glow + berkas mercusuar = thumbnail kedua yang kuat.
- Kamera default spawn disetel sudut screenshot-worthy (bukan sudut netral), FOV lebar desktop, fog memberi kedalaman tanpa mengaburkan landmark.

## Pola pemenang yang diadopsi (direkreasi orisinal, tanpa aset/kode/IP/logo lawan)
| Pola terbukti menang | Rekreasi orisinal di Aeralis |
|---|---|
| Komposisi screenshot rule-of-thirds: foreground-midground-background berlapis | Spawn di tepi desa: foreground jemuran/lampu/naga, midground desa+air terjun+jembatan, background pulau berlapis+vulkan/mercusuar di laut awan; kamera default sudut vista, bukan netral |
| Warna jenuh terkontrol + golden hour | Default spawn sore emas (matahari rendah, langit oranye-biru, fog hangat), palet biome jenuh tapi harmonis, satu aksen glow (kristal/lampu) |
| HUD bersih minimal, objektif besar terbaca | Satu panel objektif besar kiri-atas, kompas tipis, minimap bulat; tanpa dinding teks |
| 10 detik pertama fun instan | Naga siap di samping spawn (F terbang), Space glider, jejak kristal bercahaya dari spawn menuntun mata ke air terjun |
| Struktur aktivitas pemenang: race ring, collectible, delivery, foto, quest ber-marker+reward | Balap 8 cincin langit berurutan+timer, 39 kristal (30 tersebar + 9 jejak spawn), delivery antar-pulau berantai, 5 titik foto landmark, quest sapa warga — semua beacon marker + skor reward + toast |
| Sinyal poles: bayangan, fog kedalaman, animasi idle, suara | Shadow mengikuti pemain, fog berlapis, NPC/hewan animasi, soundscape prosedural |
Semua pola adalah bahasa visual/struktur umum genre, digambar & dikode ulang dari nol dengan identitas kepulauan langit orisinal.

## Upgrade 100x + tampilan 2.5D (24 Des 2026, arahan Gun)
- Ukuran: radius 94.000, luas 27.759.112.700 unit2 = 100,000x Sable Dawn (277.591.127), linear 10x.
- Isi map (riset POI density): traversal speed menentukan skala; landmark terlihat dari banyak zona; jarak antar hal menarik dibatasi. 27 pulau bernama (14 pulau luar baru: kota pelabuhan, taman bunga, perpustakaan awan, kebun teh, observatorium, desa kincir, tambang kristal ungu, kuil matahari, pelabuhan paus, hutan pinus aurora, pasar malam, air terjun raksasa, benteng awan, ladang lavender) + pulau pengisi grid 11.000 (78% terisi) + 25 rute langit berpenanda melayang + garis rute di peta.
- Tampilan map: ikon biome per pulau, legenda, kompas mawar, skala, garis rute putus-putus, minimap bundar utara-di-atas.
- NPC: tes siluet — variasi tinggi/anak, syal, ransel+gulungan, celemek, topi cap, rambut panjang, janggut, kacamata, hijab, topi jerami, rok, sayap; palet kulit 6, kain 12.
- 2.5D look, dunia 3D asli: kamera telephoto FOV 36 (ortho-leaning), flat-shading semua material, 3 lapis siluet pulau parallax, warna painterly disiplin, diorama. Traversal/glider/naga tetap 3D bebas.
- Animasi realistis: naga kepak sayap+ekor bergelombang+leher/kepala+bob+banking; paus ekor/sirip; ubur-ubur denyut; burung/kupu kepak; NPC jalan/duduk/kerja/lambai/payung hujan; rumput+kanopi pohon goyang angin (shader); air terjun mengalir; awan melayang; kapal udara bob+roll+propeller; bendera/jemuran berkibar.
- Quest masuk akal: Tabib Sari (daun jamur obat), Pak Bram (lensa mercusuar), Lila kartografer (foto air terjun raksasa), Festival Angin (balap cincin) — pemberi+alasan+tujuan+hadiah+dialog selesai. Delivery antar kota/pasar malam ditambah.
