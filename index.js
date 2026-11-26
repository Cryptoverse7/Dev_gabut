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

client.on('messageCreate', (message) => {
  if (message.author.bot) return;

  const text = message.content.toLowerCase();

  if (text.includes('hai') || text.includes('halo')) {
    message.reply('Hai juga! 👋');
  } else if (text.includes('apa kabar')) {
    message.reply('Aku baik nih! Kamu gimana? 😆');
  } else if (text.includes('siapa kamu')) {
    message.reply('Aku Dev_gabut, bot teman ngobrol kamu 🤖');
  } else if (text.includes('selamat malam')) {
    message.reply('Selamat malam! Jangan lupa istirahat ya 🌙');
  }
});

client.login(process.env.DISCORD_TOKEN);
