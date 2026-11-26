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

const history = new Map();

client.once('ready', () => {
  console.log(`Dev_gabut AI online: ${client.user.tag}`);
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
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction:
          'Namamu Dev_gabut. Kamu adalah teman ngobrol yang ramah, lucu, santai, dan perhatian. Jawab dalam bahasa Indonesia sehari-hari. Pahami pesan bebas, jawab pertanyaan dengan jelas, dan jangan terlalu panjang kecuali diminta.'
      }
    });

    const answer = response.text || 'Maaf, aku belum bisa menjawab 😅';

    console.log('Balasan Gemini berhasil.');

    history.set(userId, [
      ...prompt,
      {
        role: 'model',
        parts: [{ text: answer }]
      }
    ].slice(-12));

    await message.reply(answer.slice(0, 1900));

  } catch (error) {
    console.error('Gemini/Discord error:', error);

    await message.reply(
      'Aduh, AI-ku sedang bermasalah. Coba lagi sebentar ya 😅'
    ).catch(() => {});
  }
});

client.login(process.env.DISCORD_TOKEN);
