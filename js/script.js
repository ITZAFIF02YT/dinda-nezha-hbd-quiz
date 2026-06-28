// ========== ICON HELPER ==========
const icons = {
  star: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512" fill="currentColor"><path d="M309.5-18.9c-4.1-8-12.4-13.1-21.4-13.1s-17.3 5.1-21.4 13.1L193.1 125.3 33.2 150.7c-8.9 1.4-16.3 7.7-19.1 16.3s-.5 18 5.8 24.4l114.4 114.5-25.2 159.9c-1.4 8.9 2.3 17.9 9.6 23.2s16.9 6.1 25 2L288.1 417.6 432.4 491c8 4.1 17.7 3.3 25-2s11-14.2 9.6-23.2L441.7 305.9 556.1 191.4c6.4-6.4 8.6-15.8 5.8-24.4s-10.1-14.9-19.1-16.3L383 125.3 309.5-18.9z"/></svg>',
  play: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" fill="currentColor"><path d="M91.2 36.9c-12.4-6.8-27.4-6.5-39.6 .7S32 57.9 32 72l0 368c0 14.1 7.5 27.2 19.6 34.4s27.2 7.5 39.6 .7l336-184c12.8-7 20.8-20.5 20.8-35.1s-8-28.1-20.8-35.1l-336-184z"/></svg>',
  heart: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill="currentColor"><path d="M241 87.1l15 20.7 15-20.7C296 52.5 336.2 32 378.9 32 452.4 32 512 91.6 512 165.1l0 2.6c0 112.2-139.9 242.5-212.9 298.2-12.4 9.4-27.6 14.1-43.1 14.1s-30.8-4.6-43.1-14.1C139.9 410.2 0 279.9 0 167.7l0-2.6C0 91.6 59.6 32 133.1 32 175.8 32 216 52.5 241 87.1z"/></svg>',
  trophy: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill="currentColor"><path d="M144.3 0l224 0c26.5 0 48.1 21.8 47.1 48.2-.2 5.3-.4 10.6-.7 15.8l49.6 0c26.1 0 49.1 21.6 47.1 49.8-7.5 103.7-60.5 160.7-118 190.5-15.8 8.2-31.9 14.3-47.2 18.8-20.2 28.6-41.2 43.7-57.9 51.8l0 73.1 64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l64 0 0-73.1c-16-7.7-35.9-22-55.3-48.3-18.4-4.8-38.4-12.1-57.9-23.1-54.1-30.3-102.9-87.4-109.9-189.9-1.9-28.1 21-49.7 47.1-49.7l49.6 0c-.3-5.2-.5-10.4-.7-15.8-1-26.5 20.6-48.2 47.1-48.2zM101.5 112l-52.4 0c6.2 84.7 45.1 127.1 85.2 149.6-14.4-37.3-26.3-86-32.8-149.6zM380 256.8c40.5-23.8 77.1-66.1 83.3-144.8L411 112c-6.2 60.9-17.4 108.2-31 144.8z"/></svg>',
  gift: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill="currentColor"><path d="M321.5 68.8C329.1 55.9 342.9 48 357.8 48l2.2 0c22.1 0 40 17.9 40 40s-17.9 40-40 40l-73.3 0 34.8-59.2zm-131 0l34.8 59.2-73.3 0c-22.1 0-40-17.9-40-40s17.9-40 40-40l2.2 0c14.9 0 28.8 7.9 36.3 20.8zm89.6-24.3l-24.1 41-24.1-41C215.7 16.9 186.1 0 154.2 0L152 0c-48.6 0-88 39.4-88 88 0 14.4 3.5 28 9.6 40L32 128c-17.7 0-32 14.3-32 32l0 32c0 17.7 14.3 32 32 32l448 0c17.7 0 32-14.3 32-32l0-32c0-17.7-14.3-32-32-32l-41.6 0c6.1-12 9.6-25.6 9.6-40 0-48.6-39.4-88-88-88l-2.2 0c-31.9 0-61.5 16.9-77.7 44.4zM480 272l-200 0 0 208 136 0c35.3 0 64-28.7 64-64l0-144zm-248 0l-200 0 0 144c0 35.3 28.7 64 64 64l136 0 0-208z"/></svg>',
  cake: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512" fill="currentColor"><path d="M400 148l0-44c0-6.3-2.7-12.3-7.4-16.5s-11-6.1-17.3-5.3L288 96l-87.3-13.8c-6.3-.8-12.6 1.1-17.3 5.3S176 97.7 176 104l0 44L0 192l0 272c0 26.5 21.5 48 48 48l480 0c26.5 0 48-21.5 48-48l0-272-176-44zM288 320c-26.5 0-52-6.3-74.7-17.9l-24.1 24.1c-9.4 9.4-24.6 9.4-33.9 0s-9.4-24.6 0-33.9l32-32c9.4-9.4 24.6-9.4 33.9 0 14.9 14.9 35.1 23.7 56.8 23.7s41.9-8.8 56.8-23.7c9.4-9.4 24.6-9.4 33.9 0l32 32c9.4 9.4 9.4 24.6 0 33.9s-24.6 9.4-33.9 0l-24.1-24.1C340 313.7 314.5 320 288 320z"/></svg>',
  crown: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512" fill="currentColor"><path d="M313 87.2c9.2-7.3 15-18.6 15-31.2 0-22.1-17.9-40-40-40s-40 17.9-40 40c0 12.6 5.9 23.9 15 31.2L194.6 194.8c-10 15.7-31.3 19.6-46.2 8.4L88.9 158.7c4.5-6.4 7.1-14.3 7.1-22.7 0-22.1-17.9-40-40-40s-40 17.9-40 40c0 21.8 17.5 39.6 39.2 40L87.8 393.5c4.7 31.3 31.6 54.5 63.3 54.5l273.8 0c31.7 0 58.6-23.2 63.3-54.5L520.8 176c21.7-.4 39.2-18.2 39.2-40 0-22.1-17.9-40-40-40s-40 17.9-40 40c0 8.4 2.6 16.3 7.1 22.7l-59.4 44.6c-14.9 11.2-36.2 7.3-46.2-8.4L313 87.2z"/></svg>',
  check: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" fill="currentColor"><path d="M434.8 70.1c14.3 10.4 17.5 30.4 7.1 44.7l-256 352c-5.5 7.6-14 12.3-23.4 13.1s-18.5-2.7-25.1-9.3l-128-128c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l101.5 101.5 234-321.7c10.4-14.3 30.4-17.5 44.7-7.1z"/></svg>',
  'arrow-left': '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill="currentColor"><path d="M9.4 233.4c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L109.3 288 480 288c17.7 0 32-14.3 32-32s-14.3-32-32-32l-370.7 0 105.4-105.4c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-160 160z"/></svg>',
  'arrow-right': '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill="currentColor"><path d="M502.6 278.6c12.5-12.5 12.5-32.8 0-45.3l-160-160c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L402.7 224 32 224c-17.7 0-32 14.3-32 32s14.3 32 32 32l370.7 0-105.4 105.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l160-160z"/></svg>',
  'circle-check': '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill="currentColor"><path d="M256 512a256 256 0 1 1 0-512 256 256 0 1 1 0 512zM374 145.7c-10.7-7.8-25.7-5.4-33.5 5.3L221.1 315.2 169 263.1c-9.4-9.4-24.6-9.4-33.9 0s-9.4 24.6 0 33.9l72 72c5 5 11.8 7.5 18.8 7s13.4-4.1 17.5-9.8L379.3 179.2c7.8-10.7 5.4-25.7-5.3-33.5z"/></svg>',
  list: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill="currentColor"><path d="M40 48C26.7 48 16 58.7 16 72l0 48c0 13.3 10.7 24 24 24l48 0c13.3 0 24-10.7 24-24l0-48c0-13.3-10.7-24-24-24L40 48zM192 64c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L192 64zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-288 0zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-288 0zM16 232l0 48c0 13.3 10.7 24 24 24l48 0c13.3 0 24-10.7 24-24l0-48c0-13.3-10.7-24-24-24l-48 0c-13.3 0-24 10.7-24 24zM40 368c-13.3 0-24 10.7-24 24l0 48c0 13.3 10.7 24 24 24l48 0c13.3 0 24-10.7 24-24l0-48c0-13.3-10.7-24-24-24l-48 0z"/></svg>',
  percent: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" fill="currentColor"><path d="M192 128a96 96 0 1 0 -192 0 96 96 0 1 0 192 0zM448 384a96 96 0 1 0 -192 0 96 96 0 1 0 192 0zM438.6 86.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-384 384c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l384-384z"/></svg>',
  pen: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill="currentColor"><path d="M352.9 21.2L308 66.1 445.9 204 490.8 159.1C504.4 145.6 512 127.2 512 108s-7.6-37.6-21.2-51.1L455.1 21.2C441.6 7.6 423.2 0 404 0s-37.6 7.6-51.1 21.2zM274.1 100L58.9 315.1c-10.7 10.7-18.5 24.1-22.6 38.7L.9 481.6c-2.3 8.3 0 17.3 6.2 23.4s15.1 8.5 23.4 6.2l127.8-35.5c14.6-4.1 27.9-11.8 38.7-22.6L412 237.9 274.1 100z"/></svg>',
  'rotate-right': '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill="currentColor"><path d="M488 192l-144 0c-9.7 0-18.5-5.8-22.2-14.8s-1.7-19.3 5.2-26.2l46.7-46.7c-75.3-58.6-184.3-53.3-253.5 15.9-75 75-75 196.5 0 271.5s196.5 75 271.5 0c8.2-8.2 15.5-16.9 21.9-26.1 10.1-14.5 30.1-18 44.6-7.9s18 30.1 7.9 44.6c-8.5 12.2-18.2 23.8-29.1 34.7-100 100-262.1 100-362 0S-25 175 75 75c94.3-94.3 243.7-99.6 344.3-16.2L471 7c6.9-6.9 17.2-8.9 26.2-5.2S512 14.3 512 24l0 144c0 13.3-10.7 24-24 24z"/></svg>'
};

