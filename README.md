# GuguGaga AI Video Studio

Studio web statis untuk membuat video kartun pendek Gugu dan Gaga. Replika konsep dari postingan Facebook Andri Septian tentang studio video AI di dalam Muse, dibuat ulang sebagai web statis yang bisa dibuka di mana saja.

## Yang dibuat studio ini

Studio ini membuat storyboard dan prompt, lalu bisa generate video langsung dengan dua cara:

1. **Generate langsung via API key fal.ai.** Tab Generate Video memanggil fal.ai model Veo 3.1 Fast (`fal-ai/veo3/fast`) lewat Queue API di `https://queue.fal.run/fal-ai/veo3/fast`, dengan header `Authorization: Key FAL_KEY`. Status dipolling dari `status_url` yang dikembalikan fal.ai, hasil video diambil dari `response_url`. Tidak ada progres palsu: kalau key belum diisi, tombol tidak jalan.
2. **Generate via Muse.** Tab Generate Video dan tiap scene di Studio Video punya tombol Salin instruksi buat Muse. Instruksi itu berisi prompt scene, durasi, rasio 9:16, bahasa Indonesia, dan karakter Gugu dan Gaga yang terkunci. Tempel di chat Muse lain yang videonya tersedia, dan Muse di sana yang generate langsung.

Fitur yang ada di studio ini:

- Studio Video. Buat storyboard deterministik dari tema. Tiap scene punya judul, narasi, visual, durasi, dan prompt video siap salin untuk Veo atau Kling.
- Generate Video. Pengaturan API key fal.ai, generate video langsung per scene, dan salin instruksi buat Muse.
- Auto Clipper. Pecah durasi total jadi klip 10 detik dengan judul scene.
- Motion Control. Pilih gerakan kamera per scene. Prompt scene langsung diperbarui.
- Studio Lagu. Buat lirik jingle berbahasa Indonesia dari judul dan tema proyek, dengan progres simulasi 0 sampai 100 persen.
- Character Bible. Kartu Gugu dan Gaga yang bisa dikunci dan diedit.
- Story Bible dan Atmosphere Lock. Teks konteks yang dipakai di semua prompt.
- Draft tersimpan. Proyek disimpan di localStorage browser.

## Karakter

- Gugu. Kucing oranye, penasaran, pembelajar, baik hati. Pita biru kecil di leher.
- Gaga. Kucing abu-abu, usil, ceria, berani. Topi merah dan sepeda merah kecil.

Contoh proyek yang sudah terisi: "GuguGagaPaw - Shorts 14 Gaga Jatuh dari Sepeda", durasi 30 detik, vertikal 9:16, bahasa Indonesia. Scene penutupnya "07 Penutup: Gugu dan Gaga Melambaikan Tangan".

## Cara buka

### Cara paling mudah

Buka file `index.html` langsung di browser dengan klik dua kali. Semua fitur jalan offline. File `data/characters.json` dan `data/sample-project.json` dibaca kalau dibuka lewat server, kalau dibuka sebagai file langsung maka data bawaan di `app.js` yang dipakai. Hasilnya sama.

### Lewat server lokal

Jalankan salah satu perintah ini dari folder repo, lalu buka alamat yang muncul di terminal.

```bash
python3 -m http.server 8000
```

atau

```bash
npx serve .
```

### Lewat GitHub Pages

1. Push repo ini ke GitHub.
2. Buka Settings lalu Pages.
3. Pilih branch main dan folder root.
4. Simpan, lalu buka alamat Pages yang diberikan GitHub.

Tidak ada build step dan tidak ada dependency eksternal.

## Cara pakai

1. Isi judul dan tema di form Proyek Baru, lalu klik Simpan sebagai draft.
2. Periksa Character Bible. Kunci karakter supaya tetap konsisten.
3. Isi Story Bible dan Atmosphere Lock, lalu kunci keduanya.
4. Buka tab Studio Video, klik Buat Storyboard, lalu salin prompt per scene atau Salin Semua Prompt.
5. Buka tab Generate Video. Cara pertama: isi API key fal.ai, pilih scene, lalu klik Generate Video via fal.ai. Cara kedua: klik Salin instruksi buat Muse, tempel di chat Muse lain yang videonya tersedia.
6. Buka tab Auto Clipper untuk melihat pembagian klip 10 detik.
7. Buka tab Motion Control untuk mengatur gerakan kamera per scene.
8. Buka tab Studio Lagu untuk membuat dan menyalin lirik jingle.

## Generate Video via fal.ai, detail teknis

- Provider: fal.ai, model `fal-ai/veo3/fast` (Veo 3.1 Fast). Dokumen yang dipakai: https://fal.ai/models/fal-ai/veo3/fast/api dan https://fal.ai/docs/model-apis/model-endpoints/queue, dicek 11 Des 2026.
- Submit: `POST https://queue.fal.run/fal-ai/veo3/fast`, header `Authorization: Key FAL_KEY`, body `prompt`, `aspect_ratio` (hanya 16:9 atau 9:16), `duration` (hanya 4s, 6s, atau 8s), `resolution` (720p atau 1080p), `generate_audio`, `auto_fix`.
- Studio memakai `status_url` dan `response_url` dari jawaban submit fal.ai, bukan merakit URL sendiri. Status dipolling tiap 5 detik sampai COMPLETED, lalu video diambil dari `response_url` dan ditampilkan di studio.
- API key disimpan di localStorage browser saja, tidak dikirim ke mana pun kecuali ke `queue.fal.run` saat Generate diklik. fal.ai sendiri menyarankan proxy server untuk produksi, karena key di browser bisa dibaca siapa pun yang memakai browser itu. Jangan pakai key utama di komputer bersama. Generate di fal.ai berbayar dari kredit fal.ai, isi dulu sebelum generate.
- Kalau key belum diisi, tombol Generate tidak jalan dan tidak menampilkan progres. Kalau fal.ai mengembalikan error, pesan errornya ditampilkan apa adanya.

## Batasan yang jujur

- Akun Muse ini masih diblokir region untuk video AI (dites 11 Des 2026, tetap 403), jadi generate lewat Muse tidak bisa dites di akun ini. Di akun Muse lain yang videonya tersedia, pakai tombol Salin instruksi buat Muse.
- Generate via fal.ai butuh API key dan kredit fal.ai sendiri, dan hanya 4, 6, atau 8 detik per klip.
- Draft dan API key hanya tersimpan di browser yang dipakai, bukan di server. Ganti browser berarti draft dan key lama tidak ikut.
- Gambar karakter belum ada di repo ini. Gambar dibuat terpisah dan bisa ditambahkan nanti.

## Struktur file

- `index.html`. Dashboard dan semua tab, termasuk Generate Video.
- `styles.css`. Semua gaya tampilan.
- `app.js`. Semua logika. Tab, storyboard, clipper, motion control, jingle, draft, localStorage, generate via fal.ai, dan salin instruksi buat Muse.
- `data/characters.json`. Data Character Bible Gugu dan Gaga.
- `data/sample-project.json`. Data proyek contoh lengkap dengan 3 scene dan lirik jingle.
- `PROMPT-UNTUK-MUSE-LAIN.md`. Prompt copy-paste untuk melanjutkan studio ini di akun Muse lain.

## Cara buka di Muse lain

Lihat file `PROMPT-UNTUK-MUSE-LAIN.md`. Salin isi file itu ke Muse lain setelah repo ini di-push ke GitHub, lalu tempel alamat repo GitHub di pesan yang sama.
