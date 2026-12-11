/**
 * Bagian Game Dev di beranda: game Roblox 555 Island dan proyek yang sedang
 * dikerjakan. Teks dua bahasa ({ en, id }), seperti data proyek.
 *
 * Isi GAME.gameLink dengan link game di Roblox (https://www.roblox.com/games/...)
 * agar tombol "Play on Roblox" muncul. Bila kosong, tombolnya disembunyikan.
 */
export const GAME = {
  nama: "555 Island",
  platform: "Roblox · Luau",
  gameLink: "",
  youtube: "https://www.youtube.com/@wilss13",
  ringkas: {
    en: "A social hangout game on Roblox that I design, script, and run myself. Real players stress the code every day, so most of my work is making systems stay correct under load: syncing state across clients, handling purchases safely, and finding performance bottlenecks.",
    id: "Game hangout sosial di Roblox yang saya rancang, script, dan kelola sendiri. Pemain sungguhan menguji kodenya setiap hari, jadi sebagian besar pekerjaan saya adalah memastikan sistem tetap benar saat ramai: sinkronisasi state antar pemain, transaksi yang aman, dan mencari sumber lag.",
  },
};

export const SISTEM_GAME = [
  {
    judul: "Music_Engine",
    isi: {
      en: "Server-side queue with DJ mode, vote-skip, music zones, and club effects (EQ, compressor, reverb), kept in sync for every player, including late joiners.",
      id: "Antrean di server dengan mode DJ, vote-skip, zona musik, dan efek klub (EQ, kompresor, reverb), tetap sinkron untuk semua pemain, termasuk yang baru masuk.",
    },
  },
  {
    judul: "Donation_Integration",
    isi: {
      en: "Live donation display connected to Saweria and Sociabuzz, with tier badges and in-game effects for supporters.",
      id: "Tampilan donasi langsung yang terhubung ke Saweria dan Sociabuzz, dengan lencana tier dan efek di dalam game untuk pendukung.",
    },
  },
  {
    judul: "VIP_Gamepass",
    isi: {
      en: "Purchase and gift flows hardened for busy servers: DataStore write queues, retry logic, and purchase deduplication.",
      id: "Alur pembelian dan hadiah yang diperkuat untuk server ramai: antrean tulis DataStore, logika retry, dan pencegahan pembelian ganda.",
    },
  },
  {
    judul: "Dance_System",
    isi: {
      en: "Around 435 dances and 46 emotes with synced playback and drag-to-reorder favorites; fixed race conditions and phase drift.",
      id: "Sekitar 435 tarian dan 46 emote dengan pemutaran sinkron dan favorit yang bisa diurutkan; memperbaiki race condition dan pergeseran fase.",
    },
  },
  {
    judul: "Perf_Debugging",
    isi: {
      en: "Traced 10,000+ ms server ping to a ticker updating at 120 Hz and fixed it by throttling to 30 Hz.",
      id: "Melacak ping server 10.000+ ms ke ticker yang diperbarui 120 kali per detik, lalu memperbaikinya dengan membatasi ke 30 Hz.",
    },
  },
];

export const SEDANG_DIBANGUN = {
  judul: "Roblox Donation Bridge",
  isi: {
    en: "A Node.js + TypeScript service that receives Saweria/Sociabuzz webhooks, verifies and stores them in PostgreSQL, and pushes them into Roblox games through Open Cloud, with tests, CI/CD, and Docker.",
    id: "Service Node.js + TypeScript yang menerima webhook Saweria/Sociabuzz, memverifikasi dan menyimpannya di PostgreSQL, lalu meneruskannya ke game Roblox lewat Open Cloud, lengkap dengan test, CI/CD, dan Docker.",
  },
  tags: ["Node.js", "TypeScript", "PostgreSQL", "Roblox Open Cloud"],
  repo: "",
};
