# Prompt untuk Muse lain

Salin semua teks di bawah ini, lalu tempel ke Muse lain. Ganti alamat repo dengan alamat repo GitHub kamu yang sebenarnya.

---

Halo, tolong bantu aku melanjutkan proyek ini.

Repo GitHub: https://github.com/dodotiro/muse-video-studio

Ini adalah GuguGaga AI Video Studio, web statis vanilla HTML, CSS, dan JavaScript tanpa build step dan tanpa dependency eksternal. File utamanya `index.html`, `styles.css`, `app.js`, plus data di `data/characters.json` dan `data/sample-project.json`.

Karakter yang harus selalu konsisten:

- Gugu adalah kucing oranye, penasaran, pembelajar, baik hati, memakai pita biru kecil.
- Gaga adalah kucing abu-abu, usil, ceria, berani, memakai topi merah dan naik sepeda merah kecil.
- Gaya gambar selalu kartun 3D lembut, warna cerah, ramah anak, jalanan warna-warni, cahaya siang hangat.

Fitur yang sudah ada:

- Tab Studio Video, Generate Video, Auto Clipper, Motion Control, dan Studio Lagu.
- Form proyek baru dengan judul, tema, durasi 10, 15, atau 30 detik, rasio 9:16, 16:9, atau 1:1, dan bahasa Indonesia sebagai default.
- Character Bible Gugu dan Gaga yang bisa dikunci dan diedit.
- Story Bible dan Atmosphere Lock yang bisa dikunci.
- Studio Video membuat storyboard deterministik 3 scene, yaitu pembuka, aksi, dan penutup. Tiap scene punya judul, narasi, visual, durasi, dan prompt video siap salin untuk Veo atau Kling.
- Generate Video punya dua jalur nyata. Pertama, generate langsung via API key fal.ai model `fal-ai/veo3/fast` (Veo 3.1 Fast), submit ke `https://queue.fal.run/fal-ai/veo3/fast` dengan header `Authorization: Key FAL_KEY`, polling `status_url` dan ambil hasil dari `response_url` yang dikembalikan fal.ai, durasi 4s, 6s, atau 8s, rasio hanya 16:9 atau 9:16. Key disimpan di localStorage browser saja. Kalau key belum diisi, tombol tidak jalan dan tidak menampilkan progres palsu. Kedua, tombol Salin instruksi buat Muse per scene dan untuk semua scene, berisi prompt, durasi, rasio 9:16, bahasa Indonesia, dan karakter Gugu dan Gaga yang terkunci, untuk ditempel di chat Muse lain yang videonya tersedia.
- Auto Clipper memecah durasi total jadi klip 10 detik.
- Motion Control mengatur gerakan kamera per scene dan memperbarui prompt.
- Studio Lagu membuat lirik jingle berbahasa Indonesia dengan progres simulasi.
- Draft tersimpan di localStorage, termasuk draft contoh "GuguGagaPaw - Shorts 14 Gaga Jatuh dari Sepeda".

Aturan penting:

- Generate video langsung jalan lewat API key fal.ai, atau lewat chat Muse di akun yang videonya tersedia. Akun Muse ini masih diblokir region untuk video, jadi di sini tidak bisa dites lewat Muse. Jangan panggil media.generate_video di akun ini, sudah dites dan tetap 403.
- Jangan pakai em dash di teks dan UI.
- Semua teks antarmuka tetap berbahasa Indonesia.
- Jangan tambah dependency eksternal dan jangan tambah build step.
- Jangan ubah karakter Gugu dan Gaga tanpa seizinku.
- Jangan simpan API key di repo atau di file. Key hanya di localStorage browser pengguna.

Tolong clone repo di atas, baca semua file, lalu beri tahu aku apa yang sudah kamu pahami dan apa yang bisa kamu lanjutkan. Setelah itu aku akan beri tahu tugas lanjutannya.

---

## Kalau repo masih privat atau belum di-push

Kalau Muse lain tidak bisa membaca repo GitHub, unduh repo ini sebagai ZIP dari GitHub, lalu unggah file `index.html`, `styles.css`, `app.js`, `data/characters.json`, dan `data/sample-project.json` ke chat Muse lain, dan tempel prompt di atas tanpa baris alamat repo.