function icon(name, className = 'icon') {
  return `<span class="${className}">${icons[name] || ''}</span>`;
}

// ========== QUIZ DATA ==========
const quizData = [
  // ===== PILIHAN GANDA (1-14) =====
  {
    id: 1,
    type: 'mcq',
    question: 'Apa nama channel YouTube yang kita rayakan ulang tahunnya hari ini?',
    options: ['Dinda Nezha Official', 'Dinda Nezha GT', 'Nezha Gacha TV', 'Dinda Gaming'],
    answer: 1,
    points: 10,
    explanation: 'Yup! Channelnya bernama Dinda Nezha GT, singkatan dari GachaTuber! 🎉'
  },
  {
    id: 2,
    type: 'mcq',
    question: 'Dinda Nezha GT dikenal sebagai konten kreator di bidang apa?',
    options: ['Minecraft gaming', 'Gacha Life / Gacha Club', 'Mobile Legends', 'Roblox'],
    answer: 1,
    points: 10,
    explanation: 'Benar sekali! Dinda Nezha GT adalah Gachatuber yang membuat konten Gacha Life/Club! ✨'
  },
  {
    id: 3,
    type: 'mcq',
    question: 'Apa kepanjangan dari "GT" dalam nama channel Dinda Nezha GT?',
    options: ['Gaming Team', 'GachaTuber', 'Game Time', 'Gacha Tube'],
    answer: 1,
    points: 10,
    explanation: 'Tepat! GT adalah singkatan dari GachaTuber! 🎮'
  },
  {
    id: 4,
    type: 'mcq',
    question: 'Bahasa apa yang sering digunakan Dinda Nezha GT dalam konten-kontennya?',
    options: ['Hanya Bahasa Inggris', 'Hanya Bahasa Indonesia', 'Bahasa Indonesia dan Inggris', 'Bahasa Jepang'],
    answer: 2,
    points: 10,
    explanation: 'Betul! Dinda Nezha GT membuat konten dalam Bahasa Indonesia dan Inggris! 🌍'
  },
  {
    id: 5,
    type: 'mcq',
    question: 'Aplikasi apa yang paling sering digunakan untuk membuat konten Gacha?',
    options: ['Gacha Life 2 / Gacha Club', 'Minecraft', 'Among Us', 'Genshin Impact'],
    answer: 0,
    points: 10,
    explanation: 'Yup! Gacha Life 2 dan Gacha Club adalah aplikasi utama untuk membuat konten Gacha! 🎨'
  },
  {
    id: 6,
    type: 'mcq',
    question: 'Apa ciri khas konten Gacha yang paling menonjol?',
    options: ['Gameplay real-time', 'Karakter anime-style dengan cerita', 'Live streaming gaming', 'Tutorial coding'],
    answer: 1,
    points: 10,
    explanation: 'Benar! Konten Gacha dikenal dengan karakter anime-style dan cerita yang menarik! 🌟'
  },
  {
    id: 7,
    type: 'mcq',
    question: 'Siapa nama fans setia channel Dinda Nezha GT?',
    options: ['Nezha Army', 'Gacha Lovers', 'Dinda Squad', 'Semua jawaban benar'],
    answer: 3,
    points: 10,
    explanation: 'Semua benar! Fans Dinda Nezha GT punya banyak sebutan yang keren! 💖'
  },
  {
    id: 8,
    type: 'mcq',
    question: 'Jenis konten apa yang sering dibuat oleh Gachatuber seperti Dinda Nezha GT?',
    options: ['Mini movie / cerita', 'Reaction video', 'Tutorial makeup', 'Vlog harian'],
    answer: 0,
    points: 10,
    explanation: 'Tepat! Gachatuber sering membuat mini movie atau cerita dengan karakter Gacha! 🎬'
  },
  {
    id: 9,
    type: 'mcq',
    question: 'Apa yang membuat konten Gacha menarik bagi penonton?',
    options: ['Grafik 3D yang realistis', 'Cerita kreatif dan karakter lucu', 'Gameplay yang kompetitif', 'Sound effect yang keras'],
    answer: 1,
    points: 10,
    explanation: 'Betul! Cerita kreatif dan karakter lucu adalah daya tarik utama konten Gacha! 🎭'
  },
  {
    id: 10,
    type: 'mcq',
    question: 'Dalam konteks ulang tahun, apa yang biasanya dilakukan fans untuk merayakan?',
    options: ['Uninstall channel', 'Membuat fan art dan ucapan', 'Report video', 'Tidak melakukan apa-apa'],
    answer: 1,
    points: 10,
    explanation: 'Yup! Fans biasanya membuat fan art, ucapan, dan perayaan spesial! 🎂'
  },
  {
    id: 11,
    type: 'mcq',
    question: 'Apa pesan yang paling tepat untuk Dinda Nezha GT di hari ulang tahun?',
    options: ['Berhenti bikin video', 'Semoga makin sukses dan kreatif', 'Ganti channel saja', 'Tidak ada pesan'],
    answer: 1,
    points: 10,
    explanation: 'Tentu! Semoga Dinda Nezha GT makin sukses dan terus berkarya! 🎉'
  },
  {
    id: 12,
    type: 'mcq',
    question: 'Apa yang biasanya ada di video spesial ulang tahun?',
    options: ['Giveaway dan ucapan terima kasih', 'Video gelap tanpa suara', 'Tutorial instalasi', 'Review produk'],
    answer: 0,
    points: 10,
    explanation: 'Benar! Video spesial ultah biasanya ada giveaway dan ucapan terima kasih untuk fans! 🎁'
  },
  {
    id: 13,
    type: 'mcq',
    question: 'Mengapa kolaborasi dengan kreator lain penting untuk channel Gacha?',
    options: ['Tidak penting sama sekali', 'Menambah teman dan viewers', 'Hanya untuk pamer', 'Mengurangi kualitas video'],
    answer: 1,
    points: 10,
    explanation: 'Tepat! Kolaborasi membantu menambah teman, pengalaman, dan viewers! 🤝'
  },
  {
    id: 14,
    type: 'mcq',
    question: 'Apa harapan terbesar untuk channel Dinda Nezha GT di masa depan?',
    options: ['Channel dihapus', 'Makin berkembang dan dicintai fans', 'Berhenti upload', 'Ganti nama channel'],
    answer: 1,
    points: 10,
    explanation: 'Pastinya! Semoga channel makin berkembang dan selalu dicintai fans! 🌈'
  },

  // ===== ESSAY / ISIAN (15-21) =====
  {
    id: 15,
    type: 'essay',
    question: 'Tulis satu kata yang menggambarkan perasaanmu saat menonton video Dinda Nezha GT!',
    keywords: ['senang', 'happy', 'bahagia', 'terhibur', 'senang sekali', 'gembira', 'joy', 'fun', 'seru', 'excited'],
    acceptableAnswers: ['senang', 'happy', 'bahagia', 'terhibur', 'gembira', 'seru'],
    points: 15,
    explanation: 'Terima kasih sudah berbagi perasaanmu! Semoga selalu terhibur dengan konten Dinda Nezha GT! 💕'
  },
  {
    id: 16,
    type: 'essay',
    question: 'Sebutkan satu karakter Gacha favoritmu atau karakter yang paling kamu ingat dari konten Dinda Nezha GT!',
    keywords: ['dinda', 'nezha', 'karakter', 'gacha', 'anime', 'oc', 'character'],
    acceptableAnswers: ['dinda', 'nezha', 'karakter', 'gacha'],
    points: 15,
    explanation: 'Wah, pilihan yang bagus! Setiap karakter punya keunikan tersendiri! 🎨'
  },
  {
    id: 17,
    type: 'essay',
    question: 'Tulis ucapan ulang tahun singkat untuk Dinda Nezha GT dalam 1 kalimat!',
    keywords: ['selamat', 'ulang tahun', 'happy birthday', 'hbd', 'ultah', 'semoga', 'sukses', 'panjang umur', 'sehat'],
    acceptableAnswers: ['selamat ulang tahun', 'happy birthday', 'hbd', 'semoga sukses'],
    points: 15,
    explanation: 'Ucapan yang manis! Dinda pasti senang membacanya! 🎂'
  },
  {
    id: 18,
    type: 'essay',
    question: 'Menurutmu, apa yang paling kamu suka dari gaya konten Dinda Nezha GT? (Cerita, karakter, editing, dll)',
    keywords: ['cerita', 'story', 'karakter', 'character', 'editing', 'edit', 'visual', 'lucu', 'cute', 'kreatif', 'creative'],
    acceptableAnswers: ['cerita', 'karakter', 'editing', 'kreatif'],
    points: 15,
    explanation: 'Jawaban yang menarik! Setiap aspek memang punya daya tarik sendiri! ✨'
  },
  {
    id: 19,
    type: 'essay',
    question: 'Kalau kamu bisa kolaborasi dengan Dinda Nezha GT, konten apa yang ingin kamu buat?',
    keywords: ['mini movie', 'cerita', 'story', 'gacha', 'kolaborasi', 'collab', 'video', 'konten'],
    acceptableAnswers: ['mini movie', 'cerita', 'gacha', 'video'],
    points: 15,
    explanation: 'Ide yang keren! Siapa tahu suatu hari bisa terwujud! 🌟'
  },
  {
    id: 20,
    type: 'essay',
    question: 'Sebutkan satu hal yang ingin kamu pelajari dari Dinda Nezha GT sebagai konten kreator!',
    keywords: ['kreativitas', 'creativity', 'editing', 'storytelling', 'cerita', 'kreatif', 'inspirasi', 'inspiration', 'motivasi'],
    acceptableAnswers: ['kreativitas', 'editing', 'storytelling', 'inspirasi'],
    points: 15,
    explanation: 'Pilihan yang bagus! Belajar dari kreator favorit memang menyenangkan! 📚'
  },
  {
    id: 21,
    type: 'essay',
    question: 'Tulis harapan atau doa terbaikmu untuk Dinda Nezha GT di tahun yang baru ini!',
    keywords: ['sukses', 'sehat', 'bahagia', 'sukses selalu', 'panjang umur', 'semangat', 'terus berkarya', 'makin terkenal', 'sehat selalu'],
    acceptableAnswers: ['sukses', 'sehat', 'bahagia', 'semangat'],
    points: 15,
    explanation: 'Harapan yang tulus! Semoga semua doa baik terkabul! 🙏'
  }
];

