"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Send } from "lucide-react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { GradientButton } from "@/components/common/GradientButton";
import { prepOptions, tutorApplicationSchema, tutorClassOptions, tutorSubjectOptions, workloadOptions } from "@/lib/validation";
import type { TutorApplicationInput } from "@/types/forms";

const defaultValues: TutorApplicationInput = {
  fullName: "",
  age: "",
  city: "",
  phone: "",
  telegram: "",
  email: "",
  subjects: [],
  classes: [],
  prepOge: "готов(а) обсудить",
  prepEge: "готов(а) обсудить",
  experience: "",
  education: "",
  availableTime: "",
  workload: "5-10 часов в неделю",
  resumeUrl: "",
  comment: "",
  consent: false,
  company: ""
};

function FieldError({ message }: { message?: string }) {
  return <p className="min-h-5 text-sm text-red-200">{message || ""}</p>;
}

export function TutorApplicationForm() {
  const router = useRouter();
  const [serverError, setServerError] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm<TutorApplicationInput>({
    resolver: zodResolver(tutorApplicationSchema),
    defaultValues,
    mode: "onBlur"
  });

  const onSubmit = handleSubmit(async (values) => {
    if (isSubmitted) return;

    setServerError("");
    const response = await fetch("/api/tutor-application", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(values)
    });

    if (!response.ok) {
      const data = (await response.json().catch(() => null)) as { error?: string } | null;
      setServerError(data?.error || "Не удалось отправить анкету. Попробуйте ещё раз.");
      return;
    }

    setIsSubmitted(true);
    router.push("/thank-you");
  });

  return (
    <form id="tutor-form" className="glass grid gap-5 rounded-[28px] p-5 sm:p-8" onSubmit={onSubmit} noValidate>
      <div>
        <p className="text-sm font-semibold uppercase text-cyan-100">Анкета</p>
        <h2 className="mt-3 text-3xl font-semibold text-white">Расскажите о себе</h2>
        <p className="mt-3 leading-7 text-slate-300">После отправки координатор свяжется с вами и объяснит следующий этап отбора.</p>
      </div>

      <div className="hidden" aria-hidden="true">
        <label htmlFor="tutor-company">Компания</label>
        <input id="tutor-company" tabIndex={-1} autoComplete="off" {...register("company")} />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-200" htmlFor="fullName">
            Имя и фамилия
          </label>
          <input id="fullName" className={`field ${errors.fullName ? "field-error" : ""}`} {...register("fullName")} />
          <FieldError message={errors.fullName?.message} />
        </div>
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-200" htmlFor="age">
            Возраст
          </label>
          <input id="age" inputMode="numeric" className={`field ${errors.age ? "field-error" : ""}`} {...register("age")} />
          <FieldError message={errors.age?.message} />
        </div>
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-200" htmlFor="city">
            Город
          </label>
          <input id="city" className={`field ${errors.city ? "field-error" : ""}`} {...register("city")} />
          <FieldError message={errors.city?.message} />
        </div>
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-200" htmlFor="phone">
            Телефон
          </label>
          <input id="phone" className={`field ${errors.phone ? "field-error" : ""}`} {...register("phone")} />
          <FieldError message={errors.phone?.message} />
        </div>
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-200" htmlFor="telegram">
            Telegram
          </label>
          <input id="telegram" className={`field ${errors.telegram ? "field-error" : ""}`} placeholder="@username" {...register("telegram")} />
          <FieldError message={errors.telegram?.message} />
        </div>
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-200" htmlFor="email">
            Электронная почта
          </label>
          <input id="email" type="email" className={`field ${errors.email ? "field-error" : ""}`} {...register("email")} />
          <FieldError message={errors.email?.message} />
        </div>
      </div>

      <fieldset className="rounded-[22px] border border-violet-300/16 bg-white/5 p-4">
        <legend className="px-2 text-sm font-semibold text-slate-100">Предметы</legend>
        <div className="mt-3 flex flex-wrap gap-3">
          {tutorSubjectOptions.map((item) => (
            <label key={item} className="flex min-h-11 items-center gap-2 rounded-2xl border border-violet-300/14 bg-slate-950/30 px-4 text-sm text-slate-200">
              <input type="checkbox" value={item} className="size-4 accent-violet-500" {...register("subjects")} />
              {item}
            </label>
          ))}
        </div>
        <FieldError message={errors.subjects?.message} />
      </fieldset>

      <fieldset className="rounded-[22px] border border-violet-300/16 bg-white/5 p-4">
        <legend className="px-2 text-sm font-semibold text-slate-100">Классы</legend>
        <div className="mt-3 flex flex-wrap gap-3">
          {tutorClassOptions.map((item) => (
            <label key={item} className="flex min-h-11 items-center gap-2 rounded-2xl border border-violet-300/14 bg-slate-950/30 px-4 text-sm text-slate-200">
              <input type="checkbox" value={item} className="size-4 accent-violet-500" {...register("classes")} />
              {item}
            </label>
          ))}
        </div>
        <FieldError message={errors.classes?.message} />
      </fieldset>

      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-200" htmlFor="prepOge">
            Подготовка к ОГЭ
          </label>
          <select id="prepOge" className={`field ${errors.prepOge ? "field-error" : ""}`} {...register("prepOge")}>
            {prepOptions.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
          <FieldError message={errors.prepOge?.message} />
        </div>
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-200" htmlFor="prepEge">
            Подготовка к ЕГЭ
          </label>
          <select id="prepEge" className={`field ${errors.prepEge ? "field-error" : ""}`} {...register("prepEge")}>
            {prepOptions.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
          <FieldError message={errors.prepEge?.message} />
        </div>
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-slate-200" htmlFor="experience">
          Опыт
        </label>
        <textarea id="experience" className={`field min-h-28 resize-y ${errors.experience ? "field-error" : ""}`} {...register("experience")} />
        <FieldError message={errors.experience?.message} />
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-slate-200" htmlFor="education">
          Образование
        </label>
        <textarea id="education" className={`field min-h-28 resize-y ${errors.education ? "field-error" : ""}`} {...register("education")} />
        <FieldError message={errors.education?.message} />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-200" htmlFor="availableTime">
            Доступное время
          </label>
          <textarea id="availableTime" className={`field min-h-28 resize-y ${errors.availableTime ? "field-error" : ""}`} {...register("availableTime")} />
          <FieldError message={errors.availableTime?.message} />
        </div>
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-200" htmlFor="workload">
            Желаемая нагрузка
          </label>
          <select id="workload" className={`field ${errors.workload ? "field-error" : ""}`} {...register("workload")}>
            {workloadOptions.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
          <FieldError message={errors.workload?.message} />
          <label className="mb-2 mt-4 block text-sm font-medium text-slate-200" htmlFor="resumeUrl">
            Ссылка на резюме или портфолио
          </label>
          <input id="resumeUrl" className={`field ${errors.resumeUrl ? "field-error" : ""}`} placeholder="https://..." {...register("resumeUrl")} />
          <FieldError message={errors.resumeUrl?.message} />
        </div>
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium text-slate-200" htmlFor="tutor-comment">
          Дополнительный комментарий
        </label>
        <textarea id="tutor-comment" className={`field min-h-28 resize-y ${errors.comment ? "field-error" : ""}`} {...register("comment")} />
        <FieldError message={errors.comment?.message} />
      </div>

      <label className="flex gap-3 rounded-[20px] border border-violet-300/14 bg-white/5 p-4 text-sm leading-6 text-slate-300" htmlFor="tutor-consent">
        <input id="tutor-consent" type="checkbox" className="mt-1 size-5 accent-violet-500" {...register("consent")} />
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
          согласно{" "}
          <a
            href="/privacy"
            target="_blank"
            rel="noopener noreferrer"
            onClick={(event) => event.stopPropagation()}
            className="underline decoration-cyan-300/50 underline-offset-2 hover:text-white"
          >
            политике конфиденциальности
          </a>
          .
          <FieldError message={errors.consent?.message} />
        </span>
      </label>

      {serverError ? <p className="rounded-2xl border border-red-300/20 bg-red-500/10 p-4 text-sm text-red-100">{serverError}</p> : null}

      <GradientButton type="submit" className="w-full" disabled={isSubmitting || isSubmitted}>
        <Send className="mr-2 size-4" aria-hidden="true" />
        {isSubmitting || isSubmitted ? "Отправляем..." : "Отправить анкету"}
      </GradientButton>
    </form>
  );
}
