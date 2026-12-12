---
name: maghribiyya-web
description: "Pakai khusus di SALAH ALAMAT ketika mengimplementasikan TypeScript, Canvas 2D, navigasi sentuh, audio, panel HTML, atau penyimpanan lokal."
---

# Pertahankan satu aksi untuk semua cara input

1. Baca kontrak interaksi di DESIGN-SYSTEM.md dan milestone aktif di Planning.MD. Tetapkan aksi ketikan, klik, dan tap ke satu fungsi berbasis ID. Pisahkan perubahan status dari render. Hindari listener ganda saat panel dibuka ulang.
2. Petakan koordinat klien memakai bounding rect, skala dan offset kamera. Tautkan setiap tujuan ke tombol HTML yang dapat difokuskan. Dukung daftar lokasi saat peta diperbesar. Hindari ketergantungan hover, drag, pinch, atau fullscreen.
3. Pilih jalur antarsimpul, bukan gerakan lurus melalui rumah. Batalkan rute lama saat memilih tujuan lain. Periksa token rute sebelum membuka dialog. Dengan gerak minimum, selesaikan perjalanan segera. Gunakan prosedur tiba yang sama.
4. Saat panel terbuka, simpan pemicu, pindahkan fokus, cegah klik tembus, dan pulihkan fokus saat tutup. Simulasikan papan ketik virtual, rotasi, dan viewport pendek. Pastikan aksi terakhir tetap terjangkau.
5. Simpan sesudah transisi stabil. Tangani penyimpanan ditolak dengan mode memori dan ekspor. Panggil audio setelah interaksi, sediakan teks setara. Uji kembali saat tab terlihat. Jangan menggandakan hadiah, penalti, atau audio.
6. Jalankan uji terkait dan laporkan tampilan yang diperiksa, tindakan pengguna, serta hasil setelah reload.
