"use strict";

// GuguGaga AI Video Studio
// Semua jalan offline di browser, kecuali Generate Video via fal.ai yang
// memanggil queue.fal.run langsung dari browser. Proyek disimpan di localStorage.
// Generate video langsung jalan lewat API key fal.ai (model fal-ai/veo3/fast,
// Veo 3.1 Fast, diverifikasi dari https://fal.ai/models/fal-ai/veo3/fast/api
// dan https://fal.ai/docs/model-apis/model-endpoints/queue pada 11 Des 2026),
// atau lewat instruksi yang disalin ke chat Muse lain yang videonya tersedia.
// Akun Muse ini masih diblokir region untuk video, jadi di sini tidak bisa dites lewat Muse.

var KUNCI_DRAFT = "gugugaga_drafts_v1";
var KUNCI_KARAKTER = "gugugaga_characters_v1";
var KUNCI_BIBLE = "gugugaga_bible_v1";
var KUNCI_FAL = "gugugaga_fal_key_v1";
var FAL_MODEL = "fal-ai/veo3/fast";
var FAL_SUBMIT_URL = "https://queue.fal.run/fal-ai/veo3/fast";

var KARAKTER_DEFAULT = [
  {
    id: "gugu",
    nama: "Gugu",
    jenis: "Kucing oranye",
    warna: "Oranye cerah, perut putih krem",
    sifat: "Penasaran, pembelajar, baik hati, agak hati-hati",
    pakaian: "Tidak pakai baju, pita biru kecil di leher",
    aksesoris: "Pita biru, tas kecil berisi buku",
    ciriKhas: "Mata besar bulat, telinga tegak, ekor panjang berujung putih",
    peran: "Tokoh utama yang penasaran dan suka belajar hal baru",
    terkunci: true
  },
  {
    id: "gaga",
    nama: "Gaga",
    jenis: "Kucing abu-abu",
    warna: "Abu-abu muda, perut putih",
    sifat: "Usil, ceria, berani, suka bercanda, kadang ceroboh",
    pakaian: "Topi merah",
    aksesoris: "Topi merah, sepeda merah kecil",
    ciriKhas: "Topi merah yang tidak pernah lepas, senyum lebar, mata sipit ceria",
    peran: "Sahabat Gugu yang usil dan suka naik sepeda, sering jatuh tapi tetap tertawa",
    terkunci: true
  }
];

var CONTOH_PROYEK = {
  id: "sample-gaga-jatuh-sepeda",
  judul: "GuguGagaPaw - Shorts 14 Gaga Jatuh dari Sepeda",
  tema: "Gaga naik sepeda terlalu cepat, jatuh di jalan, Gugu menolong, lalu mereka tertawa bersama",
  durasiDetik: 30,
  rasio: "9:16",
  bahasa: "Indonesia",
  storyBible: "Gugu dan Gaga adalah sahabat kucing yang tinggal di jalanan warna-warni. Setiap cerita selalu berakhir hangat. Gaga boleh jatuh dan ceroboh, tapi tidak pernah terluka parah. Gugu selalu menolong dengan sabar. Humornya ringan dan aman untuk anak.",
  atmosphereLock: "Kartun 3D lembut, warna cerah, cahaya siang yang hangat, jalanan bersih warna-warni, langit biru, suasana ceria dan ramah anak. Tidak ada suasana gelap atau menakutkan.",
  scenes: [
    {
      nomor: 1,
      judul: "01 Pembuka: Gaga Naik Sepeda dengan Cepat",
      narasi: "Di jalanan yang cerah, Gaga mengayuh sepeda merahnya dengan sangat cepat sambil tertawa.",
      visual: "Gaga kucing abu-abu bertopi merah naik sepeda merah di jalanan warna-warni, Gugu kucing oranye melambaikan tangan dari pinggir jalan.",
      durasiDetik: 10,
      gerakanKamera: "follow",
      promptVideo: "Vertical 9:16 cute 3D cartoon, bright colorful street in daylight. Gaga, a grey cat wearing a red cap, rides a small red bicycle fast and laughs. Gugu, an orange cat with a small blue ribbon, waves from the sidewalk. Soft warm light, cheerful, child friendly, no text in image. Camera follows the bicycle smoothly."
    },
    {
      nomor: 2,
      judul: "02 Aksi: Gaga Jatuh dari Sepeda",
      narasi: "Sepeda Gaga oleng, lalu Gaga jatuh pelan di atas rumput. Gugu berlari menolong.",
      visual: "Sepeda merah oleng di tikungan, Gaga jatuh pelan ke rumput hijau, Gugu berlari ke arah Gaga dengan wajah khawatir.",
      durasiDetik: 10,
      gerakanKamera: "zoom in",
      promptVideo: "Vertical 9:16 cute 3D cartoon, bright colorful street in daylight. Gaga, a grey cat wearing a red cap, wobbles on a small red bicycle and falls gently onto soft green grass. Gugu, an orange cat with a small blue ribbon, runs to help with a worried but kind face. Soft warm light, cheerful, child friendly, no text in image. Camera slowly zooms in on Gaga."
    },
    {
      nomor: 3,
      judul: "07 Penutup: Gugu dan Gaga Melambaikan Tangan",
      narasi: "Gaga bangkit, mereka tertawa bersama, lalu melambaikan tangan ke penonton.",
      visual: "Gugu dan Gaga berdiri di jalanan warna-warni di samping sepeda merah, melambaikan tangan ke penonton sambil tersenyum.",
      durasiDetik: 10,
      gerakanKamera: "static",
      promptVideo: "Vertical 9:16 cute 3D cartoon, bright colorful street in daylight. Gugu, an orange cat with a small blue ribbon, and Gaga, a grey cat wearing a red cap, stand next to a small red bicycle and wave at the viewer with big smiles. Soft warm light, cheerful, child friendly, no text in image. Static camera."
    }
  ],
  jingle: "Gugu oranye, Gaga abu-abu\nNaik sepeda, ayo melaju\nJatuh sedikit, tidak apa-apa\nBangun lagi, tertawa bersama\nGugu Gaga, sahabat selamanya\nMelambaikan tangan, sampai jumpa"
};

