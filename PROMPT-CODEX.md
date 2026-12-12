# SALAH ALAMAT · Prompt implementasi

Gunakan Codex dari akar folder `salah-alamat`. Untuk mengerjakan semuanya, kirim kalimat di bawah ini. Prompt per tahap hanya untuk sesi yang sengaja dibatasi.

> Baca AGENTS.md dan PROMPT-CODEX.md di folder ini. Jalankan bagian **Prompt utama** sampai seluruh milestone M1–M6 selesai. Implementasikan langsung, uji hasilnya, dan perbaiki kegagalan yang kamu temukan. Jangan melakukan commit, push, atau deployment publik.

## Prompt utama

Berperan sebagai pengembang frontend, penulis interaksi, dan penguji untuk **SALAH ALAMAT — Satu Kampung, Seribu Misteri.** Bangun satu website cerita interaktif Indonesia yang bisa diselesaikan dalam 5–15 menit di browser HP maupun desktop. Targetkan pembaca Gen Z. Setiap tindakan utama cukup satu ketukan. Tanpa akun, database, instalasi pemain, atau game engine.

### Langkah kerja

1. Periksa akar proyek, `git status` bila tersedia, struktur berkas, dan pekerjaan yang sudah ada. Baca `AGENTS.md` dan `Planning.MD`. Paket awal memiliki contoh judul, formulir, resi, serta fungsi aturan beserta tesnya. Jalankan baseline. Lanjutkan dari bagian pertama yang belum berfungsi. Jangan menimpa folder dengan generator baru.
2. Gunakan `STORY.md` untuk sebab dan akibat naratif, `DESIGN-SYSTEM.md` untuk tampilan, `ASSETS.md` untuk produksi aset, serta `TESTING.md` untuk pembuktian. Baca bagian yang diperlukan sesuai tahap. Jika skill proyek tidak muncul, baca langsung berkas `SKILL.md` yang bersangkutan di `.agents/skills/`.
3. Gunakan Vanilla TypeScript, Vite, DOM semantik, Canvas 2D, CSS, JSON, Zod, dan Web Audio. Pertahankan distribusi aset statis dari `dist` melalui Wrangler. Simpan konten Indonesia di kamus terpisah dengan ID stabil agar bahasa Inggris bisa ditambahkan nanti. Tidak perlu menampilkan pemilih bahasa kosong.
4. Hubungkan resi yang sekarang berhenti di contoh ke denah top-down. Terapkan peta 10 bangunan, 7 warga, perjalanan otomatis termasuk motor di jalan besar, dan tiga fase waktu. Tambahkan buku empat bagian, dialog bercabang, lima puzzle lengkap, tiga akhir biasa dan satu rahasia. Semua cabang harus dapat dicapai dari halaman awal dengan interaksi biasa.
5. Gunakan satu paket, satu misteri, satu perjalanan. Jaga suasana hangat di awal dan rasa ganjil menjelang akhir. Hadirkan perubahan judul tab hanya bila relevan. Tidak boleh ada syarat mengganti tab, bermain ulang, memberi izin perangkat, atau menyalakan suara untuk menuntaskan cerita.
6. Buat seluruh aset yang dibutuhkan. Gunakan gambar piksel orisinal, logo khusus, dan ambience yang legal untuk didistribusikan. Jika aset luar tidak tersedia, selesaikan ilustrasi dengan pola piksel sendiri dan audio dengan sintesis lokal. Jangan meninggalkan kotak generik, emoji sebagai karakter, aset rusak, tombol mati, atau komentar pengganti fitur.
7. Implementasikan penyimpanan, impor, ekspor, mode ringan, opsi aksesibilitas, elemen personal, resi PNG, serta variasi kunjungan ulang. Pertahankan privasi dan transkrip lengkap. Jangan menaruh rahasia atau data pemain di URL.
8. Selesaikan M1–M6 secara berurutan. Jalankan uji terdampak setiap selesai satu bagian, perbaiki penyebabnya, dan catat bukti ringkas per milestone di `Planning.MD`. Teruskan otomatis selama dalam lingkup sesi. Jangan berhenti pada rencana atau peta statis.
9. Jalankan seluruh pemeriksaan di `TESTING.md`, periksa sendiri tangkapan layar HP dan desktop, lalu lakukan Wrangler dry-run. Jika alat tertentu tidak tersedia, lanjutkan pemeriksaan independen. Jangan menyatakan lulus untuk sesuatu yang belum diuji.
10. Akhiri dengan laporan singkat berbahasa Indonesia. Sebutkan berkas penting, jumlah konten yang benar-benar bisa diakses, hasil setiap perintah, ukuran unduhan awal, masalah tersisa, lokasi menjalankan server, dan langkah publikasi manual. Pisahkan bukti simulasi dari uji perangkat fisik.

### Definisi selesai

Pembaca bisa membuka situs dari tautan, memilih kurir, membaca paket, menemukan petunjuk, menuntaskan perjalanan dengan suara mati, menyimpan dan memulihkan progres, lalu mengunduh resi. Empat rute akhir teruji lewat UI. Seluruh salinan teks, visual, dan kontrol selesai. Publikasi tetap berada di tangan pemilik.

## Prompt per milestone

Kirim hanya satu baris bila ingin membatasi pekerjaan. Setiap baris mewarisi ketentuan mutu pada Prompt utama.

| Sesi | Prompt siap kirim |
|---|---|
| M1 | Baca AGENTS.md dan kontrak M1 di Planning.MD. Gunakan $maghribiyya-web untuk menghubungkan pembuka ke peta, navigasi otomatis dan buku saku. Uji tap serta keyboard. Kerjakan M1 saja. |
| M2 | Kerjakan M2 di Planning.MD dengan $maghribiyya-cerita. Lengkapi artefak dan percakapan P1–P2, uji salah lalu pulih dan kedua pilihan Bu Yati. |
| M3 | Kerjakan M3 dengan $maghribiyya-piksel dan $maghribiyya-web. Bangun tiga suasana, siaran, rekaman, P3–P5, dan versi tanpa audio. Periksa tampilan 360 piksel. |
| M4 | Kerjakan M4 dengan $maghribiyya-cerita. Hubungkan fungsi akhir dan jejak pilihan ke UI, resi unduhan, serta layar kunjungan ulang. Buktikan keempat rute. |
| M5 | Kerjakan M5 dengan $maghribiyya-web. Hubungkan tiga slot autosave, impor tervalidasi, pemulihan saat penyimpanan gagal, dan pengaturan. Uji rotasi. |
| M6 | Kerjakan M6 dengan $maghribiyya-uji. Audit seluruh hasil dengan TESTING.md. Perbaiki masalah, jalankan ulang, catat ukuran dan dry-run Wrangler. Jangan publikasikan. |

## Melanjutkan sesi yang terputus

> Baca AGENTS.md dan catatan terakhir di Planning.MD. Cocokkan dengan diff aktual dan tes terkait. Lanjutkan Prompt utama pada PROMPT-CODEX.md dari kriteria pertama yang belum terpenuhi, lalu selesaikan semua tahap tersisa. Pertahankan pekerjaan pengguna.

## Menjaga konteks

Gunakan model yang tersedia untuk sesi ini. Bila ingin menghemat konteks, jalankan satu prompt milestone pada satu waktu dan rujuk catatan progres. Pilih model dari UI Codex bila perlu. Tidak ada mekanisme penggantian model otomatis dalam berkas ini.