// ========== GAME STATE ==========
let currentQuestion = 0;
let userAnswers = new Array(quizData.length).fill(null);
let userScores = new Array(quizData.length).fill(0);
let quizStarted = false;
let quizFinished = false;

// ========== DOM ELEMENTS ==========
const introScreen = document.getElementById('intro-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');
const btnStart = document.getElementById('btn-start');
const btnPrev = document.getElementById('btn-prev');
const btnNext = document.getElementById('btn-next');
const btnSubmit = document.getElementById('btn-submit');
const btnRestart = document.getElementById('btn-restart');
const progressText = document.getElementById('progress-text');
const progressBar = document.getElementById('progress-bar');
const scoreDisplay = document.getElementById('score-display');
const questionBadge = document.getElementById('question-badge');
const questionPoints = document.getElementById('question-points');
const questionText = document.getElementById('question-text');
const mcqOptions = document.getElementById('mcq-options');
const essayInput = document.getElementById('essay-input');
const essayAnswer = document.getElementById('essay-answer');
const feedbackArea = document.getElementById('feedback-area');
const feedbackContent = document.getElementById('feedback-content');
const finalScore = document.getElementById('final-score');
const maxScore = document.getElementById('max-score');
const finalPercent = document.getElementById('final-percent');
const correctCount = document.getElementById('correct-count');
const resultMessage = document.getElementById('result-message');

