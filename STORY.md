# Buku cerita · SALAH ALAMAT

**Satu Kampung, Seribu Misteri.** Dokumen pengembang ini memuat semua jawaban. Pembaca hanya melihat petunjuk yang sudah ditemukan.

## Janji cerita

Jumat, 7 November 2003, pukul 16.30. Sesudah kuliah, seorang kurir paruh waktu menemukan paket berpengirim namanya sendiri, dicap **Sabtu, 8 November 2003**. Petunjuk alamat diambil dari peta yang sudah ketinggalan lima tahun. Paket itu memuat kaset berisi siaran terakhir yang belum pernah terjadi.

Pada 1998, banjir memaksa Radio Maghrib FM pindah dari rumah biru bernomor 0 ke studio baru. Nomor 0 hilang dari denah. Rumah 6 kemudian dicat biru. Sejak itu ada dua alamat untuk satu petunjuk. Setiap Jumat menjelang malam, radio kadang menerima siaran Sabtu dari rumah lama. Nisa, penyiar penutup malam ini, ingin mengakhiri pengulangan itu.

**Rahasia penulis.** Di salah satu versi Sabtu, kurir dijadwalkan hilang setelah menjalankan kiriman yang sama. Ia mengirim kaset mundur sehari melalui siaran agar dirinya pada Jumat bisa mendengar peringatan. Kaset memiliki pengumuman di sisi A dan pesan pribadi di sisi B. Hanya dalam akhir rahasia kedua tanggal berhenti saling memanggil. Biarkan asal fenomenanya tersirat.

## Suara karakter dan jam

Nama kurir diambil dari panggilan pemain. Pilihan laki-laki atau perempuan mengganti sprite dan potret, dengan sapaan netral “Dek” dan “Kak”. Teks singkat, bahasa sehari-hari, sesekali “lha”, “nggih”, “monggo”. Gunakan SMS, kaset, peta kertas, radio dan motor bebek. Hindari bahasa media sosial masa kini.

| ID warga | Sore · 16.30 | Senja · 17.30 | Malam · 18.15 | Ciri ujaran |
|---|---|---|---|---|
| yati | Warung | Warung, angkat jemuran | Warung, bereskan meja | Menimpali sebelum orang selesai bicara |
| darma | Rumah RT | Rumah RT | Pos ronda | Menyebut nomor dan tanggal dengan teliti |
| ucup | Bengkel | Bengkel, tutup rolling door | Warung | Pelesetan bengkel dan petunjuk arah |
| wiryo | Teras rumah hijau | Studio foto | Studio foto | Ingatan tajam soal benda kecil |
| nisa | Studio radio, di balik kaca | Studio radio, siaran | Depan pagar rumah tua | Hangat, hemat kata, membaca salam dengan jeda |
| dimas | Warung | Lapangan di simpang | Rumah hijau | Suka berlari mendahului kurir |
| hasan | Istirahat di pos ronda | Dekat jembatan sisi barat | Pos ronda | Tidak pernah bilang siapa yang mengetuk |

Di studio sore, Nisa hanya terlihat sebagai siluet dengan lampu “SIARAN”. Belum ada nama di pintu. Saat malam, pengunjung tetap bisa memeriksa pemutar dan arsip tanpa Nisa. Setiap fase menyediakan satu dialog lokal dan satu respons saat dikunjungi lagi. Simpan kutipan penting di buku. Saat fase berganti, pindahkan NPC setelah panel ditutup agar percakapan tidak terpotong.

## Denah produksi

Dunia 40 × 26 ubin berukuran 16 piksel. Koordinat memakai titik asal di kiri atas. Di tabel ini koordinat adalah pintu di jaringan jalan. Gambar fasad di utara pintu. Simpan ID teks terpisah untuk label tempat. Jangan menciptakan gedung tambahan di peta interaktif.

| ID | Tujuan | Pintu x,y | Penanda dan fungsi |
|---|---|---|---|
| pos | Pos Maghrib Express | 3,14 | Kotak kuning, keberangkatan dan retur |
| warung | Warung Bu Yati | 10,14 | Tenda garis, awal ancer-ancer |
| biru | Rumah biru No. 6 | 19,14 | Kisi kotak, secarik tanda terima kunci |
| bengkel | Bengkel Bang Ucup | 34,14 | Ban gantung, petunjuk P1 dari seberang |
| rt | Rumah Pak RT | 10,6 | Arsip bernomor, P2 |
| hijau | Rumah bergenteng hijau | 19,6 | Genteng bertingkat, tempat Dimas |
| studio | Studio Radio Maghrib FM | 34,6 | Menara kecil, P3 dan P4 |
| ronda | Pos ronda | 3,22 | Kentongan, catatan Hasan |
| foto | Bekas studio foto | 10,22 | Papan kamera, foto sukarela |
| tua | Rumah tua No. 0 | 23,22 | Tanah kosong sore, kisi bulan sabit malam |

