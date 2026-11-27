const { Client, GatewayIntentBits } = require('discord.js');
const { GoogleGenAI } = require('@google/genai');

// Discord Bot
const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

// Gemini AI
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY
});

// Model bisa diubah lewat Railway Variables
const MODEL = process.env.GEMINI_MODEL || 'gemini-3.8-flash';

// Riwayat chat setiap user
const history = new Map();

client.once('ready', () => {
  console.log(`Bot online: ${client.user.tag}`);
  console.log(`Model Gemini: ${MODEL}`);
});

client.on('messageCreate', async (message) => {
  if (message.author.bot) return;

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

    const response = await ai.models.generateContent({
      model: MODEL,
      contents: prompt,
      config: {
        systemInstruction:
          'Namamu Dev_gabut. Kamu adalah teman ngobrol yang ramah, lucu, santai, dan perhatian. Jawab dalam bahasa Indonesia sehari-hari. Pahami pesan bebas, jawab pertanyaan dengan jelas, dan jangan terlalu panjang kecuali diminta.'
      }
    });

    const answer = response.text || 'Maaf, aku belum bisa menjawab 😅';

    console.log('Gemini berhasil merespons.');

    // Simpan riwayat chat
    history.set(userId, [
      ...prompt,
      {
        role: 'model',
        parts: [{ text: answer }]
      }
    ].slice(-12));

    // Balasan Discord dibatasi
    await message.reply(answer.slice(0, 1900));

  } catch (error) {
    console.error('========== GEMINI ERROR ==========');
    console.error('Nama error:', error.name);
    console.error('Pesan error:', error.message);
    console.error('Status:', error.status);
    console.error('Kode:', error.code);
    console.error('Detail:', error.details);
    console.error('================================');

    await message.reply(
      'Gemini sedang error. Admin sedang mengecek masalahnya 😅'
    ).catch(() => {});
  }
});

client.login(process.env.DISCORD_TOKEN);