var GERAKAN_KAMERA = {
  "static": "Static camera",
  "pan kiri": "Slow pan left",
  "pan kanan": "Slow pan right",
  "zoom in": "Slow zoom in",
  "zoom out": "Slow zoom out",
  "follow": "Camera follows the subject smoothly",
  "tilt": "Slow tilt up"
};

var state = {
  proyek: JSON.parse(JSON.stringify(CONTOH_PROYEK)),
  karakter: JSON.parse(JSON.stringify(KARAKTER_DEFAULT)),
  storyBible: CONTOH_PROYEK.storyBible,
  atmosphereLock: CONTOH_PROYEK.atmosphereLock,
  storyTerkunci: true,
  atmosphereTerkunci: true,
  scenes: JSON.parse(JSON.stringify(CONTOH_PROYEK.scenes)),
  jingle: CONTOH_PROYEK.jingle,
  drafts: [],
  falKey: "",
  sedangGenerate: false,
  timerPolling: null
};

function $(id) { return document.getElementById(id); }
function esc(teks) {
  return String(teks == null ? "" : teks)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
function simpanLocal(kunci, nilai) {
  try { localStorage.setItem(kunci, JSON.stringify(nilai)); } catch (e) { /* penyimpanan penuh atau diblokir, abaikan */ }
}
function bacaLocal(kunci) {
  try {
    var raw = localStorage.getItem(kunci);
    return raw ? JSON.parse(raw) : null;
  } catch (e) { return null; }
}
function hashTeks(teks) {
  var h = 0;
  var s = String(teks || "");
  for (var i = 0; i < s.length; i++) { h = (h * 31 + s.charCodeAt(i)) >>> 0; }
  return h;
}
function salinTeks(teks, tombol) {
  function selesai() {
    if (tombol) {
      var lama = tombol.textContent;
      tombol.textContent = "Tersalin";
      setTimeout(function () { tombol.textContent = lama; }, 1500);
    }
  }
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(teks).then(selesai, function () { salinManual(teks); selesai(); });
  } else {
    salinManual(teks);
    selesai();
  }
}
function salinManual(teks) {
  var area = document.createElement("textarea");
  area.value = teks;
  document.body.appendChild(area);
  area.select();
  try { document.execCommand("copy"); } catch (e) { /* abaikan */ }
  document.body.removeChild(area);
}

function proyekDariForm() {
  return {
    id: state.proyek.id || ("proyek-" + Date.now()),
    judul: $("judul").value.trim() || "Proyek GuguGaga Tanpa Judul",
    tema: $("tema").value.trim() || "Gugu dan Gaga bermain bersama di jalanan warna-warni",
    durasiDetik: parseInt($("durasi").value, 10) || 30,
    rasio: $("rasio").value,
    bahasa: $("bahasa").value,
    storyBible: state.storyBible,
    atmosphereLock: state.atmosphereLock,
    scenes: state.scenes,
    jingle: state.jingle
  };
}
function isiFormDariProyek(p) {
  $("judul").value = p.judul || "";
  $("tema").value = p.tema || "";
  $("durasi").value = String(p.durasiDetik || 30);
  $("rasio").value = p.rasio || "9:16";
  $("bahasa").value = p.bahasa || "Indonesia";
  state.proyek = JSON.parse(JSON.stringify(p));
  state.scenes = JSON.parse(JSON.stringify(p.scenes || []));
  state.storyBible = p.storyBible || state.storyBible;
  state.atmosphereLock = p.atmosphereLock || state.atmosphereLock;
  state.jingle = p.jingle || "";
  $("storyBible").value = state.storyBible;
  $("atmosphereLock").value = state.atmosphereLock;
  renderKarakter();
  renderStoryboard();
  renderKlip();
  renderMotion();
  renderJingle();
  renderGenerate();
}

