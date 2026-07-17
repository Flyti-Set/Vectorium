import { NextResponse } from "next/server";
import { formatStudentLeadMessage, sendTelegramMessage } from "@/lib/telegram";
import { studentLeadSchema } from "@/lib/validation";

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Некорректный формат запроса" }, { status: 400 });
  }

  const parsed = studentLeadSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: "Проверьте заполнение полей" }, { status: 400 });
  }

  if (parsed.data.company) {
    return NextResponse.json({ ok: true });
  }

  const result = await sendTelegramMessage("student", formatStudentLeadMessage(parsed.data), parsed.data);

  if (!result.ok) {
    return NextResponse.json({ error: "Не удалось отправить заявку. Попробуйте позже." }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
