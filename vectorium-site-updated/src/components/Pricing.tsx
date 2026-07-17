import { CheckCircle2 } from "lucide-react";
import { Container } from "@/components/common/Container";
import { GradientButton } from "@/components/common/GradientButton";
import { SectionHeading } from "@/components/common/SectionHeading";
import { prices } from "@/data/prices";

export function Pricing() {
  return (
    <section id="prices" className="section-pad" aria-labelledby="prices-title">
      <Container>
        <SectionHeading eyebrow="Цены" title="Понятные цены без скрытых доплат" />
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {prices.map((item) => (
            <article key={item.title} className={`glass relative rounded-[26px] p-6 ${item.badge ? "border-cyan-200/34" : ""}`}>
              {item.badge ? (
                <span className="absolute right-5 top-5 rounded-full brand-gradient px-3 py-1 text-xs font-semibold text-white">{item.badge}</span>
              ) : null}
              <h3 className="pr-28 text-2xl font-semibold text-white">{item.title}</h3>
              <p className="mt-8 text-4xl font-semibold text-white">{item.price}</p>
              <p className="mt-1 text-slate-400">{item.note}</p>
              <div className="mt-6 rounded-[22px] border border-violet-300/16 bg-white/5 p-4">
                <p className="text-sm text-slate-300">Первое занятие</p>
                <p className="mt-1 text-2xl font-semibold text-cyan-100">{item.firstLesson}</p>
              </div>
              <GradientButton href="#student-form" className="mt-6 w-full">
                Записаться на диагностику
              </GradientButton>
            </article>
          ))}
        </div>
        <div className="mx-auto mt-8 max-w-4xl rounded-[24px] border border-violet-300/18 bg-white/5 p-5 text-slate-300">
          <p className="flex gap-3">
            <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-cyan-100" aria-hidden="true" />
            <span>
              В стоимость входят индивидуальный план, домашние задания, проверка работ, отчёты о прогрессе и возможность замены преподавателя.
            </span>
          </p>
          <p className="mt-3 text-sm text-slate-400">Программа и рекомендуемая частота занятий определяются после диагностики.</p>
        </div>
      </Container>
    </section>
  );
}