function renderKarakter() {
  var wadah = $("daftarKarakter");
  wadah.innerHTML = state.karakter.map(function (k) {
    var dis = k.terkunci ? "disabled" : "";
    return '<div class="karakter ' + esc(k.id) + '">' +
      '<h3>' + esc(k.nama) + ' - ' + esc(k.jenis) + '</h3>' +
      '<label>Nama <input data-k="' + esc(k.id) + '" data-f="nama" value="' + esc(k.nama) + '" ' + dis + '></label>' +
      '<label>Warna <input data-k="' + esc(k.id) + '" data-f="warna" value="' + esc(k.warna) + '" ' + dis + '></label>' +
      '<label>Sifat <input data-k="' + esc(k.id) + '" data-f="sifat" value="' + esc(k.sifat) + '" ' + dis + '></label>' +
      '<label>Pakaian dan aksesori <input data-k="' + esc(k.id) + '" data-f="aksesoris" value="' + esc(k.aksesoris) + '" ' + dis + '></label>' +
      '<label>Ciri khas <input data-k="' + esc(k.id) + '" data-f="ciriKhas" value="' + esc(k.ciriKhas) + '" ' + dis + '></label>' +
      '<p>' + esc(k.peran) + '</p>' +
      '<label class="kunci"><input type="checkbox" data-kunci="' + esc(k.id) + '" ' + (k.terkunci ? "checked" : "") + '> Kunci karakter ini</label>' +
      '</div>';
  }).join("");
  wadah.querySelectorAll("input[data-k]").forEach(function (el) {
    el.addEventListener("input", function () {
      var kar = state.karakter.find(function (x) { return x.id === el.getAttribute("data-k"); });
      if (kar) { kar[el.getAttribute("data-f")] = el.value; simpanLocal(KUNCI_KARAKTER, state.karakter); }
    });
  });
  wadah.querySelectorAll("input[data-kunci]").forEach(function (el) {
    el.addEventListener("change", function () {
      var kar = state.karakter.find(function (x) { return x.id === el.getAttribute("data-kunci"); });
      if (kar) { kar.terkunci = el.checked; simpanLocal(KUNCI_KARAKTER, state.karakter); renderKarakter(); }
    });
  });
}

function kunciBible() {
  $("storyBible").disabled = state.storyTerkunci;
  $("atmosphereLock").disabled = state.atmosphereTerkunci;
  $("kunciStory").checked = state.storyTerkunci;
  $("kunciAtmosphere").checked = state.atmosphereTerkunci;
}

function deskripsiKarakterUntukPrompt() {
  return state.karakter.map(function (k) {
    return k.nama + ", " + k.jenis.toLowerCase() + " (" + k.warna + ", " + k.aksesoris + ")";
  }).join(" and ");
}

function buatPrompt(scene, proyek) {
  var gerak = GERAKAN_KAMERA[scene.gerakanKamera] || GERAKAN_KAMERA.static;
  var arah = proyek.rasio === "9:16" ? "Vertical 9:16" : proyek.rasio === "16:9" ? "Horizontal 16:9" : "Square 1:1";
  return arah + " cute 3D cartoon, " + state.atmosphereLock.toLowerCase() + " " +
    deskripsiKarakterUntukPrompt() + ". " + scene.visual + " " +
    "Soft warm light, cheerful, child friendly, no text in image. " + gerak + ".";
}

