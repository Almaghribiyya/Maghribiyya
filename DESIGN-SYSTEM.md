# Panduan visual dan interaksi

**SALAH ALAMAT** · *Satu Kampung, Seribu Misteri.* Sasaran pertama ialah membuat pemain ingin membaca tanggal pada resi. Sasaran kedua ialah memperlihatkan sebuah kampung yang mudah diingat, lalu mengubah satu detail yang mereka yakin pernah lihat.

## Komposisi

1. Pembuka memenuhi layar. Pertahankan identitas Maghrib Express di kiri atas, jam di kanan atas, logo dua warna, satu kalimat, satu tombol utama, dan penanda tempat di bawah. Pakai latar ilustrasi judul yang sudah disertakan. Tambahkan gerak kecil pada daun dan lampu di M3.
2. Layar utama menampilkan peta dari atas. Sisakan penanda jam, tombol buku, dan pengaturan. Tampilkan tujuan dalam sebaris teks yang bisa dilipat. Jangan memenuhi layar dengan kartu atau menaruh skor di atas cerita.
3. Dialog menampilkan potret, nama, maksimum dua kalimat per panel, hingga tiga pilihan yang ditumpuk. Tap pertama saat mengetik menampilkan teks penuh. Aksi lanjut terpisah dari pilihan.
4. Buku saku memakai kertas pucat, garis putus-putus, satu cap tinta, dan tab Kiriman, Petunjuk, Bukti, Denah. Gunakan pasangan label dan ikon. Buku menjadi tempat menemukan kembali seluruh fakta yang telah dibuka.
5. Radio tampak seperti benda fisik. Dial menampilkan kanal aktif, tombol mundur/maju dan preset diskret. Pisahkan **Kunci siaran** dari pencarian. Pesan suara tampil sebagai teks.
6. Penutup memakai proporsi struk dengan dua tanggal yang sejajar dan mudah dibandingkan. Tampilkan tombol unduh, periksa kembali hasil, atau mulai baru.

## Palet Misty Mystery

| Token | Hex | Fungsi |
|---|---|---|
| ink | `#17232D` | Langit, tinta di kertas, teks pada tombol amber |
| teal | `#29494A` | Panel malam, tombol di kertas |
| fog | `#82999A` | Kabut, garis dan bayangan dekoratif |
| moon | `#CDD8D2` | Teks terang di ink atau teal |
| amber | `#D39A54` | Lampu, aksi penting, bukan paragraf di atas kertas |
| paper | `#E8DFCA` | Resi, buku dan judul |

Untuk objek gunakan turunan gelap/terang enam warna dan aksen genteng redup. Hindari neon, kilatan penuh layar dan glow besar. Gunakan peran semantik yang sama di seluruh panel. Jaga kontras teks biasa sedikitnya 4.5:1. Pasangkan status dengan tanda bentuk atau kata. Pertahankan fokus yang jelas.

## Huruf dan ukuran

Logo M0 menggunakan pola huruf piksel orisinal pada kanvas dengan padanan h1. Plus Jakarta Sans Variable untuk antarmuka, dialog 16–18 px dengan tinggi baris 1,5. Pixelify Sans Variable untuk angka waktu, kode resi, dan indikator radio. Font dimuat lokal melalui Fontsource. Batasi posisi huruf dekoratif. Gunakan grid spasi 4, 8, 12, 16, 24, 32 px dan sudut 4–8 px. Aksi utama minimal 48 px tinggi. Target sentuh sedikitnya 44 × 44 piksel CSS.

## Kamera dan kontrol

| Kondisi | Perilaku |
|---|---|
| HP portrait 320–430 px | Ikuti kurir saat berjalan, bisa geser peta. Sediakan daftar tujuan dari denah. Dialog masuk dari bawah, buku tinggi penuh, tombol tetap bisa dicapai dengan gulir. |
| HP landscape 568–932 px | Batasi panel ke tinggi viewport dinamis, teks boleh digulir, jangan tutupi pintu aktif. |
| Desktop dan tablet | Tampilkan denah penuh bila muat. Panel bawah maksimum 640 px, buku maksimum 720 px, fokus kembali ke pemicu. |
| Keyboard | Tab ke lokasi dalam urutan geografis, Enter/Spasi untuk berkunjung, Escape untuk menutup. |
| Gerak berkurang | Perpindahan instan, hilangkan hujan bergerak, guncangan dan ketikan otomatis. Tampilkan perubahan malam sebagai gambar diam. |

Gunakan safe area, viewport dinamis untuk panel, dan 100svh untuk judul. Jangan menonaktifkan pinch zoom peramban. Petakan tombol HTML ke pintu dengan transformasi yang sama dengan kamera. Jika tombol akan bertumpuk, perbesar tampilan peta dan biarkan pengguna memilih lokasi lewat daftar. Beri label titik tanah kosong sebelum malam. Hindari tindakan berbasis hover saja.

## Produksi piksel dan suara

- Ubin 16 × 16. Sprite kurir 16 × 24 atau 16 × 32. Dua bingkai diam, tiga atau empat bingkai berjalan per arah. Titik jangkar pada telapak kaki. Potret 64 × 64. Utamakan siluet dan ciri khas satu warna.
- Jaket kurir teal berlis krem, tas kulit amber, helm gading, motor bebek. Tokoh mahasiswa menggunakan barang awal 2000-an. Radio analog dan SMS monokrom menggantikan navigasi ponsel modern.
- Gambar peta dasar ke kanvas prarender. Matikan penghalusan gambar dan gunakan skala bulat bila mungkin. Pisahkan tombol dari piksel kanvas. Batasi DPR internal pada mode ringan. Hentikan loop saat tab tersembunyi. Animasikan sprite sekitar 6–8 bingkai per detik, perbarui kamera terpisah.
- Sore hangat dengan bunyi sepeda, warung, dan gitar akustik. Senja membawa rintik, tiga nada pendek dan suara daun. Malam memakai kabut tipis, lampu rumah, jangkrik dan kentongan jauh. Gunakan pengulangan pendek yang tidak mendominasi. Tanpa pengisi suara dan jumpscare.
- Putar hanya sesudah interaksi dan pilihan suara. Pisahkan volume musik dan efek. Bila audio gagal, lanjutkan dengan keterangan tertulis. Selalu sediakan transkrip P4.