// ========== EVENT LISTENERS ==========
btnStart.addEventListener('click', startQuiz);
btnPrev.addEventListener('click', prevQuestion);
btnNext.addEventListener('click', nextQuestion);
btnSubmit.addEventListener('click', submitQuiz);
btnRestart.addEventListener('click', restartQuiz);

// ========== GAME FUNCTIONS ==========
function startQuiz() {
  introScreen.classList.remove('active');
  quizScreen.classList.add('active');
  quizStarted = true;
  currentQuestion = 0;
  displayQuestion();
}

function displayQuestion() {
  const q = quizData[currentQuestion];
  
  // Update progress
  progressText.textContent = `Soal ${currentQuestion + 1} / ${quizData.length}`;
  progressBar.style.width = `${((currentQuestion + 1) / quizData.length) * 100}%`;
  
  // Update score display
  const totalScore = userScores.reduce((a, b) => a + b, 0);
  scoreDisplay.innerHTML = `${icon('star')} Skor: ${totalScore}`;
  
  // Update question header
  questionBadge.textContent = q.type === 'mcq' ? 'Pilihan Ganda' : 'Essay / Isian';
  questionPoints.textContent = `${q.points} poin`;
  questionText.textContent = q.question;
  
  // Show/hide input areas
  if (q.type === 'mcq') {
    mcqOptions.classList.remove('d-none');
    essayInput.classList.add('d-none');
    displayMCQOptions(q);
  } else {
    mcqOptions.classList.add('d-none');
    essayInput.classList.remove('d-none');
    essayAnswer.value = userAnswers[currentQuestion] || '';
  }
  
  // Hide feedback initially
  feedbackArea.classList.add('d-none');
  
  // Update navigation buttons
  updateNavButtons();
}