Jalan motor barat–timur di y=14 dari x=3 sampai 34. Jembatan melintasi sungai di x=26 sampai 29. Sisi barat mencakup pos, warung dan rumah 6. Sisi timur mencakup bengkel dan studio. Gang jalan kaki di y=6 dari x=10 sampai 19, serta y=22 dari x=3 sampai 23. Penghubung vertikal di x=3 dari y=14 sampai 22, x=10 dan 19 dari y=6 sampai 22, x=34 dari y=6 sampai 14. Bentuk simpul di setiap pintu, persimpangan dan tepi jembatan. Gunakan jarak sepanjang jalan untuk bobot jalur. Jangan melompati sungai. Lapangan, sawah, sungai, dan jembatan merupakan landmark.

Sebelum malam, titik `tua` bernama “Tanah kosong” dan bisa diamati. Tetap ada 10 titik sepanjang cerita. Simpan cuplikan sore otomatis untuk P5, termasuk bila pemain belum pernah datang ke lahan itu. Cuplikan berupa lapisan ilustrasi dan deskripsi, bukan tangkapan layar perangkat.

## Prolog · sekitar 30 detik

Pembaca menekan **Periksa paket**, mengisi nama panggilan dan memilih kurir. Surat jalan `MGE-071103-000`. Penerima tertulis “Penyiar terakhir Radio Maghrib FM”. Tujuan “Rumah biru sesudah warung, sebelum jembatan. Kampung Maghribiyya.” Slogan “Selalu sampai pada waktunya.” Buka denah setelah **Cari alamat**. Pada M0 kontrol terakhir masih kembali ke awal.

## P1 · Ancer-ancer · 2 menit

Tujuan pertama otomatis menyorot warung. Dimas menyahut, “Kalau ada kucing di depannya, itu rumahnya.” Seekor kucing menyeberang ke warung. Bu Yati menghela napas, “Lha, kalau dia pindah, alamatnya ikut pindah?”

- Pilihan wajib `dengar`, “Sebentar, Bu. Patokannya dari arah mana?” Jawaban “Dari posmu, Dek. Ingat, yang dicat bisa ganti. Kisi jendela itu awet.”
- Pilihan wajib `buru`, “Siap, Bu. Sudah hafal!” Jawaban “Hafal kok petanya kebalik.” Dimas menunjuk rute dari barat. Jika ingin memperbaiki kesan, izinkan kembali sebelum akhir dan pilih **Dengarkan Bu Yati sampai selesai**, ubah ke `dengar`. Simpan pilihan awal untuk respons radio.
- Tantangan **Tandai rumah sesuai resi hari ini**. Kandidat rumah 6, rumah hijau, bengkel. Jawaban `biru` karena rumah 6 satu-satunya pintu di jalan utama antara warung dan jembatan. Jelaskan mengapa ini alamat yang masuk akal sebelum memunculkan keraguan.
- Salah pilih memunculkan Ucup, “Kalau sudah lihat bengkel saya, berarti sampean kebablasan.” H1 “Mulai dari pos.” H2 “Cari pintu di jalan utama setelah tenda garis dan sebelum sungai.”
- Berhasil memberi bukti B1, kuitansi **Nisa menyerahkan kunci No. 6 pada 6 November 2003**. Step 1. Jangan meminta pemain memasuki rumah.

## P2 · Tiga versi kepindahan · 2 menit

Bicaralah dengan Bu Yati, Pak Darma dan Mbah Wiryo dalam urutan bebas. Catat tiga tanda centang di Petunjuk. Bu Yati, “Nisa masih beli gula di sini kemarin.” Darma, “Tempat tinggalnya sudah berubah. Daftar dinas Jumat, penyiar penutup Nisa bertugas di studio baru.” Wiryo, “Studio di rumah biru yang dulu sudah kosong sejak banjir sembilan delapan. Nomornya bulat seperti telur.”

