---
name: maghribiyya-uji
description: "Pakai khusus di SALAH ALAMAT untuk regresi, Playwright, pengukuran ukuran, validasi simpanan, pemeriksaan rilis dan Wrangler dry-run."
---

# Periksa hasil yang betul-betul dialami pembaca

1. Baca TESTING.md. Bedakan uji paket persiapan, simulasi aturan, uji antarmuka, dan perangkat fisik. Jangan melaporkan empat akhir sudah bisa dimainkan hanya dari uji aturan.
2. Jalankan npm run verify dan npm run build. Cek isi dist agar dokumen, kunci jawaban pengujian, dan rahasia pengembang tidak ikut terbit. Catat jumlah byte. Periksa font lokal dan respons 404.
3. Jalankan npm run test:e2e. Mulai dengan konteks bersih untuk setiap akhir, lalu konteks lama untuk variasi saat kembali. Gunakan tombol dan label yang dilihat pemain. Buktikan penggunaan tap pada proyek sentuh. Jangan mengubah state dari konsol untuk mengklaim rute lulus.
4. Ulangi dengan suara mati, reduced motion, impor rusak, dan storage yang menolak penulisan. Ambil tangkapan layar bila ada bagian terpotong. Saat uji gagal, pertahankan reproduksi kecil, perbaiki akar masalah, jalankan kembali uji itu dan regresinya.
5. Jalankan npm run cf:check untuk simulasi pemaketan. Pisahkan dari publikasi. Nyatakan browser yang tak tersedia beserta alasan. Laporkan perintah, jumlah lulus/gagal/lewat, temuan, dan pemeriksaan fisik yang masih diperlukan.