function displayMCQOptions(q) {
  mcqOptions.innerHTML = '';
  q.options.forEach((option, index) => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    btn.textContent = option;
    btn.onclick = () => selectOption(index);
    
    // Restore previous selection
    if (userAnswers[currentQuestion] === index) {
      btn.classList.add('selected');
    }
    
    mcqOptions.appendChild(btn);
  });
}

function selectOption(index) {
  const q = quizData[currentQuestion];
  
  // Clear previous selection
  const buttons = mcqOptions.querySelectorAll('.option-btn');
  buttons.forEach(btn => btn.classList.remove('selected'));
  
  // Select new option
  buttons[index].classList.add('selected');
  userAnswers[currentQuestion] = index;
  
  // Calculate score
  if (index === q.answer) {
    userScores[currentQuestion] = q.points;
  } else {
    userScores[currentQuestion] = 0;
  }
  
  // Show feedback
  showFeedback(index === q.answer, q.explanation);
}

function showFeedback(isCorrect, explanation) {
  feedbackArea.classList.remove('d-none');
  
  if (isCorrect) {
    feedbackContent.className = 'feedback-content feedback-correct';
    feedbackContent.innerHTML = `<strong>${icon('check')} Benar!</strong> ${explanation}`;
  } else {
    feedbackContent.className = 'feedback-content feedback-wrong';
    feedbackContent.innerHTML = `<strong>Kurang tepat.</strong> ${explanation}`;
  }
}

