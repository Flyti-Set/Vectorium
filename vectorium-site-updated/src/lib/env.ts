export const env = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  telegramBotToken: process.env.TELEGRAM_BOT_TOKEN,
  telegramStudentChatId: process.env.TELEGRAM_STUDENT_CHAT_ID,
  telegramTutorChatId: process.env.TELEGRAM_TUTOR_CHAT_ID,
  leadFallbackWebhookUrl: process.env.LEAD_FALLBACK_WEBHOOK_URL
};
