import TelegramBot from 'node-telegram-bot-api';
import Groq from 'groq-sdk';
import * as dotenv from 'dotenv';

dotenv.config();

const token = process.env.TELEGRAM_BOT_TOKEN || '';
const groqApiKey = process.env.GROQ_API_KEY || '';

const bot = new TelegramBot(token, { polling: true });
const groq = new Groq({ apiKey: groqApiKey });

const userChatIds = new Set<number>();

async function getMotivationalQuote() {
  try {
    const completion = await groq.chat.completions.create({
      messages: [
        {
          role: 'user',
          content: 'Generate a short, powerful, and slightly aggressive motivational quote to stop someone from procrastinating on social media and get back to work. Be funny but firm.',
        },
      ],
      model: 'openai/gpt-oss-20b',
    });
    return completion.choices[0]?.message?.content || "Get back to work! The internet doesn't care about your dreams, but your bank account does.";
  } catch (error) {
    console.error('Groq error:', error);
    return "Stop scrolling and start building!";
  }
}

bot.onText(/\/start/, (msg) => {
  const chatId = msg.chat.id;
  userChatIds.add(chatId);
  bot.sendMessage(chatId, "Procrastination Police is watching you. I will send you motivational kicks in the butt to keep you working. Type /quote for an immediate kick.");
});

bot.onText(/\/quote/, async (msg) => {
  const chatId = msg.chat.id;
  const quote = await getMotivationalQuote();
  bot.sendMessage(chatId, quote);
});

// Send a quote every 30 minutes to all active users
setInterval(async () => {
  const quote = await getMotivationalQuote();
  for (const chatId of userChatIds) {
    bot.sendMessage(chatId, `🚨 POLICE CHECK: ${quote}`);
  }
}, 30 * 60 * 1000);

console.log('Telegram bot is running...');