function rasioFal(rasio) {
  // Veo 3 Fast di fal.ai hanya mendukung 16:9 dan 9:16.
  return rasio === "16:9" ? "16:9" : "9:16";
}
function durasiFalUntukScene(detik) {
  if (detik >= 8) { return "8s"; }
  if (detik >= 6) { return "6s"; }
  return "4s";
}
function deskripsiKarakterTerkunci() {
  return state.karakter.map(function (k) {
    return "- " + k.nama + ": " + k.jenis + ", warna " + k.warna + ", sifat " + k.sifat + ", " + k.aksesoris + ", ciri khas " + k.ciriKhas + ". Peran: " + k.peran + ".";
  }).join("\n");
}
function buatInstruksiMuse(scene, proyek) {
  var durasiFal = durasiFalUntukScene(scene.durasiDetik);
  return "Tolong generate video AI langsung untuk scene ini, jangan hanya beri prompt atau storyboard.\n\n" +
    "Proyek: " + proyek.judul + "\n" +
    "Scene: " + scene.judul + "\n" +
    "Narasi: " + scene.narasi + "\n" +
    "Visual: " + scene.visual + "\n" +
    "Durasi: " + scene.durasiDetik + " detik (kalau modelmu maksimal 8 detik per klip, buat " + durasiFal + ")\n" +
    "Rasio: " + proyek.rasio + " (vertikal 9:16 kalau proyeknya 9:16)\n" +
    "Bahasa: " + proyek.bahasa + "\n" +
    "Gerakan kamera: " + scene.gerakanKamera + "\n\n" +
    "Karakter yang terkunci, jangan diubah:\n" + deskripsiKarakterTerkunci() + "\n\n" +
    "Story Bible: " + state.storyBible + "\n\n" +
    "Atmosphere Lock: " + state.atmosphereLock + "\n\n" +
    "Prompt video: " + scene.promptVideo + "\n\n" +
    "Buat videonya sekarang dan lampirkan hasil videonya di chat ini.";
}
function buatSemuaInstruksiMuse(proyek) {
  return state.scenes.map(function (s) { return buatInstruksiMuse(s, proyek); }).join("\n\n---\n\n");
}
function tampilStatusFalKey() {
  var el = $("statusFalKey");
  if (!el) { return; }
  if (state.falKey) {
    el.textContent = "API key tersimpan di browser ini (akhiran " + state.falKey.slice(-4) + "). Key tidak ditampilkan utuh di sini.";
  } else {
    el.textContent = "Belum ada API key tersimpan.";
  }
}
function renderGenerate() {
  var pilih = $("pilihSceneGenerate");
  if (!pilih) { return; }
  pilih.innerHTML = state.scenes.map(function (s, i) {
    return '<option value="' + i + '">' + esc(s.judul) + '</option>';
  }).join("");
  if (state.scenes.length > 0) {
    var idx = parseInt(pilih.value || "0", 10) || 0;
    if (idx >= state.scenes.length) { idx = 0; }
    pilih.value = String(idx);
    $("durasiFal").value = durasiFalUntukScene(state.scenes[idx].durasiDetik);
    $("previewInstruksiMuse").textContent = buatInstruksiMuse(state.scenes[idx], proyekDariForm());
  } else {
    $("previewInstruksiMuse").textContent = "Buat storyboard dulu di tab Studio Video, lalu pilih scene di atas.";
  }
  tampilStatusFalKey();
}
function setProgresGenerate(persen, status) {
  $("bilahGenerate").style.width = persen + "%";
  $("persenGenerate").textContent = persen + "%";
  $("statusGenerate").textContent = status || "";
}
async function generateVideoFal() {
  if (state.sedangGenerate) { return; }
  var tombol = $("tombolGenerateFal");
  // Jangan tampilkan progres apa pun sebelum key dan scene dicek.
  if (!state.falKey) {
    setProgresGenerate(0, "API key fal.ai belum diisi. Isi dulu di Pengaturan di atas, lalu klik Generate lagi.");
    $("falKey").focus();
    return;
  }
  if (!state.scenes || state.scenes.length === 0) {
    setProgresGenerate(0, "Belum ada scene. Buat storyboard dulu di tab Studio Video.");
    return;
  }
  var idx = parseInt($("pilihSceneGenerate").value || "0", 10) || 0;
  var scene = state.scenes[idx];
  var proyek = proyekDariForm();
  state.sedangGenerate = true;
  tombol.disabled = true;
  setProgresGenerate(5, "Mengirim ke fal.ai (" + FAL_MODEL + ")...");
  try {
    var res = await fetch(FAL_SUBMIT_URL, {
      method: "POST",
      headers: {
        "Authorization": "Key " + state.falKey,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        prompt: scene.promptVideo,
        aspect_ratio: rasioFal(proyek.rasio),
        duration: $("durasiFal").value,
        resolution: $("resolusiFal").value,
        generate_audio: $("audioFal").value === "ya",
        auto_fix: true
      })
    });
    var data = await res.json().catch(function () { return {}; });
    if (!res.ok) {
      throw new Error("fal.ai menolak permintaan (HTTP " + res.status + "). " + (data.detail || data.message || "Periksa API key dan kredit fal.ai kamu."));
    }
    // Pakai URL yang dikembalikan fal.ai, jangan rakit URL sendiri.
    // Dokumen queue fal.ai: URL hasil submit memakai owner dan app saja,
    // URL yang berisi path endpoint penuh bisa mengembalikan 405.
    var statusUrl = data.status_url;
    var responseUrl = data.response_url;
    var requestId = data.request_id || "";
    if (!statusUrl || !responseUrl) {
      throw new Error("fal.ai tidak mengembalikan status_url dan response_url. Coba lagi.");
    }
    setProgresGenerate(15, "Masuk antrean fal.ai. Request ID: " + requestId);
    var selesai = false;
    var percobaan = 0;
    while (!selesai) {
      percobaan++;
      if (percobaan > 120) {
        throw new Error("Waktu tunggu habis setelah 10 menit polling. Request ID: " + requestId + ". Cek lagi nanti di dashboard fal.ai.");
      }
      await new Promise(function (r) { setTimeout(r, 5000); });
      var sRes = await fetch(statusUrl, { headers: { "Authorization": "Key " + state.falKey } });
      var sData = await sRes.json().catch(function () { return {}; });
      if (!sRes.ok) {
        throw new Error("Gagal cek status fal.ai (HTTP " + sRes.status + "). " + (sData.detail || sData.message || ""));
      }
      var status = sData.status || "";
      var posisi = (sData.queue_position != null) ? " Posisi antrean: " + sData.queue_position + "." : "";
      if (status === "IN_QUEUE") {
        setProgresGenerate(25, "Masih antre di fal.ai." + posisi);
      } else if (status === "IN_PROGRESS") {
        setProgresGenerate(60, "fal.ai sedang membuat video..." + posisi);
      } else if (status === "COMPLETED") {
        if (sData.error) { throw new Error("fal.ai selesai tapi gagal: " + sData.error); }
        selesai = true;
      } else if (status) {
        setProgresGenerate(40, "Status fal.ai: " + status + "." + posisi);
      }
    }
    setProgresGenerate(85, "Mengambil hasil video...");
    var rRes = await fetch(responseUrl, { headers: { "Authorization": "Key " + state.falKey } });
    var rData = await rRes.json().catch(function () { return {}; });
    if (!rRes.ok) {
      throw new Error("Gagal mengambil hasil fal.ai (HTTP " + rRes.status + "). " + (rData.detail || rData.message || ""));
    }
    var videoUrl = rData && rData.video && rData.video.url ? rData.video.url : (rData && rData.data && rData.data.video && rData.data.video.url ? rData.data.video.url : "");
    if (!videoUrl) {
      throw new Error("fal.ai selesai tapi tidak mengembalikan URL video. Request ID: " + requestId);
    }
    setProgresGenerate(100, "Video selesai: " + scene.judul);
    $("hasilVideo").innerHTML = '<h3>' + esc(scene.judul) + '</h3>' +
      '<video src="' + esc(videoUrl) + '" controls playsinline></video>' +
      '<p><a href="' + esc(videoUrl) + '" target="_blank" rel="noopener">Buka atau unduh video</a> - Request ID: ' + esc(requestId) + '</p>';
  } catch (e) {
    setProgresGenerate(0, "Gagal generate: " + (e && e.message ? e.message : "Terjadi kesalahan. Periksa API key, kredit fal.ai, dan koneksi internet."));
    $("hasilVideo").innerHTML = "<p>Gagal generate video. Pesan error ada di status di atas. Key kamu tetap tersimpan di browser ini.</p>";
  } finally {
    state.sedangGenerate = false;
    tombol.disabled = false;
  }
}