function showEssayFeedback() {
  const q = quizData[currentQuestion];
  const answer = essayAnswer.value.trim().toLowerCase();
  
  if (!answer) {
    userScores[currentQuestion] = 0;
    feedbackArea.classList.remove('d-none');
    feedbackContent.className = 'feedback-content feedback-wrong';
    feedbackContent.innerHTML = `<strong>Belum dijawab.</strong> ${q.explanation}`;
    return;
  }
  
  // Check for keyword matches
  let matchCount = 0;
  q.keywords.forEach(keyword => {
    if (answer.includes(keyword.toLowerCase())) {
      matchCount++;
    }
  });
  
  // Calculate partial score
  const maxMatches = Math.min(q.keywords.length, 3);
  const scoreRatio = Math.min(matchCount / maxMatches, 1);
  userScores[currentQuestion] = Math.round(q.points * scoreRatio);
  
  // Show feedback
  feedbackArea.classList.remove('d-none');
  if (scoreRatio >= 0.7) {
    feedbackContent.className = 'feedback-content feedback-correct';
    feedbackContent.innerHTML = `<strong>${icon('check')} Jawaban bagus!</strong> ${q.explanation}`;
  } else if (scoreRatio >= 0.3) {
    feedbackContent.className = 'feedback-content feedback-partial';
    feedbackContent.innerHTML = `<strong>Jawaban cukup baik!</strong> ${q.explanation}`;
  } else {
    feedbackContent.className = 'feedback-content feedback-wrong';
    feedbackContent.innerHTML = `<strong>Jawaban kurang lengkap.</strong> ${q.explanation}`;
  }
}

