import { NextResponse } from "next/server";
import { formatTutorApplicationMessage, sendTelegramMessage } from "@/lib/telegram";
import { tutorApplicationSchema } from "@/lib/validation";

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Некорректный формат запроса" }, { status: 400 });
  }

  const parsed = tutorApplicationSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: "Проверьте заполнение полей" }, { status: 400 });
  }

  if (parsed.data.company) {
    return NextResponse.json({ ok: true });
  }

  const result = await sendTelegramMessage("tutor", formatTutorApplicationMessage(parsed.data), parsed.data);

  if (!result.ok) {
    return NextResponse.json({ error: "Не удалось отправить анкету. Попробуйте позже." }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