function buatStoryboard() {
  var proyek = proyekDariForm();
  state.proyek = proyek;
  var tema = proyek.tema;
  var bawah = tema.toLowerCase();
  var h = hashTeks(tema);
  var durasiScene = Math.max(3, Math.round(proyek.durasiDetik / 3));
  var aksi = "Gugu dan Gaga bermain bersama";
  var aksiVisual = "Gugu dan Gaga bermain bersama di jalanan warna-warni sambil tertawa";
  if (bawah.indexOf("sepeda") !== -1 || bawah.indexOf("jatuh") !== -1) {
    aksi = "Gaga jatuh dari sepeda, Gugu menolong";
    aksiVisual = "Sepeda merah Gaga oleng di tikungan, Gaga jatuh pelan ke rumput hijau, Gugu berlari menolong";
  } else if (bawah.indexOf("belajar") !== -1 || bawah.indexOf("buku") !== -1) {
    aksi = "Gugu mengajari Gaga membaca buku";
    aksiVisual = "Gugu membuka buku di taman, Gaga duduk di sampingnya dengan wajah penasaran";
  } else if (bawah.indexOf("hujan") !== -1) {
    aksi = "Hujan turun, mereka berteduh dan bermain air";
    aksiVisual = "Hujan rintik turun di jalanan warna-warni, Gugu dan Gaga berteduh di bawah payung kuning";
  } else if (h % 2 === 0) {
    aksi = "Mereka menemukan layang-layang dan menerbangkannya";
    aksiVisual = "Gugu memegang layang-layang warna-warni, Gaga berlari sambil memegang benang di taman";
  }
  var pembukaPilihan = [
    "Di pagi yang cerah, Gugu dan Gaga memulai hari di jalanan warna-warni.",
    "Di jalanan yang cerah, Gugu dan Gaga bertemu dan menyapa dengan ceria.",
    "Matahari bersinar hangat saat Gugu dan Gaga keluar bermain."
  ];
  var pembuka = pembukaPilihan[h % pembukaPilihan.length];
  var dataScene = [
    { judul: "01 Pembuka", narasi: pembuka + " Tema hari ini: " + tema + ".", visual: "Gugu kucing oranye dengan pita biru dan Gaga kucing abu-abu bertopi merah berdiri di jalanan warna-warni sambil tersenyum.", gerakanKamera: "static" },
    { judul: "02 Aksi: " + aksi, narasi: "Lalu terjadilah hal yang seru. " + aksi + ". Gugu tetap tenang dan Gaga tetap ceria.", visual: aksiVisual + ".", gerakanKamera: "follow" },
    { judul: "07 Penutup: Gugu dan Gaga Melambaikan Tangan", narasi: "Mereka tertawa bersama, lalu melambaikan tangan ke penonton.", visual: "Gugu dan Gaga berdiri di jalanan warna-warni di samping sepeda merah, melambaikan tangan ke penonton sambil tersenyum.", gerakanKamera: "static" }
  ];
  state.scenes = dataScene.map(function (s, i) {
    var scene = {
      nomor: i + 1,
      judul: s.judul,
      narasi: s.narasi,
      visual: s.visual,
      durasiDetik: durasiScene,
      gerakanKamera: s.gerakanKamera,
      promptVideo: ""
    };
    scene.promptVideo = buatPrompt(scene, proyek);
    return scene;
  });
  state.proyek.scenes = state.scenes;
  renderStoryboard();
  renderKlip();
  renderMotion();
  renderGenerate();
  $("statusStoryboard").textContent = "Storyboard dibuat. Ada " + state.scenes.length + " scene, tiap scene " + durasiScene + " detik.";
}

