import { ClipboardCheck, Headphones, RefreshCcw, ShieldAlert, ShieldCheck } from "lucide-react";
import { Container } from "@/components/common/Container";
import { SectionHeading } from "@/components/common/SectionHeading";

const trustItems = [
  {
    title: "Как проходит отбор",
    text: "Смотрим предметную базу, умение объяснять и готовность работать по стандарту сервиса. Профиль подключается после собеседования и тестового фрагмента урока.",
    icon: ShieldCheck
  },
  {
    title: "Что делает координатор",
    text: "Уточняет задачу, помогает согласовать расписание, следит за организационными вопросами и остаётся точкой связи для родителя.",
    icon: Headphones
  },
  {
    title: "Как контролируются отчёты",
    text: "После занятий преподаватель фиксирует пройденные темы, домашнее задание и наблюдения по прогрессу. Это помогает вовремя корректировать план.",
    icon: ClipboardCheck
  },
  {
    title: "Замена и переносы",
    text: "Условия оплаты, переноса и замены преподавателя координатор объясняет до начала обучения. Мы не обещаем невозможное, но не оставляем вопрос без сопровождения.",
    icon: RefreshCcw
  },
  {
    title: "Честно про результат",
    text: "Мы не обещаем гарантированную сдачу экзамена или конкретный балл. Прогресс зависит от исходного уровня ученика, регулярности занятий и самостоятельной работы.",
    icon: ShieldAlert
  }
] as const;

export function TrustDetails() {
  return (
    <section className="section-pad bg-[#070b1d]/60" aria-labelledby="trust-title">
      <Container>
        <SectionHeading
          eyebrow="Доверие"
          title="Прозрачный стандарт работы"
          description="Без фейковых отзывов и неподтверждённых рейтингов. Вместо этого показываем, как устроены подбор, сопровождение и обратная связь."
        />
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {trustItems.map((item) => {
            const Icon = item.icon;

            return (
              <article key={item.title} className="glass rounded-[26px] p-6">
                <Icon className="mb-5 size-8 text-cyan-100" aria-hidden="true" />
                <h3 className="text-2xl font-semibold text-white">{item.title}</h3>
                <p className="mt-4 leading-7 text-slate-300">{item.text}</p>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
