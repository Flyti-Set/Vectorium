"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Send } from "lucide-react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { Container } from "@/components/common/Container";
import { GradientButton } from "@/components/common/GradientButton";
import { goalOptions, gradeOptions, messengerOptions, requesterOptions, studentLeadSchema, studentSubjectOptions } from "@/lib/validation";
import type { StudentLeadInput } from "@/types/forms";

const defaultValues: StudentLeadInput = {
  requester: "родитель",
  name: "",
  contact: "",
  messenger: "Telegram",
  grade: "9 класс",
  subject: "математика",
  goal: "подготовиться к ОГЭ",
  deadline: "",
  preferredTime: "",
  comment: "",
  consent: false,
  company: ""
};

function FieldError({ message }: { message?: string }) {
  return <p className="min-h-5 text-sm text-red-200">{message || ""}</p>;
}

export function StudentLeadForm() {
  const router = useRouter();
  const [serverError, setServerError] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm<StudentLeadInput>({
    resolver: zodResolver(studentLeadSchema),
    defaultValues,
    mode: "onBlur"
  });

  const onSubmit = handleSubmit(async (values) => {
    if (isSubmitted) return;

    setServerError("");
    const response = await fetch("/api/student-lead", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(values)
    });

    if (!response.ok) {
      const data = (await response.json().catch(() => null)) as { error?: string } | null;
      setServerError(data?.error || "Не удалось отправить заявку. Попробуйте ещё раз.");
      return;
    }

    setIsSubmitted(true);
    router.push("/thank-you");
  });

  return (
    <section id="student-form" className="relative -mt-4 pb-16 lg:-mt-12" aria-labelledby="student-form-title">
      <Container>
        <div className="glass rounded-[28px] p-5 sm:p-8 lg:p-10">
          <div className="grid gap-8 lg:grid-cols-[0.86fr_1.14fr] lg:items-start">
            <div>
              <p className="text-sm font-semibold uppercase text-cyan-100">Быстрый подбор</p>
              <h2 id="student-form-title" className="mt-3 text-3xl font-semibold text-white sm:text-4xl">
                Подберём преподавателя под вашу цель
              </h2>
              <p className="mt-4 leading-7 text-slate-300">Оставьте заявку — мы уточним задачу и предложим подходящего специалиста.</p>
              <div className="mt-7 rounded-[24px] border border-cyan-200/18 bg-cyan-300/8 p-5">
                <p className="text-sm font-semibold text-cyan-100">Что будет после заявки</p>
                <p className="mt-2 text-sm leading-6 text-slate-300">
                  Координатор свяжется с вами в ближайшее рабочее время, уточнит уровень, расписание и цель обучения. Затем предложит подходящий формат
                  диагностики.
                </p>
              </div>
            </div>

            <form className="grid gap-4" onSubmit={onSubmit} noValidate>
              <div className="hidden" aria-hidden="true">
                <label htmlFor="company">Компания</label>
                <input id="company" tabIndex={-1} autoComplete="off" {...register("company")} />
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-200" htmlFor="requester">
                    Кто оставляет заявку
                  </label>
                  <select id="requester" className={`field ${errors.requester ? "field-error" : ""}`} {...register("requester")}>
                    {requesterOptions.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                  <FieldError message={errors.requester?.message} />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-200" htmlFor="name">
                    Имя
                  </label>
                  <input id="name" className={`field ${errors.name ? "field-error" : ""}`} placeholder="Анна" {...register("name")} />
                  <FieldError message={errors.name?.message} />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-200" htmlFor="contact">
                    Телефон или Telegram
                  </label>
                  <input id="contact" className={`field ${errors.contact ? "field-error" : ""}`} placeholder="+7... или @username" {...register("contact")} />
                  <FieldError message={errors.contact?.message} />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-200" htmlFor="messenger">
                    Удобный способ связи
                  </label>
                  <select id="messenger" className={`field ${errors.messenger ? "field-error" : ""}`} {...register("messenger")}>
                    {messengerOptions.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                  <FieldError message={errors.messenger?.message} />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-200" htmlFor="deadline">
                    Срок или ближайшая цель
                  </label>
                  <input id="deadline" className={`field ${errors.deadline ? "field-error" : ""}`} placeholder="Например: ОГЭ через 4 месяца" {...register("deadline")} />
                  <FieldError message={errors.deadline?.message} />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-200" htmlFor="grade">
                    Класс
                  </label>
                  <select id="grade" className={`field ${errors.grade ? "field-error" : ""}`} {...register("grade")}>
                    {gradeOptions.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                  <FieldError message={errors.grade?.message} />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-200" htmlFor="subject">
                    Предмет
                  </label>
                  <select id="subject" className={`field ${errors.subject ? "field-error" : ""}`} {...register("subject")}>
                    {studentSubjectOptions.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                  <FieldError message={errors.subject?.message} />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-200" htmlFor="goal">
                    Цель
                  </label>
                  <select id="goal" className={`field ${errors.goal ? "field-error" : ""}`} {...register("goal")}>
                    {goalOptions.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                  <FieldError message={errors.goal?.message} />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-200" htmlFor="preferredTime">
                  Удобное время для связи
                </label>
                <input id="preferredTime" className={`field ${errors.preferredTime ? "field-error" : ""}`} placeholder="Например: будни после 18:00" {...register("preferredTime")} />
                <FieldError message={errors.preferredTime?.message} />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-200" htmlFor="comment">
                  Дополнительный комментарий
                </label>
                <textarea id="comment" className={`field min-h-28 resize-y ${errors.comment ? "field-error" : ""}`} placeholder="Что важно знать о задаче ученика" {...register("comment")} />
                <FieldError message={errors.comment?.message} />
              </div>

              <label className="flex gap-3 rounded-[20px] border border-violet-300/14 bg-white/5 p-4 text-sm leading-6 text-slate-300" htmlFor="student-consent">
                <input id="student-consent" type="checkbox" className="mt-1 size-5 accent-violet-500" {...register("consent")} />
                <span>
                  Я согласен(на) на{" "}
                  <a
                    href="/consent"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(event) => event.stopPropagation()}
                    className="underline decoration-cyan-300/50 underline-offset-2 hover:text-white"
                  >
                    обработку персональных данных
                  </a>{" "}
                  и принимаю{" "}
                  <a
                    href="/terms"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(event) => event.stopPropagation()}
                    className="underline decoration-cyan-300/50 underline-offset-2 hover:text-white"
                  >
                    условия оказания услуг
                  </a>{" "}
                  и{" "}
                  <a
                    href="/privacy"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(event) => event.stopPropagation()}
                    className="underline decoration-cyan-300/50 underline-offset-2 hover:text-white"
                  >
                    политику конфиденциальности
                  </a>
                  .
                  <FieldError message={errors.consent?.message} />
                </span>
              </label>

              {serverError ? <p className="rounded-2xl border border-red-300/20 bg-red-500/10 p-4 text-sm text-red-100">{serverError}</p> : <p className="min-h-0" />}

              <GradientButton type="submit" className="w-full" disabled={isSubmitting || isSubmitted}>
                <Send className="mr-2 size-4" aria-hidden="true" />
                {isSubmitting || isSubmitted ? "Отправляем..." : "Получить подбор преподавателя"}
              </GradientButton>
            </form>
          </div>
        </div>
      </Container>
    </section>
  );
}
