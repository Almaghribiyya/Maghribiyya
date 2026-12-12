# Panduan aset dan sumber visual

## Sudah disertakan

| Aset | Berkas | Asal dan izin |
|---|---|---|
| Latar pembuka | `src/village.ts`, fungsi `paintVillage` | Gambar orisinal berbasis petak Canvas, dibuat untuk proyek. Ukuran menyesuaikan viewport. |
| Logo judul | `src/village.ts`, fungsi `paintLogo` | Pola huruf orisinal. Padanan teks tersedia di `index.html`. |
| Simbol paket | `public/paket.svg` | Ikon vektor orisinal. |
| Plus Jakarta Sans | Paket npm `@fontsource-variable/plus-jakarta-sans` | [Proyek Tokotype](https://github.com/tokotype/PlusJakartaSans), [spesimen](https://fonts.google.com/specimen/Plus+Jakarta+Sans), SIL OFL 1.1. [Salinan izin](public/lisensi/plus-jakarta-sans.txt). |
| Pixelify Sans | Paket npm `@fontsource-variable/pixelify-sans` | [Proyek Pixelify Sans](https://github.com/eifetx/Pixelify-Sans), [spesimen](https://fonts.google.com/specimen/Pixelify+Sans), SIL OFL 1.1. [Salinan izin](public/lisensi/pixelify-sans.txt). |

Paket npm direproduksi lewat lockfile. Vite menyertakan font dalam hasil lokal. Simpan dua berkas lisensi jika menyebarkan font. Jika mengganti versi, periksa lisensi distribusi baru.

## Papan referensi internet

Tautan berikut memberi arah komposisi. Tidak ada gambar, musik, sprite atau tangkapan layar dari halaman ini di dalam proyek. Bila menggunakan media luar secara langsung, periksa izin per berkas dan ikuti ketentuannya.

| Rujukan | Hal yang diamati | Olahan untuk Maghribiyya |
|---|---|---|
| [Mojiken — A Space for the Unbound, prolog](https://mojiken.itch.io/asftu-prologue) | Suasana jalan kecil Indonesia dan warna langit | Susun denah top-down sendiri. Gunakan siluet pohon, genteng dan kabel yang jarang. Buat semua tokoh baru. |
| [Sunhead — Carto, galeri pers](https://sunheadgames.com/en/press/carto/) | Cara membedakan tujuan dari bentuk dan landmark | Tetapkan posisi pintu tetap. Saat malam ubah detail yang dapat dibandingkan di buku. |
| [Gang Omah UGM, Kotagede](https://commons.wikimedia.org/wiki/File:Gang_Omah_UGM_Yogyakarta.jpg) | Lebar gang, dinding dan skala pejalan kaki | Pisahkan gang yang cukup untuk berjalan dan jalan motor di pintu masuk. |
| [Sawah di Klaten](https://commons.wikimedia.org/wiki/File:Pemandangan_Desa_di_Klaten%2CJawa_Tengah.jpg) | Kedalaman terbuka di pinggir kampung | Sederhanakan menjadi bidang hijau berkabut dengan dua lapisan pematang. |
| [Warung di Indonesia](https://commons.wikimedia.org/wiki/Category:Shops_in_Indonesia) | Ritme etalase dan dagangan | Tenda garis, kaleng biskuit, saset tanpa merek. |
| [Motor bebek Indonesia](https://commons.wikimedia.org/wiki/Category:Honda_Astrea_Supra) | Proporsi roda, rangka dan sadel era 2000 | Hilangkan merek. Buat motor dengan rak paket dan warna ekspedisi. |
| [Radio portabel](https://commons.wikimedia.org/wiki/File:Radio_saku_portable_Precison_PS-303.jpg) | Kisi speaker, dial analog, penunjuk frekuensi | Buat panel fiktif dengan tiga garis yang dapat dihitung dan lima kanal. |

Foto masa kini membantu memahami bentuk benda dan ruang. Periksa kembali ketepatan zaman. Hilangkan QR, smartphone, pembayaran nirsentuh, dan logo kontemporer dari dunia 2003.

## Daftar produksi M1–M5

| Kelompok | Isi minimum | Uji penerimaan |
|---|---|---|
| Denah | 10 titik, jalan, sungai, jembatan, sawah, persimpangan, lapangan | Semua pintu bisa dipilih, jembatan satu-satunya jalur melintasi sungai |
| Bangunan | 10 fasad termasuk perubahan No. 0, No. 6, bengkel | Perbedaan terbaca saat warna dihilangkan |
| Tokoh | 2 kurir, 7 warga, motor, kucing, potret | Ada variasi pakaian, siluet, arah hadap dan aktivitas |
| Suasana | Sore, senja, malam, hujan, kabut, daun dan lampu | Kondisi ringan dan reduced motion mempertahankan arti |
| Barang | Buku, resi, radio, peta sore/malam, selebaran, foto, kaset dua sisi, plat nomor | Teks berada dalam DOM, dapat dibaca tanpa lagu atau efek |
| Audio | Satu motif 3 nada, gitar sederhana, 5 kanal, rintik, sepeda, ketukan, daun, jangkrik | Gunakan not buatan sendiri. Jangan menyiarkan stasiun sungguhan. Tidak ada rekaman ucapan. |

## Resep produksi

1. Tentukan ID lokasi, warna utama, bentuk atap, titik pintu dan satu ciri unik. Contoh rumah No. 6 memakai kisi persegi. Rumah No. 0 memakai bulan sabit.
2. Gambar ubin dan sprite dengan pola warna kecil atau editor piksel, lalu simpan sumber yang dapat disunting. Satukan animasi sejenis dalam satu atlas jika ukurannya lebih kecil. Gunakan nama berkas huruf kecil.
3. Simpan data vektor atau gambar di `src/assets/` agar Vite membuat nama berisi hash. Sisakan `public/` untuk objek yang harus punya nama tetap. Jangan menaruh naskah cerita atau berkas proyek di sana.
4. Ambil ambience dari rekaman sendiri, sintesis Web Audio, atau materi yang izinnya jelas. Simpan transkrip dalam JSON. Tunda audio sampai ada interaksi.
5. Untuk setiap tambahan catat ID, path, pencipta, URL asal, tanggal akses, lisensi, bukti izin, perubahan, serta kredit yang harus tampil. Bila atribusi perlu tampil ke pengunjung, sediakan panel Kredit sebelum publikasi.

## Aset hasil implementasi

Aset visual dan bunyi baru dibuat untuk SALAH ALAMAT. Seluruh sumber hasil implementasi berada di repositori. Papan referensi di atas menjadi acuan bentuk dan suasana. Aset distribusi terdiri dari hasil gambar Canvas, audio sintetis dan dua font berlisensi SIL OFL 1.1.

| Aset | Berkas sumber | Detail |
|---|---|---|
| Lanskap kampung dan cuplikan buku | `src/world/places.json`, `src/world/map.ts`, `src/world/pixels.ts` | Dunia 640 × 416 px, pintu mengikuti koordinat STORY.md. Jembatan, sungai, sawah, lapangan, fasad, kisi persegi, kisi bulan sabit dan variasi tiga fase. |
| Kurir, warga, motor dan potret | `src/world/pixels.ts`, `src/world/view.ts`, `src/game.ts` | Dua pilih kurir, tujuh warga, motor bebek, kucing dan potret warga 64 × 64 px. Jangkar sprite berada di kaki atau roda. |
| Artefak dan panel | `src/world/props.ts`, `src/game.css`, `src/receipt.ts` | Foto dua sisi, kuitansi, selebaran, kaset dua sisi, catatan dan label kuningan. Artefak Canvas 128 × 64 px dan PNG akhir 880 × 1160 px. |
| Musik, radio, ambience dan transkrip | `src/audio.ts`, `src/content/radio.json` | Not dan pola asli proyek disintesis melalui Web Audio. Berkas audio jaringan 0 byte. |
| Empat variasi kampung pembuka | `src/village.ts` | Genangan, fasad hilang, kampung sepi, atau sebuah paket di pinggir jalan. |
