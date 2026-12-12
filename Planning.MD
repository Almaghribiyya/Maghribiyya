# SALAH ALAMAT · Rencana implementasi

**Target rilis** — cerita satu kali duduk, 5–15 menit. Kemajuan implementasi dan pemeriksaan khusus rilis dicatat di bawah.

## M0 · Paket awal

- [x] Contoh judul piksel, profil, dan pembacaan resi.
- [x] Aturan domain `src/core/rules.ts` dan uji 96 kombinasi akhir.
- [x] Konfigurasi tipe, lint, format, Vitest, Playwright, dan Wrangler.
- [x] Spesifikasi kreatif, referensi visual, prompt, serta empat alur kerja Codex.

M0 menyediakan judul, profil dan resi. `src/village.ts` menggambar pembuka. Denah top-down, aturan perjalanan dan cerita dimainkan melalui alur M1–M5.

## M1 · Dari resi ke kampung

Landasan M0. Gunakan `maghribiyya-web` dan `maghribiyya-piksel`.

- [x] Pindahkan teks judul, formulir dan resi ke kamus `src/content/id.json`. Pertahankan judul HTML dan deskripsi statis untuk akses awal. Sambungkan nama dan avatar ke state. Ubah tombol resi menjadi **Cari alamat**. Pindahkan tes kembali ke awal ke tombol Tutup.
- [x] Bangun `src/world/` dengan ubin, lapisan, daftar lokasi dalam JSON, simpul serta sisi untuk jalur di STORY.md. Validasi ID unik dan tepat 10 tujuan. Uji jalur dari setiap pintu ke sembilan pintu lain.
- [x] Terapkan tap/klik/keyboard melalui satu fungsi perjalanan otomatis, pergantian motor–jalan, kamera, dan alternatif daftar HTML. Pastikan tap baru membatalkan rute lama tanpa memunculkan dialog salah.
- [x] Siapkan buku Kiriman, Petunjuk, Bukti, Denah. Kembalikan fokus setelah ditutup. Tambahkan pembeda avatar serta dua sprite dan potret pembuka.

**Bukti minimum** — kiriman bernama sendiri, 90 pasang jalur terarah, rekam hasil membuka warung dan studio via tap/keyboard. Uji 360 × 800 dan 740 × 360.

## M2 · Sore di gang

Landasan M1. Gunakan `maghribiyya-cerita`.

- [x] Wujudkan tujuh NPC dengan data per fase, pilihan awal Yati dan revisinya. Cegah kemajuan otomatis sebelum memilih. Pisahkan respons awal dari keputusan terbaru.
- [x] Masukkan P1 dan P2 beserta seluruh respons, syarat kunjungan, bantuan bertahap dan bukti B1–B2. Hubungkan `answer` hanya ketika pemain mengonfirmasi jawaban. Integrasikan `recover` untuk foto. Tambahkan peta pembanding sore.
- [x] Siapkan `src/core/` untuk dispatcher aksi tunggal. Tampilan merender hasilnya. Pisahkan bagian efek agar penggantian fase hanya terjadi sekali.

**Bukti minimum** — enam urutan wawancara P2 lulus. Salah dua kali, minta bantuan dan pulih. Cek perubahan sore ke senja serta kunjungan ulang yang tidak menaikkan step.

## M3 · Radio dan malam

Landasan M2. Gunakan `maghribiyya-piksel` dan `maghribiyya-web`.

- [x] Buat panel radio 5 preset, tombol bertahap dan slider. Sinkronkan teks dan efek suara. Terapkan P3, jadwal P4, bukti sisi B, dan P5. Pisahkan pemindaian dari konfirmasi.
- [x] Lengkapi tiga fase, cuaca, perpindahan warga, dua versi peta, petunjuk perbandingan tertulis, suara dan musik instrumental ringan. Tampilkan bantuan untuk setiap pertanyaan. Sediakan semua arsip ketika Nisa berpindah.
- [x] Sertakan variasi saat kembali ke tab dan sakelar efek pribadi. Batalkan timer tertinggal dan pulihkan judul.

**Bukti minimum** — langkah 0 sampai 5 dapat ditempuh dalam mode senyap, tanpa drag, dan tanpa pindah tab. Buka kembali petunjuk dari buku. Tunjukkan tiga tangkapan peta dalam fase berlainan.

## M4 · Satu kiriman, empat hasil

Landasan M3. Gunakan `maghribiyya-cerita` dan `maghribiyya-uji`.

- [x] Tambahkan keputusan akhir, tinjauan ulang tanpa penalti, konfirmasi, empat epilog, dan resi. Hubungkan `finale` dan `score`. Kirim tepat satu peristiwa penyelesaian per perjalanan.
- [x] Ekspor resi PNG lokal dengan font yang sudah dimuat, opsi samarkan nama, dan unduh sebagai jalur utama. Bagikan hanya setelah tindakan pengguna. Sediakan tombol mulai lagi tanpa merusak riwayat slot lain.
- [x] Tambahkan latar sesuai akhir terakhir dan ingatan Yati. Perbarui tes UI seluruh rute pada profil baru.

**Bukti minimum** — empat hasil dapat dicapai melalui UI tanpa manipulasi state, termasuk hasil rahasia pada permainan pertama. PNG dapat dibuka dan resi sesuai tindakan.

## M5 · Simpan dan kembali

Landasan M4. Gunakan `maghribiyya-web`.