function nextQuestion() {
  // Save essay answer if current question is essay
  if (quizData[currentQuestion].type === 'essay') {
    userAnswers[currentQuestion] = essayAnswer.value.trim();
    showEssayFeedback();
    
    // Wait a bit before moving to next question
    setTimeout(() => {
      if (currentQuestion < quizData.length - 1) {
        currentQuestion++;
        displayQuestion();
      }
    }, 2000);
  } else {
    if (currentQuestion < quizData.length - 1) {
      currentQuestion++;
      displayQuestion();
    }
  }
}

function prevQuestion() {
  if (currentQuestion > 0) {
    currentQuestion--;
    displayQuestion();
  }
}

function updateNavButtons() {
  // Previous button
  btnPrev.disabled = currentQuestion === 0;
  
  // Next/Submit button
  if (currentQuestion === quizData.length - 1) {
    btnNext.classList.add('d-none');
    btnSubmit.classList.remove('d-none');
  } else {
    btnNext.classList.remove('d-none');
    btnSubmit.classList.add('d-none');
  }
}

function submitQuiz() {
  // Save last essay answer if needed
  if (quizData[currentQuestion].type === 'essay') {
    userAnswers[currentQuestion] = essayAnswer.value.trim();
    showEssayFeedback();
    
    setTimeout(() => {
      finishQuiz();
    }, 2000);
  } else {
    finishQuiz();
  }
}

