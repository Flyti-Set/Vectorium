import { BookOpenCheck, CalendarCheck, ClipboardCheck, Headphones, ListChecks, RefreshCcw, ShieldCheck, UserRoundCheck } from "lucide-react";
import { Container } from "@/components/common/Container";
import { SectionHeading } from "@/components/common/SectionHeading";

const benefits = [
  { title: "Предварительный отбор", icon: ShieldCheck, text: "Смотрим на предметную базу, ответственность и готовность работать по стандарту сервиса." },
  { title: "Подбор под цель", icon: UserRoundCheck, text: "Учитываем класс, уровень, характер ученика и формат подготовки." },
  { title: "Индивидуальный план", icon: ListChecks, text: "После диагностики формируем понятную траекторию обучения." },
  { title: "Домашние задания", icon: BookOpenCheck, text: "Закрепляем темы и возвращаемся к сложным местам." },
  { title: "Отчёты родителю", icon: ClipboardCheck, text: "Даём прозрачную обратную связь по занятиям и прогрессу." },
  { title: "Замена преподавателя", icon: RefreshCcw, text: "Если формат не подходит, помогаем подобрать другой вариант." },
  { title: "Онлайн-занятия", icon: CalendarCheck, text: "Учиться можно из любого города в удобном согласованном расписании." },
  { title: "Координатор", icon: Headphones, text: "Организационные вопросы не остаются на родителе и ученике." }
] as const;

export function Benefits() {
  return (
    <section className="section-pad" aria-labelledby="benefits-title">
      <Container>
        <SectionHeading eyebrow="Почему Векториум" title="Контроль процесса, а не только поиск контакта" />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit) => {
            const Icon = benefit.icon;

            return (
              <article key={benefit.title} className="glass-soft rounded-[22px] p-5">
                <Icon className="mb-5 size-7 text-cyan-100" aria-hidden="true" />
                <h3 className="text-lg font-semibold text-white">{benefit.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-300">{benefit.text}</p>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
