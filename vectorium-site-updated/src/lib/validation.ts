import { z } from "zod";

export const gradeOptions = ["5 класс", "6 класс", "7 класс", "8 класс", "9 класс", "10 класс", "11 класс"] as const;
export const studentSubjectOptions = ["математика", "информатика", "ещё не определились"] as const;
export const requesterOptions = ["родитель", "ученик"] as const;
export const messengerOptions = ["Telegram", "WhatsApp", "телефонный звонок", "любой удобный способ"] as const;
export const goalOptions = [
  "повысить успеваемость",
  "устранить пробелы",
  "подготовиться к ОГЭ",
  "подготовиться к ЕГЭ",
  "помощь с домашними заданиями",
  "другое"
] as const;

export const tutorSubjectOptions = ["математика", "информатика"] as const;
export const tutorClassOptions = ["5 класс", "6 класс", "7 класс", "8 класс", "9 класс", "10 класс", "11 класс"] as const;
export const prepOptions = ["да", "нет", "готов(а) обсудить"] as const;
export const workloadOptions = ["до 5 часов в неделю", "5-10 часов в неделю", "10-15 часов в неделю", "более 15 часов в неделю"] as const;

const requiredText = (label: string, max = 160) =>
  z
    .string()
    .trim()
    .min(2, `${label}: заполните поле`)
    .max(max, `${label}: сократите текст`);

const optionalText = (max = 800) => z.string().trim().max(max, "Сократите текст").optional();

const consent = z.boolean().refine((value) => value, "Подтвердите согласие на обработку данных");

const resumeUrl = z
  .string()
  .trim()
  .max(240, "Ссылка слишком длинная")
  .refine((value) => {
    if (!value) return true;

    try {
      const parsed = new URL(value);
      return parsed.protocol === "http:" || parsed.protocol === "https:";
    } catch {
      return false;
    }
  }, "Укажите корректную ссылку")
  .optional();

export const studentLeadSchema = z.object({
  requester: z.enum(requesterOptions, { error: "Выберите, кто оставляет заявку" }),
  name: requiredText("Имя", 80),
  contact: requiredText("Телефон или Telegram", 120),
  messenger: z.enum(messengerOptions, { error: "Выберите удобный способ связи" }),
  grade: z.enum(gradeOptions, { error: "Выберите класс" }),
  subject: z.enum(studentSubjectOptions, { error: "Выберите предмет" }),
  goal: z.enum(goalOptions, { error: "Выберите цель" }),
  deadline: optionalText(120),
  preferredTime: requiredText("Удобное время", 120),
  comment: optionalText(800),
  consent,
  company: z.string().max(0).optional()
});

export const tutorApplicationSchema = z.object({
  fullName: requiredText("Имя и фамилия", 100),
  age: z
    .string()
    .trim()
    .regex(/^(1[8-9]|[2-7][0-9]|80)$/, "Укажите возраст от 18 до 80"),
  city: requiredText("Город", 80),
  phone: requiredText("Телефон", 80),
  telegram: requiredText("Telegram", 80),
  email: z.string().trim().email("Укажите корректную почту").max(120, "Email слишком длинный"),
  subjects: z.array(z.enum(tutorSubjectOptions)).min(1, "Выберите хотя бы один предмет"),
  classes: z.array(z.enum(tutorClassOptions)).min(1, "Выберите хотя бы один класс"),
  prepOge: z.enum(prepOptions, { error: "Выберите вариант" }),
  prepEge: z.enum(prepOptions, { error: "Выберите вариант" }),
  experience: requiredText("Опыт", 1000),
  education: requiredText("Образование", 1000),
  availableTime: requiredText("Доступное время", 500),
  workload: z.enum(workloadOptions, { error: "Выберите нагрузку" }),
  resumeUrl,
  comment: optionalText(1000),
  consent,
  company: z.string().max(0).optional()
});
