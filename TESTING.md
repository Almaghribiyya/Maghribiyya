# Pemeriksaan mutu · SALAH ALAMAT

## Bukti paket awal M0

Contoh pembuka selesai sampai pembacaan resi. Jalur sesudah tombol **Kembali ke awal** belum disambungkan. Uji aturan di luar UI menggunakan fungsi TypeScript. Hasil berikut berlaku untuk M0 saja.

| Pemeriksaan | Hasil |
|---|---|
| TypeScript, ESLint, Prettier | Lulus |
| Vitest | 5 uji lulus, termasuk matriks 96 kombinasi |
| Playwright | 2 skenario × 4 profil, 8 lulus |
| Vite | Build berhasil |
| Wrangler | Dry-run berhasil dengan direktori dist tanpa binding. Uji lokal memeriksa beranda, ikon, lisensi dan respons 404. |
| Perangkat fisik, cerita utuh, publikasi | Belum diuji |

Jalankan dari folder dengan `package.json`.

```sh
npm ci
npx playwright install chromium webkit
npm run verify
npm run build
npm run test:e2e
npm run cf:check
```

Playwright menyalakan server Vite sendiri pada port 4173. Hentikan preview yang memakai port itu sebelum pengujian. Di Linux, bila ada dependensi sistem yang belum tersedia, ikuti [panduan peramban Playwright](https://playwright.dev/docs/browsers). Dua variabel opsional `SA_CHROMIUM` dan `SA_WEBKIT` menerima path biner Chromium atau WebKit khusus Playwright yang kompatibel. Biarkan kosong untuk instalasi standar. Lingkungan verifikasi paket memakai Chromium 158 dan WebKit 27.2 yang dijalankan melalui kedua variabel itu.

## Profil otomatis

| Proyek | Mesin | Dimensi CSS | Perilaku |
|---|---|---|---|
| desktop | Chromium | 1366 × 768 | Klik dan keyboard |
| android | Chromium | 360 × 800 | Tap dan DPR 2 |
| ios | WebKit | 390 × 844 | Tap dan DPR 2 |
| landscape | WebKit | 740 × 360 | Tap, DPR 2, reduced motion |

Nama proyek mengacu pada simulasi. Gunakan perangkat sungguhan untuk memeriksa tinggi bilah peramban, gestur kembali, download PNG, sentuhan, audio dan penggunaan memori. Uji pembuka mencakup penolakan nama spasi, nama mirip tag HTML, tanggal, lebar dialog, tombol kembali, Escape dan pemulihan fokus.

## Uji yang ditambahkan saat implementasi

- **M1** — uji setiap pasangan pintu, 10 × 9. Semua jalur barat–timur melintasi jembatan, hanya jalan utama menggunakan motor. Ketuk tiga tujuan cepat. Hanya interaksi terakhir yang terbuka. Di 320 × 568, 360 × 800, 390 × 844, 740 × 360 dan 1366 × 768, periksa fokus, keterbacaan, gulir, serta margin aman.
- **M2** — kunjungi tiga saksi dalam keenam urutan. Pemain tak bisa maju tanpa satu saksi. Ulang dialog tidak menggandakan catatan. H1/H2 muncul setelah satu/dua kesalahan. Ketuk petunjuk tanpa mengubah skor.
- **M3** — pilihan kanal salah tanpa konfirmasi tidak dikenai penalti. Konfirmasi jawaban salah dua kali, lalu pulih. Uji komponen radio dengan tap saja, tombol panah, dan audio gagal. Bandingkan teks dan gambar saat P5. Buktikan setiap fase mempertahankan petunjuk yang diperlukan. Uji hidden/visible saat panel terbuka dan pastikan efek muncul paling banyak sekali.
- **M4** — jalankan tabel rute di bawah dalam konteks browser bersih. Tidak menggunakan setelan state tersembunyi. Periksa resi hasil unduhan dan latar kunjungan berikutnya. Mulai lagi, pastikan ending sebelumnya tidak mengaktifkan bukti perjalanan baru.
- **M5** — isi semua slot, batalkan timpa, ekspor A lalu impor ke C dan cek B tidak berubah. Uji file kosong, JSON rusak, versi asing, ID lokasi salah, karakter HTML, angka negatif, bukti mustahil dan ukuran lebih dari 64 KiB. Kegagalan mempertahankan data lama. Uji localStorage ditolak, kuota terlampaui, refresh dan pemulihan tanpa penalti berulang. Uji rotasi dengan papan ketik, pembesaran teks dan fokus modal.
- **M6** — ukur transfer dari cache kosong sampai tombol pertama aktif, target di bawah 3 MB dan batas kerja 5 MB. Ukur audio terpisah. Profilkan perjalanan 30 detik dengan target 30 FPS pada perangkat sasaran. Periksa preferensi gerak, suara mati, kontras, navigasi keyboard dan pembaca layar. Ukur durasi perjalanan orang yang belum tahu solusi. Catat hasil sebenarnya dan perangkatnya.

### Rute acuan UI · mengandung jawaban

Selesaikan `biru → studio → 101.3 → 17.30 → tua` setelah bukti wajib tiap tahap. Satu rute resmi harus selesai tanpa memutar audio, mengganti tab atau memuat riwayat lama.

| ID akhir | Pilihan Yati | Bukti tambahan | Kesalahan | Kiriman akhir | Skor |
|---|---|---|---:|---|---:|
| tepat | dengar | foto saja | 0 | Serahkan pada Nisa | 100 |
| salah | buru | tidak ada | 1 | Selipkan di No. 6 | 95 |
| kembali | dengar | keduanya | 0 | Retur | 100 |
| nol | dengar | keduanya | 2 | Serahkan pada Nisa | 90 |

Periksa batas rahasia dengan tiga kesalahan dan semua bukti. Harus menjadi `tepat` dengan nilai 85. Matriks domain menjalankan 2 respons × 2 status foto × 2 status sisi B × 4 jumlah kesalahan (0, 2, 3, 21) × 3 keputusan. Hasil yang diharapkan 30 tepat, 32 salah, 32 kembali, 2 nol. Ini distribusi kasus uji, bukan peluang ending pemain.

## Sebelum terbit

Periksa `dist` untuk tautan hilang, nama aset kapitalisasi berbeda, folder dev, kunci, file penyimpanan, atau bahan artikel yang terbawa. Uji `npm run cf:dev` lalu buka alamat lokal yang tercetak. Periksa root, reload, ikon, font, 404, serta dua lisensi. Verifikasi kode status dengan alat jaringan peramban. `npm run cf:check` hanya memeriksa pemaketan. Rilis memerlukan instruksi publikasi terpisah.

### Catatan lingkungan M0

Pemeriksaan lokal tambahan pada mesin pengemasan menggunakan alamat loopback 127.0.0.1 karena mesin tersebut membatasi enumerasi antarmuka jaringan. Penyesuaian hanya dipakai di proses uji lokal, di luar paket. Beranda, ikon dan lisensi menghasilkan HTTP 200. Jalur tak dikenal dan dokumen pengembang menghasilkan halaman 404 khusus. Build dan dry-run dijalankan dengan konfigurasi proyek standar.

## Hasil rilis lokal · 12 Desember 2026

| Pemeriksaan | Hasil |
|---|---|
| Node dan validasi | Node 24.24.0. `npm run verify` lulus TypeScript, ESLint, Prettier dan 27 uji Vitest. Termasuk 90 rute pintu, keenam urutan saksi, 96 kombinasi akhir serta validasi simpanan. |
| Playwright | `npm run test:e2e` menghasilkan 66 lulus, 0 gagal, 6 dilewati sesuai profil, dari 72 kasus. Enam lewati berasal dari uji klik cepat khusus desktop dan uji teks 200% serta rotasi khusus profil sentuh Android. |
| Empat akhir | Tepat Waktu 100, Salah Alamat 95, Kembali ke Pengirim 100, dan Resi Nomor Nol 90 masing-masing lulus pada keempat profil. Tiga kesalahan dengan dua bukti opsional menghasilkan Tepat Waktu 85. Header dan dimensi PNG 880 × 1160 px terverifikasi pada unduhan. |
| Regresi frame WebKit | Rute WebKit sempat melewati batas waktu karena durasi pada frame lambat terpotong. Regresi memakai jeda frame 180 ms. Pengujian gagal sebelum perbaikan dan lulus di empat profil setelah waktu sisa dipakai pada ruas berikutnya. Kekeliruan validasi nama Unicode juga diperbaiki dan diuji dalam unit UTF-16. |
| Produksi | `npm run build` lulus. Folder `dist` berisi 14 berkas fisik dengan total 262.270 byte, termasuk font dan lisensi. `npm run cf:check` lulus dengan Wrangler 4.173.1 dan membaca 16 entri aset. |
| Workers lokal | `npm run cf:dev -- --ip 127.0.0.1 --port 8787`. Beranda, JavaScript, CSS, ikon, font dan kedua lisensi berhasil dimuat. Rute tak dikenal dan `/STORY.md` mengembalikan 404 khusus. Daftar aset di server lokal sempat tertinggal setelah build ketika watcher Windows dinonaktifkan. Restart lokal memuat build terbaru. |
| Transfer pertama | 98.208 byte dari cache kosong sebelum interaksi di Chromium desktop dan profil 360 × 800. Termasuk header menurut Resource Timing. Isi respons 96.408 byte. Audio sintetis menambah 0 byte permintaan media. |
| Performa dan aksesibilitas | Rata-rata 60 callback requestAnimationFrame per detik selama 30 detik navigasi emulasi Chromium Android pada mesin uji. Playwright menguji fokus, tap, keyboard, teks 200% dan rotasi. Sampel tujuh pasangan warna teks utama pada latar solid memiliki rasio 8,50:1 atau lebih. Audio berhasil diaktifkan melalui tombol di Chromium produksi dan slider keyboard mencapai kelima kanal. |
| Pemeriksaan visual | Pembuka dan denah produksi diperiksa di 1366 × 768 DPR 1 dan 360 × 800 DPR 2. Uji M3 menyimpan tangkapan sore, senja dan malam. Tangkapan lokal ada di `test-results/`. |

### Uji yang masih perlu dilakukan di perangkat fisik

- Selesaikan satu permainan dengan pemain baru yang belum tahu jawaban. Ukur durasi baca dan eksplorasi terhadap target 5–15 menit.
- Di Safari iPhone dan Chrome Android, coba keyboard virtual, tombol kembali, rotasi saat panel terbuka, pembesaran teks, VoiceOver atau TalkBack, dan kelancaran pada perangkat yang dayanya lebih rendah.
- Coba audio melalui speaker dan headset. Periksa perilaku setelah panggilan atau perpindahan tab. Uji unduh PNG ke penyimpanan perangkat serta opsi berbagi bila tersedia.