function finishQuiz() {
  quizScreen.classList.remove('active');
  resultScreen.classList.add('active');
  quizFinished = true;
  
  // Calculate results
  const totalScore = userScores.reduce((a, b) => a + b, 0);
  const totalPoints = quizData.reduce((sum, q) => sum + q.points, 0);
  const percentage = Math.round((totalScore / totalPoints) * 100);
  
  // Count correct answers (score > 0)
  const correct = userScores.filter(s => s > 0).length;
  
  // Display results
  finalScore.textContent = totalScore;
  maxScore.textContent = totalPoints;
  finalPercent.textContent = `${percentage}%`;
  correctCount.textContent = `${correct} benar`;
  
  // Show result message based on score
  let message = '';
  if (percentage >= 80) {
    message = `<strong>${icon('crown')} LUAR BIASA!</strong><br>Kamu benar-benar fans sejati Dinda Nezha GT! Pengetahuanmu tentang channel ini sangat mengesankan. Terus dukung dan berikan yang terbaik! 🎉✨`;
  } else if (percentage >= 60) {
    message = `<strong>${icon('star')} HEBAT!</strong><br>Kamu punya pengetahuan yang bagus tentang Dinda Nezha GT! Terus tonton video-videonya dan jadilah fans yang setia! 💖`;
  } else if (percentage >= 40) {
    message = `<strong>${icon('heart')} BAGUS!</strong><br>Kamu sudah mengenal Dinda Nezha GT dengan cukup baik! Yuk tonton lebih banyak video untuk mengenal lebih dalam! 🌟`;
  } else {
    message = `<strong>${icon('gift')} TERIMA KASIH!</strong><br>Terima kasih sudah ikut quiz ini! Yuk kenali lebih jauh channel Dinda Nezha GT dengan menonton video-videonya! 💝`;
  }
  
  resultMessage.innerHTML = message;
  
  // Launch confetti
  launchConfetti();
}

function restartQuiz() {
  // Reset state
  currentQuestion = 0;
  userAnswers = new Array(quizData.length).fill(null);
  userScores = new Array(quizData.length).fill(0);
  quizStarted = false;
  quizFinished = false;
  
  // Switch screens
  resultScreen.classList.remove('active');
  introScreen.classList.add('active');
}

// ========== CONFETTI EFFECT ==========
function launchConfetti() {
  const canvas = document.getElementById('confetti-canvas');
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  
  const confetti = [];
  const colors = ['#667eea', '#764ba2', '#f093fb', '#ff6b9d', '#ffd700', '#4caf50'];
  
  for (let i = 0; i < 150; i++) {
    confetti.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height - canvas.height,
      w: Math.random() * 12 + 6,
      h: Math.random() * 6 + 3,
      color: colors[Math.floor(Math.random() * colors.length)],
      speed: Math.random() * 3 + 2,
      angle: Math.random() * Math.PI * 2,
      spin: Math.random() * 0.2 - 0.1
    });
  }
  
  let frames = 0;
  const maxFrames = 300;
  
  function animate() {
    if (frames >= maxFrames) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      return;
    }
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    confetti.forEach(c => {
      ctx.save();
      ctx.translate(c.x, c.y);
      ctx.rotate(c.angle);
      ctx.fillStyle = c.color;
      ctx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h);
      ctx.restore();
      
      c.y += c.speed;
      c.angle += c.spin;
      c.x += Math.sin(c.angle) * 0.5;
      
      if (c.y > canvas.height) {
        c.y = -c.h;
        c.x = Math.random() * canvas.width;
      }
    });
    
    frames++;
    requestAnimationFrame(animate);
  }
  
  animate();
}

// Handle window resize for confetti
window.addEventListener('resize', () => {
  const canvas = document.getElementById('confetti-canvas');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});
