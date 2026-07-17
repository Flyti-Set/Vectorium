import { ArrowRight } from "lucide-react";
import { Container } from "@/components/common/Container";
import { GradientButton } from "@/components/common/GradientButton";

export function FinalCTA() {
  return (
    <section className="pb-24 pt-6" aria-labelledby="final-cta-title">
      <Container>
        <div className="orbit-shell glass overflow-hidden rounded-[28px] p-7 text-center sm:p-10 lg:p-14">
          <h2 id="final-cta-title" className="mx-auto max-w-3xl text-3xl font-semibold text-white sm:text-5xl">
            Начните с диагностики знаний
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-slate-300">
            Расскажите, какой предмет и результат нужны ученику. Мы уточним задачу и предложим подходящего преподавателя.
          </p>
          <div className="mt-8">
            <GradientButton href="#student-form">
              Подобрать репетитора
              <ArrowRight className="ml-2 size-4" aria-hidden="true" />
            </GradientButton>
          </div>
          <p className="mt-4 text-sm font-medium text-cyan-100">Первое занятие со скидкой 50%</p>
        </div>
      </Container>
    </section>
  );
}
