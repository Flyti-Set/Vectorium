import { ArrowRight, SearchCheck } from "lucide-react";
import { Container } from "@/components/common/Container";
import { GradientButton } from "@/components/common/GradientButton";
import { SectionHeading } from "@/components/common/SectionHeading";
import { tutorSelectionCriteria } from "@/data/tutors";

export function TutorCards() {
  return (
    <section id="tutors" className="section-pad bg-[#070b1d]/60" aria-labelledby="tutors-title">
      <Container>
        <SectionHeading
          eyebrow="Преподаватели"
          title="Подбираем преподавателя под задачу, а не по случайной витрине"
          description="Мы не показываем неподтверждённые профили и не используем фейковые достижения. Сначала уточняем цель, затем подбираем подходящий профиль."
        />
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {tutorSelectionCriteria.map((item) => (
            <article key={item.title} className="glass rounded-[26px] p-6">
              <div className={`mb-6 grid aspect-[1.25] place-items-center rounded-[24px] bg-gradient-to-br ${item.accent} p-1`}>
                <div className="grid size-full place-items-center rounded-[20px] bg-[#050816]/76">
                  <div className="grid size-24 place-items-center rounded-full border border-white/16 bg-white/8">
                    <SearchCheck className="size-9 text-white" aria-hidden="true" />
                  </div>
                </div>
              </div>
              <h3 className="text-2xl font-semibold text-white">{item.title}</h3>
              <p className="mt-4 leading-7 text-slate-300">{item.description}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {item.details.map((detail) => (
                  <span key={detail} className="rounded-full bg-white/6 px-3 py-1 text-xs font-medium text-slate-200">
                    {detail}
                  </span>
                ))}
              </div>
              <GradientButton href="#student-form" variant="secondary" className="mt-6 w-full">
                Подобрать преподавателя
                <ArrowRight className="ml-2 size-4" aria-hidden="true" />
              </GradientButton>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
