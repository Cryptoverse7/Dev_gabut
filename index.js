const { Client, GatewayIntentBits } = require('discord.js');
const { GoogleGenAI } = require('@google/genai');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY
});

// Model utama dan cadangan
const MODELS = [
  process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite',
  'gemini-3.8-flash'
];

const history = new Map();

client.once('ready', () => {
  console.log(`Dev_gabut AI online: ${client.user.tag}`);
  console.log('Model utama:', MODELS[0]);
  console.log('Model cadangan:', MODELS[1]);
});

client.on('messageCreate', async (message) => {
  if (message.author.bot) return;
  if (!message.content.trim()) return;

  try {
    await message.channel.sendTyping();

    console.log('Pesan masuk:', message.content);

    const userId = message.author.id;
    const previous = history.get(userId) || [];

    const prompt = [
      ...previous,
      {
        role: 'user',
        parts: [{ text: message.content }]
      }
    ];

    let response;
    let usedModel;

    // Coba model utama, lalu model cadangan jika gagal
    for (const model of MODELS) {
      try {
        console.log('Mencoba model:', model);

        response = await ai.models.generateContent({
          model,
          contents: prompt,
          config: {
            systemInstruction:
              'Namamu Dev_gabut. Kamu adalah teman ngobrol yang ramah, lucu, santai, dan perhatian. Jawab dalam bahasa Indonesia sehari-hari. Pahami pesan bebas, jawab pertanyaan dengan jelas, dan jangan terlalu panjang kecuali diminta.'
          }
        });

        usedModel = model;
        console.log('Berhasil menggunakan model:', model);
        break;

      } catch (modelError) {
        console.error(`Model ${model} gagal:`);
        console.error('Status:', modelError.status);
        console.error('Pesan:', modelError.message);

        // Kalau model pertama gagal, lanjut model berikutnya
      }
    }

    if (!response) {
      throw new Error('Semua model Gemini gagal merespons.');
    }

    const answer = response.text || 'Maaf, aku belum bisa menjawab 😅';

    // Simpan riwayat percakapan
    history.set(userId, [
      ...prompt,
      {
        role: 'model',
        parts: [{ text: answer }]
      }
    ].slice(-12));

    await message.reply(answer.slice(0, 1900));

  } catch (error) {
    console.error('====== GEMINI ERROR ======');
    console.error('Nama:', error.name);
    console.error('Status:', error.status);
    console.error('Kode:', error.code);
    console.error('Pesan:', error.message);
    console.error('Detail:', error.details);
    console.error('=========================');

    await message.reply(
      'Gemini sedang bermasalah. Coba lagi sebentar ya 😅'
    ).catch(() => {});
  }
});

client.login(process.env.DISCORD_TOKEN);
