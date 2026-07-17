import { Binary, Calculator, Code2, Sigma } from "lucide-react";
import { Container } from "@/components/common/Container";
import { SectionHeading } from "@/components/common/SectionHeading";
import { subjects } from "@/data/subjects";

const icons = {
  Binary,
  Calculator,
  Code2,
  Sigma
};

export function Subjects() {
  return (
    <section id="subjects" className="section-pad bg-[#070b1d]/60" aria-labelledby="subjects-title">
      <Container>
        <SectionHeading
          eyebrow="Направления"
          title="Математика и информатика под конкретную задачу"
          description="Подбираем преподавателя под уровень ученика, цель и ближайшие контрольные точки."
        />
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {subjects.map((subject) => {
            const Icon = icons[subject.icon];

            return (
              <article key={subject.title} className="glass rounded-[26px] p-6 sm:p-7">
                <div className="mb-6 grid size-14 place-items-center rounded-2xl border border-cyan-200/22 bg-cyan-300/8 text-cyan-100">
                  <Icon className="size-7" aria-hidden="true" />
                </div>
                <h3 className="text-2xl font-semibold text-white">{subject.title}</h3>
                <ul className="mt-5 grid gap-3 text-slate-300">
                  {subject.items.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-cyan-200" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