function renderStoryboard() {
  var wadah = $("hasilStoryboard");
  if (!state.scenes || state.scenes.length === 0) {
    wadah.innerHTML = "<p>Belum ada storyboard. Isi tema di atas, lalu klik Buat Storyboard.</p>";
    return;
  }
  wadah.innerHTML = state.scenes.map(function (s, i) {
    return '<div class="scene"><h3>' + esc(s.judul) + '</h3>' +
      '<p><strong>Narasi:</strong> ' + esc(s.narasi) + '</p>' +
      '<p><strong>Visual:</strong> ' + esc(s.visual) + '</p>' +
      '<p><strong>Durasi:</strong> ' + esc(s.durasiDetik) + ' detik - <strong>Gerakan kamera:</strong> ' + esc(s.gerakanKamera) + '</p>' +
      '<div class="prompt">' + esc(s.promptVideo) + '</div>' +
      '<button class="kecil sekunder" data-salin-scene="' + i + '">Salin prompt scene ini</button>' +
      '<button class="kecil" data-instruksi-scene="' + i + '">Salin instruksi buat Muse</button>' +
      '<button class="kecil hijau" data-generate-scene="' + i + '">Generate Video (fal.ai)</button></div>';
  }).join("");
  wadah.querySelectorAll("[data-salin-scene]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      salinTeks(state.scenes[parseInt(btn.getAttribute("data-salin-scene"), 10)].promptVideo, btn);
    });
  });
  wadah.querySelectorAll("[data-instruksi-scene]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var idx = parseInt(btn.getAttribute("data-instruksi-scene"), 10);
      salinTeks(buatInstruksiMuse(state.scenes[idx], proyekDariForm()), btn);
    });
  });
  wadah.querySelectorAll("[data-generate-scene]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var idx = parseInt(btn.getAttribute("data-generate-scene"), 10);
      gantiTab("generate");
      renderGenerate();
      $("pilihSceneGenerate").value = String(idx);
      renderGenerate();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });
}

function renderKlip() {
  var wadah = $("daftarKlip");
  var proyek = proyekDariForm();
  var total = proyek.durasiDetik;
  var jumlah = Math.ceil(total / 10);
  var html = "";
  for (var i = 0; i < jumlah; i++) {
    var mulai = i * 10;
    var akhir = Math.min(total, (i + 1) * 10);
    var scene = state.scenes[i] || state.scenes[state.scenes.length - 1];
    var judulScene = scene ? scene.judul : "Klip " + (i + 1);
    html += '<div class="klip"><span><strong>Klip ' + (i + 1) + '</strong> - ' + esc(judulScene) + '</span><span>' + mulai + ' sampai ' + akhir + ' detik</span></div>';
  }
  wadah.innerHTML = html + '<p class="status">Total ' + jumlah + ' klip dari ' + total + ' detik. Tiap klip maksimal 10 detik.</p>';
}

function renderMotion() {
  var pilih = $("pilihSceneMotion");
  pilih.innerHTML = state.scenes.map(function (s, i) {
    return '<option value="' + i + '">' + esc(s.judul) + '</option>';
  }).join("");
  if (state.scenes.length > 0) { tampilMotion(0); }
}
function tampilMotion(index) {
  var s = state.scenes[index];
  if (!s) { $("detailMotion").innerHTML = "<p>Buat storyboard dulu.</p>"; return; }
  var tombol = Object.keys(GERAKAN_KAMERA).map(function (nama) {
    var aktif = s.gerakanKamera === nama ? "hijau" : "sekunder";
    return '<button class="' + aktif + ' kecil" data-gerak="' + esc(nama) + '" data-scene="' + index + '">' + esc(nama) + '</button>';
  }).join("");
  $("detailMotion").innerHTML = '<h3>' + esc(s.judul) + '</h3><p>Gerakan saat ini: <strong>' + esc(s.gerakanKamera) + '</strong></p>' + tombol +
    '<p>Prompt diperbarui otomatis dan bisa disalin di tab Studio Video.</p>';
  $("detailMotion").querySelectorAll("[data-gerak]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var idx = parseInt(btn.getAttribute("data-scene"), 10);
      state.scenes[idx].gerakanKamera = btn.getAttribute("data-gerak");
      state.scenes[idx].promptVideo = buatPrompt(state.scenes[idx], proyekDariForm());
      renderStoryboard();
      renderGenerate();
      tampilMotion(idx);
    });
  });
}

