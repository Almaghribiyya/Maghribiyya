# SALAH ALAMAT · Aturan kerja repositori

Tujuan proyek ialah satu cerita web Indonesia berdurasi 5–15 menit di Maghribiyya. Pakai bahasa Indonesia untuk laporan dan teks pemain. Pertahankan humor 2003. Pengguna telah menyetujui identitas, cakupan, dan pendekatan visual.

## Mulai dari sini

- Periksa perubahan pengguna dan tahap aktif di `Planning.MD`. Baca `PROMPT-CODEX.md` bila diminta menjalankan prompt. Untuk cerita gunakan `STORY.md` dan `src/core/rules.ts`. Untuk visual gunakan `DESIGN-SYSTEM.md` dan `ASSETS.md`. Pengujian dijabarkan di `TESTING.md`.
- Kerjakan langsung dalam folder ini. Ubah hanya yang relevan. Jangan reset pekerjaan pengguna, menaruh token dalam repo, melakukan commit, push, atau publikasi tanpa instruksi khusus pemilik. Untuk persiapan rilis cukup `npm run cf:check`.
- Pilih alur sesuai tugas di `.agents/skills/maghribiyya-{cerita,piksel,web,uji}/SKILL.md`. Muat hanya yang dibutuhkan. Jangan menunggu plugin opsional.
- Gunakan Node 24 dan npm dari akar proyek. Instalasi bersih menggunakan `npm ci`. Gunakan `npm install` hanya saat sengaja mengubah dependensi dan periksa perubahan lockfile.

## Batas desain

- Pertahankan nama Maghribiyya, Maghrib Express, Radio Maghrib FM, 101.3 FM, dan tanggal cerita. Tepat 10 bangunan, 7 NPC, 5 puzzle dan 4 akhir. Referensi desain harus diterjemahkan menjadi aset orisinal atau berlisensi.
- Utamakan tap tunggal dan keyboard. Canvas menggambar dunia, DOM menyediakan kontrol, dialog, teks dan fokus. Waktu berubah berdasarkan progres. Hindari kontrol manual wajib, orientasi paksa, tindakan bergantung hover, unduhan aplikasi, serta layar pembuka berlapis.
- Gunakan Vanilla TypeScript, CSS, Canvas 2D dan modul kecil. Jangan menambahkan engine, framework, backend, database, login, analitik atau pemanggilan AI saat runtime. Pertahankan file statis untuk Wrangler.
- Pisahkan perhitungan state murni, input, audio, penyimpanan dan tampilan. Satu sumber aturan di `src/core/rules.ts`. Jangan menduplikasi cabang akhir di komponen.
- Gunakan ID internal yang stabil. Semua teks pemain termasuk petunjuk suara punya padanan Indonesia. Masukkan nama melalui `textContent`. Perlakukan impor sebagai data tak tepercaya. Dilarang mengoleksi data pribadi, kamera, mikrofon, GPS, atau isi tab lain.
- Tidak boleh menurunkan ketelitian tes agar hasil tampak hijau. Pertahankan cakupan awal ketika mengganti tombol akhir contoh M0 dengan tombol menuju denah.

## Verifikasi dan laporan

Jalankan `npm run verify`, `npm run build`, dan `npm run test:e2e` untuk perubahan lintas fitur. Gunakan `npm test` untuk iterasi domain. Jalankan pemeriksaan Wrangler setelah perubahan deploy atau tahap akhir. Perbarui baris bukti pada `Planning.MD` dengan perintah, hasil, dan kendala. Bedakan fitur terimplementasi, simulasi aturan, dan pengujian fisik. Saat sesi dibatasi satu tahap, patuhi batas tersebut.
