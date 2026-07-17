import { ClipboardList, FileSearch, LineChart, UserCheck } from "lucide-react";
import { Container } from "@/components/common/Container";
import { SectionHeading } from "@/components/common/SectionHeading";

const steps = [
  {
    title: "Оставляете заявку",
    text: "Указываете класс, предмет и цель обучения.",
    icon: ClipboardList
  },
  {
    title: "Проходим диагностику",
    text: "Определяем уровень знаний и основные пробелы.",
    icon: FileSearch
  },
  {
    title: "Подбираем преподавателя",
    text: "Учитываем цель, характер ученика и удобное расписание.",
    icon: UserCheck
  },
  {
    title: "Контролируем прогресс",
    text: "Даём домашние задания и отправляем родителю отчёты.",
    icon: LineChart
  }
] as const;

export function HowItWorks() {
  return (
    <section id="how" className="section-pad relative" aria-labelledby="how-title">
      <Container>
        <SectionHeading eyebrow="Процесс" title="От заявки до уверенного результата" />
        <div className="relative mt-12 grid gap-5 lg:grid-cols-4">
          <div className="pointer-events-none absolute left-[12%] right-[12%] top-12 hidden h-px bg-gradient-to-r from-transparent via-cyan-200/25 to-transparent lg:block" aria-hidden="true" />
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <article key={step.title} className="glass relative rounded-[24px] p-6">
                <div className="mb-6 flex items-center justify-between">
                  <span className="grid size-12 place-items-center rounded-2xl brand-gradient text-base font-semibold text-white cta-glow">
                    {index + 1}
                  </span>
                  <Icon className="size-7 text-cyan-100" aria-hidden="true" />
                </div>
                <h3 className="text-xl font-semibold text-white">{step.title}</h3>
                <p className="mt-3 leading-7 text-slate-300">{step.text}</p>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
