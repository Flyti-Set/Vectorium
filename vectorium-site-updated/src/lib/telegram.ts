import { env } from "@/lib/env";
import type { StudentLeadInput, TutorApplicationInput } from "@/types/forms";

type TelegramChannel = "student" | "tutor";

type TelegramResult = {
  ok: boolean;
  skipped?: boolean;
};

export function escapeTelegramText(value: unknown): string {
  const text = String(value ?? "—").trim() || "—";

  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function formatDate() {
  return new Intl.DateTimeFormat("ru-RU", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Europe/Moscow"
  }).format(new Date());
}

export function formatStudentLeadMessage(data: StudentLeadInput) {
  return [
    "<b>Новая заявка на подбор репетитора</b>",
    "",
    `<b>Кто оставил заявку:</b> ${escapeTelegramText(data.requester)}`,
    `<b>Имя:</b> ${escapeTelegramText(data.name)}`,
    `<b>Контакт:</b> ${escapeTelegramText(data.contact)}`,
    `<b>Способ связи:</b> ${escapeTelegramText(data.messenger)}`,
    `<b>Класс:</b> ${escapeTelegramText(data.grade)}`,
    `<b>Предмет:</b> ${escapeTelegramText(data.subject)}`,
    `<b>Цель:</b> ${escapeTelegramText(data.goal)}`,
    `<b>Срок:</b> ${escapeTelegramText(data.deadline)}`,
    `<b>Удобное время:</b> ${escapeTelegramText(data.preferredTime)}`,
    `<b>Комментарий:</b> ${escapeTelegramText(data.comment)}`,
    `<b>Дата:</b> ${escapeTelegramText(formatDate())}`
  ].join("\n");
}

export function formatTutorApplicationMessage(data: TutorApplicationInput) {
  return [
    "<b>Новая анкета репетитора</b>",
    "",
    `<b>Имя:</b> ${escapeTelegramText(data.fullName)}`,
    `<b>Возраст:</b> ${escapeTelegramText(data.age)}`,
    `<b>Город:</b> ${escapeTelegramText(data.city)}`,
    `<b>Телефон:</b> ${escapeTelegramText(data.phone)}`,
    `<b>Telegram:</b> ${escapeTelegramText(data.telegram)}`,
    `<b>Email:</b> ${escapeTelegramText(data.email)}`,
    `<b>Предметы:</b> ${escapeTelegramText(data.subjects.join(", "))}`,
    `<b>Классы:</b> ${escapeTelegramText(data.classes.join(", "))}`,
    `<b>ОГЭ:</b> ${escapeTelegramText(data.prepOge)}`,
    `<b>ЕГЭ:</b> ${escapeTelegramText(data.prepEge)}`,
    `<b>Опыт:</b> ${escapeTelegramText(data.experience)}`,
    `<b>Образование:</b> ${escapeTelegramText(data.education)}`,
    `<b>Доступное время:</b> ${escapeTelegramText(data.availableTime)}`,
    `<b>Желаемая нагрузка:</b> ${escapeTelegramText(data.workload)}`,
    `<b>Резюме:</b> ${escapeTelegramText(data.resumeUrl)}`,
    `<b>Комментарий:</b> ${escapeTelegramText(data.comment)}`,
    `<b>Дата:</b> ${escapeTelegramText(formatDate())}`
  ].join("\n");
}

async function sendFallbackLead(channel: TelegramChannel, message: string, payload: unknown): Promise<TelegramResult> {
  if (!env.leadFallbackWebhookUrl) {
    if (process.env.NODE_ENV !== "production") {
      console.info(`[lead:${channel}:dry-run]`, payload);
      return { ok: true, skipped: true };
    }

    console.error(`[lead:${channel}:not-configured] Не настроен ни Telegram, ни LEAD_FALLBACK_WEBHOOK_URL.`);
    return { ok: false, skipped: true };
  }

  const response = await fetch(env.leadFallbackWebhookUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      channel,
      message,
      payload,
      createdAt: new Date().toISOString()
    })
  });

  if (!response.ok) {
    console.error(`[lead:${channel}:fallback-error]`, {
      status: response.status,
      statusText: response.statusText
    });

    return { ok: false };
  }

  return { ok: true };
}

export async function sendTelegramMessage(
  channel: TelegramChannel,
  message: string,
  payloadForDevelopmentLog: unknown
): Promise<TelegramResult> {
  const chatId = channel === "student" ? env.telegramStudentChatId : env.telegramTutorChatId;

  if (!env.telegramBotToken || !chatId) {
    console.error(`[telegram:${channel}:not-configured] Telegram не настроен, пробую fallback-канал.`);
    return sendFallbackLead(channel, message, payloadForDevelopmentLog);
  }

  const response = await fetch(`https://api.telegram.org/bot${env.telegramBotToken}/sendMessage`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      chat_id: chatId,
      text: message,
      parse_mode: "HTML",
      disable_web_page_preview: true
    })
  });

  if (!response.ok) {
    console.error(`[telegram:${channel}:error]`, {
      status: response.status,
      statusText: response.statusText
    });

    return sendFallbackLead(channel, message, payloadForDevelopmentLog);
  }

  return { ok: true };
}
