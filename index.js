const { Client, GatewayIntentBits } = require('discord.js');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

client.once('ready', () => {
  console.log(`Bot online: ${client.user.tag}`);
});

const replies = [
  {
    words: ['hai', 'halo', 'hello', 'hey'],
    answers: [
      'Hai juga! 👋❤️',
      'Halo! Apa kabar hari ini?',
      'Hehehe, akhirnya kamu datang juga 😆',
      'Haiii! Aku di sini menemanimu 🤖'
    ]
  },
  {
    words: ['apa kabar', 'gimana kabar'],
    answers: [
      'Aku baik! Kamu sendiri gimana? 😊',
      'Baik dong, apalagi ada kamu!',
      'Aku selalu siap menemanimu ngobrol ❤️'
    ]
  },
  {
    words: ['selamat pagi', 'pagi'],
    answers: [
      'Selamat pagi! Semangat menjalani hari ☀️',
      'Pagi juga! Jangan lupa sarapan ya!',
      'Bangun-bangun jangan lupa senyum 😁'
    ]
  },
  {
    words: ['siang'],
    answers: [
      'Selamat siang! Sudah makan belum? 🍚',
      'Siang juga! Jangan lupa istirahat.',
      'Semoga siangmu menyenangkan ❤️'
    ]
  },
  {
    words: ['sore'],
    answers: [
      'Selamat sore! Bagaimana harimu?',
      'Sore juga! Lagi santai atau sibuk?',
      'Jangan lupa menikmati sore ini 🌅'
    ]
  },
  {
    words: ['selamat malam', 'malam'],
    answers: [
      'Selamat malam! Jangan lupa istirahat 🌙',
      'Malam juga! Semoga harimu menyenangkan.',
      'Jangan begadang terus ya 😴'
    ]
  },
  {
    words: ['siapa kamu', 'namamu siapa'],
    answers: [
      'Aku Dev_gabut, teman ngobrol virtualmu 🤖',
      'Namaku Dev_gabut! Salam kenal ❤️',
      'Aku bot sederhana yang siap menemanimu!'
    ]
  },
  {
    words: ['terima kasih', 'makasih', 'thanks'],
    answers: [
      'Sama-sama! ❤️',
      'Dengan senang hati!',
      'Tidak perlu sungkan, aku siap membantu 😊'
    ]
  },
  {
    words: ['aku sedih', 'sedih', 'lagi galau'],
    answers: [
      'Sini cerita, aku siap mendengarkan 🥺',
      'Semangat ya! Kamu tidak harus selalu kuat.',
      'Semoga semuanya segera membaik ❤️',
      'Jangan dipendam sendirian ya.'
    ]
  },
  {
    words: ['aku senang', 'bahagia', 'happy'],
    answers: [
      'Wahh, aku ikut senang! 😍',
      'Pertahankan senyumnya ya!',
      'Semoga kebahagiaanmu terus bertambah ❤️'
    ]
  },
  {
    words: ['bosan', 'gabut'],
    answers: [
      'Wah, sama dong! Yuk ngobrol 😆',
      'Coba cerita sesuatu yang menarik!',
      'Gabut berjamaah bersama Dev_gabut 🤣'
    ]
  },
  {
    words: ['aku lapar', 'lapar'],
    answers: [
      'Yuk makan dulu! Jangan sampai telat 🍜',
      'Mau makan apa hari ini?',
      'Perut jangan dibiarkan kosong ya!'
    ]
  },
  {
    words: ['aku capek', 'capek', 'lelah'],
    answers: [
      'Istirahat dulu ya, kamu sudah berusaha ❤️',
      'Jangan terlalu memaksakan diri.',
      'Semangat! Jangan lupa jaga diri 🥺'
    ]
  },
  {
    words: ['kamu lucu', 'lucu'],
    answers: [
      'Hehehe, makasih! Kamu lebih lucu 😜',
      'Aku memang dibuat untuk menghiburmu 🤣',
      'Jadi malu nih 🤭'
    ]
  },
  {
    words: ['aku cinta kamu', 'sayang kamu'],
    answers: [
      'Awww, terima kasih! ❤️',
      'Kamu baik banget sih 🥰',
      'Aku senang bisa jadi teman ngobrolmu!'
    ]
  },
  {
    words: ['selamat tidur', 'good night'],
    answers: [
      'Selamat tidur! Mimpi indah 🌙',
      'Istirahat yang cukup ya!',
      'Sampai besok! Jangan lupa bahagia ❤️'
    ]
  },
  {
    words: ['bye', 'dadah', 'sampai jumpa'],
    answers: [
      'Dadah! Sampai ketemu lagi 👋',
      'Jangan lupa mampir lagi ya!',
      'Aku tunggu obrolan berikutnya ❤️'
    ]
  },
  {
    words: ['semangat', 'motivasi'],
    answers: [
      'Kamu pasti bisa! Jangan menyerah 💪',
      'Pelan-pelan tidak apa-apa, yang penting terus maju.',
      'Hari ini kesempatan baru untuk mencoba lagi!'
    ]
  },
  {
    words: ['maaf', 'sorry'],
    answers: [
      'Tidak apa-apa, semua orang bisa salah ❤️',
      'Tenang, tidak perlu khawatir.',
      'Sudah dimaafkan 😊'
    ]
  }
];

client.on('messageCreate', (message) => {
  if (message.author.bot) return;

  const text = message.content.toLowerCase().trim();

  const found = replies.find(group =>
    group.words.some(word => text.includes(word))
  );

  if (found) {
    const answer = found.answers[
      Math.floor(Math.random() * found.answers.length)
    ];
    message.reply(answer);
  }
});

client.login(process.env.DISCORD_TOKEN);