- Setelah tiga kutipan dan B1 terkumpul, tanya **Ke mana harus mencari Nisa untuk urusan siaran hari ini?** Kandidat rumah 6, studio radio, rumah hijau. Jawaban `studio`. Beli gula tidak membuktikan domisili. Rumah, studio lama, dan tempat dinas punya makna berbeda.
- H1 “Kapan ia menyerahkan kunci?” H2 “Pak RT mencatat tempat dinas, bukan tempat tinggal.” Salah pilih memberi respons “Coba pisahkan alamat tinggal dari alamat kerja.”
- B2 berisi daftar dinas dan selebaran cetak radio “Seratus satu koma …”. Step 2, jam maju ke 17.30. Hujan mulai rintik.
- Bukti opsional `photo` tersedia mulai sekarang hingga konfirmasi akhir. Di studio foto, Wiryo menawarkan cetak kontak 1998. Tekan **Balik foto**. Tertulis “Radio Maghrib, No. 0, sebelum banjir”. Tampak kisi bulan sabit dan kurir berjaket Maghrib Express yang wajahnya tertutup cap tanggal.

## P3 · Salam untuk besok · 2 menit

Di studio baru, pemutar ada di serambi, Nisa berada di balik kaca. Tempelan di pemutar berbunyi “Angka sesudah koma sama dengan jumlah garis di lambang kami”. Gambar tiga garis dan beri teks setara “Lambang tiga garis”. Tampilkan selebaran B2 berdampingan.

| Kanal FM | Isi singkat |
|---|---|
| 88.2 | Gitar dua akor |
| 91.5 | “Tambal ban Bang Ucup. Tekanan ban boleh turun, semangat jangan.” |
| 96.7 | Jadwal pasar besok |
| 101.3 | “Radio Maghrib FM. Menemani Anda, dari kemarin hingga esok hari.” |
| 107.0 | Derau, disusul napas pendek yang diberi label teks |

Pilih kanal dengan tombol sebelumnya/berikutnya, preset, atau geser. Gunakan **Kunci siaran** untuk jawaban. Menjelajah bebas tidak dihitung sebagai kesalahan. ID benar `101.3`. H1 “Lihat selebaran Pak RT.” H2 “Ada tiga garis setelah 101.” Umpan balik salah “Siaran ini tidak punya salam penutup.”

Pada jawaban benar, tampilkan salam sesuai pilihan awal. Jika buru, “Bu Yati titip pesan. Kalau orang tua bicara, didengarkan dulu, ya.” Jika dengar, “Terima kasih sudah mau mendengar. Ada satu sisi lagi yang perlu didengar.” Lanjutkan “Sabtu, 8 November. Kami menerima laporan kehilangan seorang kurir bernama {nama}. Terakhir terlihat di rumah nomor nol.”

Nisa keluar dari balik kaca. “Lho, aku belum baca itu. Kertas beritanya saja masih kosong.” B3 berupa rekaman dari arsip pemutar yang memuat salinan sisi A kiriman. Jangan meminta pemain membuka paket pribadi. Step 3.

## P4 · Jam pada pita · 2 menit

Sediakan rekaman singkat yang dapat diulang, transkrip, dan jadwal studio. Tanyakan **Pukul berapa rekaman dimulai?** Hindari tebakan yang membutuhkan pengetahuan daerah.

| Jam | Acara | Tanda pembuka |
|---|---|---|
| 16.30 | Lagu permintaan | Bel sepeda, dua nada |
| 17.30 | Salam terakhir | Bel sepeda, tiga nada, satu ketuk |
| 18.15 | Menutup pintu | Tiga nada, dua ketuk |

Transkrip “Bel sepeda. Tiga nada naik. Satu ketuk kayu. Suara kertas dibalik.” Kunci `17.30`. H1 “Perhatikan ketukan terakhir.” H2 “Ada satu ketuk sesudah tiga nada.” Umpan balik salah “Jumlah bunyi di ujung pita berbeda.” B4 berupa catatan Nisa, “Studio lama punya kisi bulan sabit. Dari bekas tukang foto, jalan ke timur. Jangan menyeberang sungai.” Step 4. Pukul 18.15, kabut turun dan Nisa berpindah ke pagar rumah lama.

Bukti opsional `sideB` diperoleh dari **Balik pita** di pemutar arsip setelah P4. Tampilkan transkrip “Kalau kamu mendengar ini, aku masih bisa pulang. Tunjukkan fotonya pada Nisa dan minta dia menghapus pengumumannya.” Dengarkan ulang lewat buku, termasuk dalam mode senyap.

## P5 · Pintu yang kembali · 90 detik