- [x] Tambahkan 3 slot mandiri. Autosave berada dalam tiap slot. Slot baru dipilih otomatis dari yang kosong. Jika penuh, minta pembaca memilih sebelum menimpa. Tampilkan opsi Lanjutkan hanya bila ada progres sesuai versi.
- [x] Terapkan impor/ekspor JSON dengan skema ketat dan penanganan data rusak. Sertakan pemulihan mode memori.
- [x] Lengkapi pengaturan volume musik dan efek, kecepatan teks termasuk instan, grafis ringan, gerak minimum, efek personal, serta fullscreen opsional jika tersedia.

**Bukti minimum** — muat ulang sebelum dan sesudah perpindahan fase. Uji satu ekspor ke konteks baru dan satu impor rusak yang mempertahankan slot lama. Verifikasi pengaturan saat beralih slot.

## M6 · Pemeriksaan rilis

Landasan M5. Gunakan `maghribiyya-uji`.

- [x] Lengkapi semua tes di TESTING.md. Periksa tiga ukuran HP dan tampilan desktop dengan fokus, ketukan, putar layar, teks 200%, dan performa.
- [x] Catat lisensi aset akhir, ukuran transfer awal, rute akhir, temuan aksesibilitas dan kekurangan. Perbarui README agar sesuai status nyata.
- [x] Jalankan `npm run verify`, `npm run build`, `npm run test:e2e`, dan `npm run cf:check`. Periksa isi dist. Lakukan uji lokal Workers jika tersedia. Hentikan sebelum publikasi tanpa perintah eksplisit.
- [x] Catat pengujian yang hanya dapat dipastikan oleh pemilik di perangkat fisik, termasuk waktu baca sesungguhnya. Jangan menandainya selesai berdasarkan emulasi.

## Kontrak simpanan

Gunakan namespace `sa:v1:slot:1` sampai `sa:v1:slot:3`. Pisahkan `sa:v1:prefs` dan `sa:v1:history`. Satu slot mewakili satu perjalanan. Simpan versi, ID perjalanan, nama singkat, avatar, pintu, langkah 0–5, hitungan kesalahan total dan per puzzle, pilihan Yati pertama/terkini, wawancara unik, bukti wajib dan opsional, penanda efek sekali tayang, waktu aktif, serta keputusan akhir bila ada. Simpan sesudah peristiwa stabil, bukan selama animasi. Pulihkan di pintu terakhir, jangan memutar ulang penalti.

Validasi JSON menggunakan Zod strict sebelum menulis apa pun. Batasi file ke 64 KiB dan nama yang sudah di-trim ke 1–24 unit UTF-16. Validasi enum, nilai numerik bulat tidak negatif, kesesuaian bukti dan fase, keunikan ID, serta keputusan hanya pada step 5. Hitung kembali fase, skor dan akhir. Riwayat keseluruhan serta pengaturan perangkat tidak ikut impor. Tampilkan ringkasan slot tujuan dan konfirmasi sebelum mengganti. Cegah duplikasi hitungan selesai menggunakan ID perjalanan. Bila storage ditolak, lanjutkan di memori dengan pengingat ekspor. Jangan memuat HTML dari data pengguna.

## Catatan bukti

Pemeriksaan implementasi dilakukan pada 12 Desember 2026. Hasil perangkat fisik dicatat terpisah.

| Tahap | Status | Bukti |
|---|---|---|
| M0 | Lulus untuk pembuka | 5 uji domain, 8 uji pembuka, build dan dry-run. Lihat TESTING.md. |
| M1 | Teruji | 12 pengujian Playwright pembuka dan denah pada empat profil. Uji domain mencakup 90 rute terarah melalui ruas resmi. |
| M2 | Teruji | 13 uji domain pada saat M2, termasuk keenam urutan wawancara. Playwright Chromium desktop dan Android melewati dua jawaban salah, H1 dan H2, revisi Yati dan foto. |
| M3 | Teruji senyap | Playwright 360 × 800 menuntaskan lima puzzle dengan dua konfirmasi kanal salah, transkrip, perbandingan denah dan bukti tersimpan di buku. Tangkapan peta sore, senja, malam tersedia. |
| M4 | Teruji | Empat akhir tersedia di UI. Playwright membuktikan skor 100, 95, 100, 90, serta batas akhir rahasia skor 85. Header unduhan PNG dan dimensi 880 × 1160 px terverifikasi. |
| M5 | Teruji | Playwright mencakup tiga slot, batal timpa, ekspor dan impor lintas konteks, impor rusak, penyimpanan ditolak, muat ulang lintas fase, dan preferensi antar-slot. `npm run verify` lulus 27 uji setelah batas UTF-16 diperbaiki. |
| M6 | Teruji lokal | Node 24.24.0. `npm run verify` lulus 27 uji domain. `npm run test:e2e` lulus 66, dengan 6 lewati profil dan 0 gagal. `npm run build` dan `npm run cf:check` lulus. Workers lokal menyajikan build final dan halaman 404. Transfer awal 98.208 byte. |

Pengukuran rilis mencatat 60 callback requestAnimationFrame per detik selama 30 detik navigasi pada Chromium emulasi Android 360 × 800 dengan DPR 2. Tangkapan layar produksi pembuka dan denah diperiksa pada 360 × 800 dan 1366 × 768. Bukti lengkap dan daftar uji fisik ada di TESTING.md. Waktu baca pemain baru, kenyamanan sentuh dan audio pada perangkat fisik masih perlu diperiksa pemilik.