function buatJingle() {
  var proyek = proyekDariForm();
  var judul = proyek.judul.replace("GuguGagaPaw", "Gugu Gaga").replace("Shorts", "").trim();
  var lirik = "Gugu oranye, Gaga abu-abu\n" +
    "Tema kita hari ini " + proyek.tema.toLowerCase() + "\n" +
    "Jatuh sedikit, tidak apa-apa\n" +
    "Bangun lagi, tertawa bersama\n" +
    "Gugu Gaga, sahabat selamanya\n" +
    "Melambaikan tangan, sampai jumpa\n" +
    "(" + judul + ")";
  state.jingle = lirik;
  var tombol = $("tombolJingle");
  var bilah = $("bilahJingle");
  var persenTeks = $("persenJingle");
  tombol.disabled = true;
  var persen = 0;
  $("statusJingle").textContent = "Membuat jingle " + proyek.judul + ".";
  var timer = setInterval(function () {
    persen += 5;
    if (persen > 100) { persen = 100; }
    bilah.style.width = persen + "%";
    persenTeks.textContent = persen + "%";
    if (persen >= 100) {
      clearInterval(timer);
      tombol.disabled = false;
      renderJingle();
      $("statusJingle").textContent = "Jingle selesai. Lirik tersimpan di proyek ini.";
    }
  }, 90);
}
function renderJingle() {
  $("hasilJingle").textContent = state.jingle || "Belum ada lirik. Klik Buat Jingle.";
}

function renderDrafts() {
  var wadah = $("daftarDraft");
  if (!state.drafts || state.drafts.length === 0) {
    wadah.innerHTML = "<p>Belum ada draft tersimpan.</p>";
    return;
  }
  wadah.innerHTML = state.drafts.map(function (d) {
    return '<div class="draft"><div><strong>' + esc(d.judul) + '</strong><br>' + esc(d.tema || "") + ' - ' + esc(d.durasiDetik) + ' detik, ' + esc(d.rasio) + '</div>' +
      '<div><button class="kecil" data-muat="' + esc(d.id) + '">Buka</button> <button class="kecil merah" data-hapus="' + esc(d.id) + '">Hapus</button></div></div>';
  }).join("");
  wadah.querySelectorAll("[data-muat]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var d = state.drafts.find(function (x) { return x.id === btn.getAttribute("data-muat"); });
      if (d) { isiFormDariProyek(d); window.scrollTo({ top: 0, behavior: "smooth" }); }
    });
  });
  wadah.querySelectorAll("[data-hapus]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      state.drafts = state.drafts.filter(function (x) { return x.id !== btn.getAttribute("data-hapus"); });
      simpanLocal(KUNCI_DRAFT, state.drafts);
      renderDrafts();
    });
  });
}

function simpanDraft() {
  var p = proyekDariForm();
  p.scenes = state.scenes;
  p.jingle = state.jingle;
  var ada = state.drafts.findIndex(function (x) { return x.id === p.id; });
  if (ada >= 0) { state.drafts[ada] = p; } else { state.drafts.unshift(p); }
  simpanLocal(KUNCI_DRAFT, state.drafts);
  renderDrafts();
  $("statusDraft").textContent = "Draft tersimpan: " + p.judul;
}

function gantiTab(nama) {
  document.querySelectorAll(".tab button").forEach(function (b) {
    b.classList.toggle("aktif", b.getAttribute("data-tab") === nama);
  });
  document.querySelectorAll(".panel-tab").forEach(function (panel) {
    panel.hidden = panel.id !== "tab-" + nama;
  });
}