Di buku, bandingkan denah sore dengan malam. Rumah 6 kehilangan cat biru akibat efek perubahan waktu, bengkel menutup pintu, dan di lahan kosong muncul kisi bulan sabit. Tersedia perbandingan teks ketiga titik. Tanyakan **Di mana studio lama pada denah malam?** Kandidat No. 6, studio baru, rumah tua. Kunci `tua`. H1 “Cari perubahan bentuk, bukan warna.” H2 “Di timur studio foto ada jendela bulan sabit.” Umpan balik salah “Cocokkan kisi dengan catatan Nisa.” B5 berupa label kuningan No. 0. Step 5.

Di depan pagar, Nisa berkata “Yang hilang itu bukan paketnya, Dek. Lihat siapa yang melapor besok.” Tampilkan tiga aksi akhir, ringkasan bukti, dan **Periksa lagi** untuk kembali ke semua lokasi. Jangan mengurangi skor saat melihat informasi. Minta satu konfirmasi keputusan akhir. Ini epilog, bukan puzzle keenam.

## Empat penutup · sekitar 1 menit

| Pilihan | Syarat | ID dan hasil |
|---|---|---|
| Titipkan kepada Nisa | Tanpa kombinasi lengkap rahasia | `tepat` · Tepat Waktu. Nisa mengganti pengumuman dengan lagu permintaan. Kurir tiba di rumah. Besok pagi sebuah kaset kosong terselip di tas. |
| Selipkan di No. 6 sesuai alamat hari ini | Selalu | `salah` · Salah Alamat. Dari balik pintu terdengar bunyi stempel. Tangan kurir masih memegang paket, kini dengan dua cap. |
| Kembalikan kepada pengirim | Selalu | `kembali` · Kembali ke Pengirim. Di pos, buku penerimaan sudah ditandatangani pemain pada Jumat. Besok ia akan mengirim paket yang sama. |
| Titipkan kepada Nisa | `dengar`, dua bukti opsional, maksimal dua kesalahan | `nol` · Resi Nomor Nol. Nisa melihat foto, memutar petunjuk sisi B lalu menghapus berita di pita sumber. Sabtu, nama kurir dibacakan sebagai pengirim salam untuk Bu Yati. Di foto lama, di tempat kurir berdiri, tersisa payung yang menetes. |

Penentuan akhir hanya melalui `finale`. Prioritas retur dan selipkan mutlak. Kesalahan = jawaban puzzle salah yang dikonfirmasi. Nilai berjalan = maksimum antara 0 dan 20 × step dikurangi 5 × kesalahan. Bantuan gratis. Setelah salah pertama tawarkan H1, setelah salah kedua tawarkan H2, setelah salah ketiga tawarkan **Tunjukkan jalannya** lalu biarkan pemain mengonfirmasi jawaban benar. Hindari penalti ganda dari tap beruntun. Jangan tampilkan persyaratan rahasia sebelum epilog.

## Jejak kunjungan dan resi

- Tampilkan resi akhir dengan nama, kode, durasi aktif, bukti dari 7, skor, sifat dan akhir. Sifat “Pendengar yang teliti” jika mendengar Yati, “Selalu buru-buru” jika tidak, “Terlalu penasaran” bila dua bukti opsional terkumpul. Prioritaskan sifat terakhir.
- Untuk `kembali`, isi nama pengirim dan penerima dengan nama kurir, tanggal kirim 8 dan penerimaan 7 November. Kalimat penutup “Terima kasih telah mempercayakan hari kemarin Anda kepada kami.” Untuk hasil lain, penerima sesuai keputusan, tanpa merekayasa tanda tangan.
- Setelah akhir pertama Yati menyapa “Lho, balik lagi? Kemarin paketnya belum sampai juga?” Setelah dua akhir atau lebih “Kali ini jangan lewat jembatan itu lagi.” Pastikan pemain tetap bisa menyeberang. Hanya hitung permainan yang selesai.
- Saat tab kembali aktif sekali di fase malam, judul tab sempat menjadi “Tadi ke mana?” dan buku mendapat satu baris kecil “Ada yang mencarimu.” Kembalikan judul setelah 4 detik. Tanpa penalti, pengumpulan informasi tab lain, atau bukti baru. Nonaktif bila efek personal dimatikan.
- Tampilan awal mengikuti akhir terakhir di browser itu. Pilih suasana setelah hujan untuk `tepat`, satu rumah hilang untuk `salah`, kampung tanpa warga untuk `kembali`, atau paket di tepi jalan untuk `nol`. Pengaturan **Lupakan kunjungan** memerlukan konfirmasi dan tidak menghapus slot.
