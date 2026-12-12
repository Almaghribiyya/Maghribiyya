# SALAH ALAMAT

*Satu Kampung, Seribu Misteri.*

Jumat, 7 November 2003. Di tas kurir Maghrib Express ada satu paket tanpa surat jalan. Namamu ada di kolom pengirim. Cap posnya besok.

Cerita interaktif untuk satu kali duduk dengan target 5–15 menit. Pilih kurir, telusuri 10 pintu dan temui tujuh warga. Lima puzzle mengarah ke empat akhir. Seluruh petunjuk tersedia dalam teks. Progres tersimpan di tiga slot lokal dan dapat dipindahkan melalui JSON. Resi akhir dapat diunduh sebagai PNG.

## Mulai di VS Code

1. Ekstrak ZIP. Pilih **File → Open Folder** dan buka folder `salah-alamat` yang langsung berisi `package.json` dan `AGENTS.md`. Pastikan folder bertitik ikut diekstrak. Jika bekerja di clone GitHub kosong, salin isi folder ini termasuk folder bertitik ke akar clone. Pertahankan folder Git yang sudah ada.
2. Gunakan [Node.js](https://nodejs.org/en/download) 24 dengan npm. Dari terminal di folder itu, jalankan perintah berikut. Instalasi pertama memerlukan jaringan.

```sh
node --version
npm ci
npm run dev
```

3. Buka URL lokal yang tercetak. Tekan **Periksa paket** dan coba nama panggilan. Hentikan server dengan Ctrl+C. Untuk mencoba dari HP di Wi-Fi pribadi yang sama, jalankan `npm run dev -- --host 0.0.0.0` dan buka alamat **Network** yang tercetak, misalnya alamat IP laptop dengan port yang muncul. Jangan membagikan port server pengembangan ke internet. Jika PowerShell memblokir npm.ps1, gunakan `npm.cmd` dan `npx.cmd` atau terminal Command Prompt.
4. Tekan **Baca resi**, lalu **Cari alamat**. Ketuk pintu di denah atau pilih tujuan dari daftar **Denah**. Buka **Buku saku** untuk membaca kembali kiriman dan petunjuk, lalu gunakan **Simpanan** di pembuka untuk melanjutkan perjalanan atau mengimpor JSON.

Catatan implementasi dan pemeriksaan rilis ada di [Planning.MD](Planning.MD) dan [TESTING.md](TESTING.md).

## Isi dan cara membacanya

| Berkas | Keperluan |
|---|---|
| [AGENTS.md](AGENTS.md) | Aturan permanen dan cara verifikasi |
| [PROMPT-CODEX.md](PROMPT-CODEX.md) | Prompt utama, tiap milestone, dan pemulihan sesi |
| [Planning.MD](Planning.MD) | Cakupan, urutan implementasi, kontrak penyimpanan, bukti |
| [DESIGN-SYSTEM.md](DESIGN-SYSTEM.md) | Warna, tipografi, peta, audio dan interaksi HP |
| [STORY.md](STORY.md) | Spoiler lengkap, dialog, penempatan, lima kunci dan empat akhir |
| [ASSETS.md](ASSETS.md) | Referensi, lisensi font dan sumber aset orisinal |
| [TESTING.md](TESTING.md) | Uji awal, rute pembuktian, dan kriteria rilis |
| [src/core/rules.ts](src/core/rules.ts) | Fungsi domain murni dan kontrak ID |

## Ekstensi, skill proyek, dan MCP

Pasang [Codex dari OpenAI](https://marketplace.visualstudio.com/items?itemName=openai.chatgpt) bila ingin menggunakan Codex di VS Code. Masuk dengan akun yang sesuai. [ESLint](https://marketplace.visualstudio.com/items?itemName=dbaeumer.vscode-eslint), [Prettier](https://marketplace.visualstudio.com/items?itemName=esbenp.prettier-vscode) dan [Playwright Test](https://marketplace.visualstudio.com/items?itemName=ms-playwright.playwright) bersifat opsional. Daftar saran ada di [.vscode/extensions.json](.vscode/extensions.json). Paket CLI sudah terkunci di `package-lock.json`. Pemain cukup memakai peramban.

Empat alur kerja khusus proyek berada di `.agents/skills/`. Ketik tanda dolar di Codex IDE untuk memilih, atau sebut nama pada prompt. Bila tidak terdeteksi, pastikan Codex dibuka dari akar proyek, lalu minta Codex membaca `.agents/skills/<nama>/SKILL.md` secara langsung.

| Panggilan | Gunakan ketika |
|---|---|
| `$maghribiyya-cerita` | Memeriksa adegan, konsistensi bukti dan syarat ending |
| `$maghribiyya-piksel` | Membuat sprite, mengatur kamera atau meningkatkan atlas |
| `$maghribiyya-web` | Menghubungkan Canvas, DOM, navigasi HP, dan penyimpanan |
| `$maghribiyya-uji` | Menguji regresi dan kesiapan Cloudflare |

Tidak perlu plugin tambahan untuk build atau deploy. [.codex/config.example.toml](.codex/config.example.toml) adalah contoh koneksi dokumentasi Cloudflare dan OpenAI. Secara default keduanya nonaktif. Bila menginginkannya, tinjau URL, salin blok yang dipilih ke `.codex/config.toml` di proyek tepercaya, lalu set `enabled = true` untuk blok itu saja. Bila ada konfigurasi lama, gabungkan tanpa menimpanya. Buka sesi baru. Tidak ada token, pengaturan izin, perubahan model, atau akses akun Cloudflare dalam contoh ini. Tidak ada ekstensi yang dipasang otomatis ke VS Code.

Rujukan resmi [Codex IDE](https://learn.chatgpt.com/docs/codex/ide), [AGENTS.md](https://learn.chatgpt.com/docs/agent-configuration/agents-md), [skill repositori](https://learn.chatgpt.com/docs/build-skills), [MCP](https://learn.chatgpt.com/docs/extend/mcp), [OpenAI Docs MCP](https://developers.openai.com/learn/docs-mcp) dan [Cloudflare Docs MCP](https://developers.cloudflare.com/agents/model-context-protocol/cloudflare/servers-for-cloudflare/).

## Verifikasi dan rilis

```sh
npx playwright install chromium webkit
npm run verify
npm run test:e2e
npm run build
npm run cf:check
```

Untuk melihat hasil build, jalankan `npm run preview`. Alternatifnya, `npm run cf:dev` menjalankan Wrangler lokal. Setelah membangun ulang `dist`, mulai ulang Wrangler lokal agar daftar aset sesuai build terbaru. Hentikan server preview yang memakai port 4173 sebelum menjalankan Playwright. Hanya direktori `dist` yang digunakan sebagai aset Workers. [wrangler.jsonc](wrangler.jsonc) mengatur nama `salah-alamat` dan halaman 404. Tidak perlu binding database, API, maupun server Node di produksi.

**Publikasi oleh pemilik.** Periksa akun dan nama Worker. Jalankan perintah berikut setelah siap menerbitkan hasil build ke akun Cloudflare yang dituju.

```sh
npx wrangler login
npx wrangler whoami
npm run deploy
```

Buka alamat yang benar-benar dicetak Wrangler. Uji lagi lewat HP di jaringan seluler. Penyimpanan browser terpisah per origin. Gunakan menu Simpanan untuk memindahkan progres melalui ekspor dan impor JSON. Rujukan [Cloudflare Workers Static Assets](https://developers.cloudflare.com/workers/static-assets/), [konfigurasi](https://developers.cloudflare.com/workers/static-assets/binding/) dan [perintah Wrangler](https://developers.cloudflare.com/workers/wrangler/commands/).

## Git dan GitHub

Deskripsi repo yang disarankan — *Cerita misteri interaktif 5–15 menit di kampung Indonesia tahun 2003. Satu paket dari hari esok, empat akhir. Vanilla TypeScript, Canvas 2D, dan Cloudflare Workers.*

Perintah berikut untuk pemilik saat ingin menyimpan baseline. Lewati `git init` bila proyek sudah merupakan clone. Periksa hasil staging sebelum commit. Jangan masukkan token, ekspor pemain, laporan pengujian atau kredensial.

```sh
git init
git status --short
```

Untuk repo baru yang hanya berisi kit, gunakan `git add .` setelah meninjau isi. Periksa `git diff --cached --stat`, lalu jalankan `git commit -m "Siapkan konsep, pembuka, dan pengujian Salah Alamat"`. Untuk menghubungkan repo lokal baru ke GitHub kosong, gunakan `git remote add origin URL_REPO_ANDA` dengan alamat asli, cek `git remote -v`, kemudian `git push -u origin HEAD` bila ingin mengunggah. Clone yang sudah memiliki origin tidak memerlukan remote tambahan. Pertimbangkan repo privat jika ingin menjaga spoiler.