function muatDataAwal() {
  var kar = bacaLocal(KUNCI_KARAKTER);
  if (kar && kar.length) { state.karakter = kar; }
  var bible = bacaLocal(KUNCI_BIBLE);
  if (bible) {
    state.storyBible = bible.storyBible || state.storyBible;
    state.atmosphereLock = bible.atmosphereLock || state.atmosphereLock;
  }
  var drafts = bacaLocal(KUNCI_DRAFT);
  if (drafts && drafts.length) {
    state.drafts = drafts;
  } else {
    state.drafts = [JSON.parse(JSON.stringify(CONTOH_PROYEK))];
    simpanLocal(KUNCI_DRAFT, state.drafts);
  }
  // Coba baca file data JSON kalau dibuka lewat server atau GitHub Pages.
  // Kalau dibuka langsung sebagai file, fetch gagal dan data bawaan di atas tetap dipakai.
  if (window.fetch) {
    fetch("data/characters.json").then(function (r) { return r.json(); }).then(function (data) {
      if (data && data.characters && !bacaLocal(KUNCI_KARAKTER)) {
        state.karakter = data.characters.map(function (k) {
          k.terkunci = true;
          return k;
        });
        renderKarakter();
      }
    }).catch(function () { /* abaikan, pakai data bawaan */ });
    fetch("data/sample-project.json").then(function (r) { return r.json(); }).then(function (data) {
      if (data && data.judul && !bacaLocal(KUNCI_DRAFT)) {
        state.drafts = [data];
        simpanLocal(KUNCI_DRAFT, state.drafts);
        renderDrafts();
      }
    }).catch(function () { /* abaikan, pakai data bawaan */ });
  }
}

document.addEventListener("DOMContentLoaded", function () {
  var keyTersimpan = bacaLocal(KUNCI_FAL);
  if (typeof keyTersimpan === "string" && keyTersimpan) { state.falKey = keyTersimpan; }
  muatDataAwal();
  isiFormDariProyek(state.proyek);
  kunciBible();
  renderDrafts();
  renderGenerate();

  document.querySelectorAll(".tab button").forEach(function (b) {
    b.addEventListener("click", function () { gantiTab(b.getAttribute("data-tab")); });
  });
  $("tombolStoryboard").addEventListener("click", buatStoryboard);
  $("tombolSimpanDraft").addEventListener("click", simpanDraft);
  $("tombolSalinSemua").addEventListener("click", function (e) {
    var semua = state.scenes.map(function (s) { return s.judul + "\n" + s.promptVideo; }).join("\n\n");
    salinTeks(semua, e.currentTarget);
  });
  $("tombolKlip").addEventListener("click", renderKlip);
  $("pilihSceneMotion").addEventListener("change", function (e) { tampilMotion(parseInt(e.target.value, 10)); });
  $("tombolJingle").addEventListener("click", buatJingle);
  $("tombolSalinJingle").addEventListener("click", function (e) { salinTeks(state.jingle || "", e.currentTarget); });
  $("tombolSimpanFalKey").addEventListener("click", function () {
    var nilai = $("falKey").value.trim();
    if (!nilai) {
      $("statusFalKey").textContent = "Key kosong. Tempel FAL_KEY dulu.";
      return;
    }
    state.falKey = nilai;
    simpanLocal(KUNCI_FAL, nilai);
    $("falKey").value = "";
    tampilStatusFalKey();
  });
  $("tombolHapusFalKey").addEventListener("click", function () {
    state.falKey = "";
    try { localStorage.removeItem(KUNCI_FAL); } catch (e) { /* abaikan */ }
    $("falKey").value = "";
    tampilStatusFalKey();
    setProgresGenerate(0, "");
  });
  $("pilihSceneGenerate").addEventListener("change", function () { renderGenerate(); });
  $("tombolGenerateFal").addEventListener("click", generateVideoFal);
  $("tombolSalinInstruksiMuse").addEventListener("click", function (e) {
    var idx = parseInt($("pilihSceneGenerate").value || "0", 10) || 0;
    if (!state.scenes[idx]) { $("statusInstruksiMuse").textContent = "Belum ada scene. Buat storyboard dulu."; return; }
    salinTeks(buatInstruksiMuse(state.scenes[idx], proyekDariForm()), e.currentTarget);
    $("statusInstruksiMuse").textContent = "Instruksi scene tersalin. Tempel di chat Muse lain.";
  });
  $("tombolSalinSemuaInstruksiMuse").addEventListener("click", function (e) {
    if (!state.scenes.length) { $("statusInstruksiMuse").textContent = "Belum ada scene. Buat storyboard dulu."; return; }
    salinTeks(buatSemuaInstruksiMuse(proyekDariForm()), e.currentTarget);
    $("statusInstruksiMuse").textContent = "Semua instruksi (3 scene) tersalin. Tempel di chat Muse lain.";
  });
  $("storyBible").addEventListener("input", function (e) {
    state.storyBible = e.target.value;
    simpanLocal(KUNCI_BIBLE, { storyBible: state.storyBible, atmosphereLock: state.atmosphereLock });
  });
  $("atmosphereLock").addEventListener("input", function (e) {
    state.atmosphereLock = e.target.value;
    simpanLocal(KUNCI_BIBLE, { storyBible: state.storyBible, atmosphereLock: state.atmosphereLock });
  });
  $("kunciStory").addEventListener("change", function (e) { state.storyTerkunci = e.target.checked; kunciBible(); });
  $("kunciAtmosphere").addEventListener("change", function (e) { state.atmosphereTerkunci = e.target.checked; kunciBible(); });
});
