import { CheckCircle2 } from "lucide-react";
import { Container } from "@/components/common/Container";
import { SectionHeading } from "@/components/common/SectionHeading";

const included = [
  "занятие продолжительностью 60 минут",
  "первичная диагностика",
  "индивидуальный план",
  "материалы к занятиям",
  "домашние задания",
  "проверка домашних работ",
  "обратная связь",
  "отчёты родителю",
  "контроль прогресса",
  "замена преподавателя при необходимости"
] as const;

const standards = [
  "фиксируем цель до начала занятий",
  "отслеживаем посещаемость",
  "собираем отчёт после занятий",
  "контролируем выполнение домашних заданий",
  "корректируем программу при необходимости",
  "остаёмся на связи по организационным вопросам"
] as const;

export function IncludedServices() {
  return (
    <section className="section-pad bg-[#070b1d]/60" aria-labelledby="included-title">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <SectionHeading align="left" eyebrow="Состав занятий" title="Что входит в обучение" />
            <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {included.map((item) => (
                <div key={item} className="flex items-start gap-3 rounded-2xl border border-violet-300/12 bg-white/5 p-4 text-slate-200">
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-cyan-100" aria-hidden="true" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="glass rounded-[28px] p-6 sm:p-8">
            {/* Заменить этот блок на реальные отзывы после получения письменного согласия клиентов. */}
            <p className="text-sm font-semibold uppercase text-cyan-100">Без выдуманных отзывов</p>
            <h2 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">Наш стандарт работы</h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {standards.map((item) => (
                <div key={item} className="rounded-[22px] border border-violet-300/14 bg-white/5 p-5">
                  <CheckCircle2 className="mb-4 size-6 text-cyan-100" aria-hidden="true" />
                  <p className="leading-7 text-slate-200">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
