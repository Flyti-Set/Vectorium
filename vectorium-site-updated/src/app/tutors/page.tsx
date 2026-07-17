import type { Metadata } from "next";
import { ArrowRight, ClipboardCheck, FileCheck2, Headphones, ListChecks, MessagesSquare, ShieldCheck, UserCheck } from "lucide-react";
import { Container } from "@/components/common/Container";
import { GradientButton } from "@/components/common/GradientButton";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { TutorApplicationForm } from "@/components/TutorApplicationForm";

export const metadata: Metadata = {
  title: "Репетиторам",
  description: "Анкета для преподавателей математики и информатики, которые хотят сотрудничать с сервисом Векториум."
};

const tutorBenefits = [
  "информацию о цели ученика",
  "поддержку координатора",
  "удобный учёт занятий",
  "систему отчётов",
  "прозрачные условия",
  "возможность получать подходящие заявки"
] as const;

const requirements = [
  "уверенное знание предмета",
  "опыт преподавания или сильная предметная база",
  "стабильный интернет",
  "ответственность",
  "готовность давать домашние задания",
  "готовность писать короткие отчёты",
  "прохождение собеседования и тестового фрагмента урока"
] as const;

const stages = [
  "Заполнение анкеты.",
  "Короткое собеседование.",
  "Проверка знаний.",
  "Тестовый фрагмент урока.",
  "Подключение к системе.",
  "Получение подходящих заявок."
] as const;

export default function TutorsPage() {
  return (
    <>
      <Header />
      <main>
        <section className="relative overflow-hidden pt-32 sm:pt-40">
          <Container className="grid gap-10 pb-16 lg:grid-cols-[0.96fr_1.04fr] lg:items-center lg:pb-24">
            <div>
              <p className="mb-5 inline-flex rounded-full border border-cyan-300/24 bg-cyan-300/8 px-4 py-2 text-sm font-semibold text-cyan-100">
                Для преподавателей математики и информатики
              </p>
              <h1 className="text-4xl font-semibold text-white sm:text-6xl">Получайте учеников и занимайтесь преподаванием</h1>
              <p className="mt-6 text-lg leading-8 text-slate-300">
                Векториум берёт на себя первичное общение, организационные вопросы, учёт занятий и сопровождение учеников.
              </p>
              <p className="mt-5 rounded-[22px] border border-violet-300/16 bg-white/5 p-4 text-sm leading-6 text-slate-300">
                Количество заявок зависит от предмета, расписания, результатов отбора и текущего спроса.
              </p>
              <div className="mt-8">
                <GradientButton href="#tutor-form">
                  Подать заявку
                  <ArrowRight className="ml-2 size-4" aria-hidden="true" />
                </GradientButton>
              </div>
            </div>
            <div className="orbit-shell">
              <div className="glass grid gap-4 rounded-[28px] p-5 sm:p-7">
                {[
                  { icon: MessagesSquare, title: "Заявка с контекстом", text: "Сразу видно цель, класс и ожидания ученика." },
                  { icon: ClipboardCheck, title: "Отчёты", text: "Единый стандарт обратной связи после занятий." },
                  { icon: Headphones, title: "Координатор", text: "Организационные вопросы помогает решать сервис." }
                ].map((item) => {
                  const Icon = item.icon;

                  return (
                    <article key={item.title} className="rounded-[22px] border border-violet-300/14 bg-white/5 p-5">
                      <Icon className="mb-4 size-7 text-cyan-100" aria-hidden="true" />
                      <h2 className="text-lg font-semibold text-white">{item.title}</h2>
                      <p className="mt-2 text-sm leading-6 text-slate-300">{item.text}</p>
                    </article>
                  );
                })}
              </div>
            </div>
          </Container>
        </section>

        <section className="section-pad bg-[#070b1d]/60">
          <Container>
            <div className="grid gap-10 lg:grid-cols-2">
              <div>
                <SectionHeading align="left" eyebrow="Сотрудничество" title="Что получает репетитор" />
                <div className="mt-8 grid gap-3">
                  {tutorBenefits.map((item) => (
                    <div key={item} className="flex items-start gap-3 rounded-2xl border border-violet-300/14 bg-white/5 p-4 text-slate-200">
                      <ShieldCheck className="mt-0.5 size-5 shrink-0 text-cyan-100" aria-hidden="true" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <SectionHeading align="left" eyebrow="Требования" title="Кого подключаем к системе" />
                <div className="mt-8 grid gap-3">
                  {requirements.map((item) => (
                    <div key={item} className="flex items-start gap-3 rounded-2xl border border-violet-300/14 bg-white/5 p-4 text-slate-200">
                      <UserCheck className="mt-0.5 size-5 shrink-0 text-cyan-100" aria-hidden="true" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Container>
        </section>

        <section className="section-pad">
          <Container>
            <SectionHeading eyebrow="Отбор" title="Этапы подключения" />
            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {stages.map((stage, index) => (
                <article key={stage} className="glass-soft rounded-[22px] p-5">
                  <div className="mb-5 grid size-12 place-items-center rounded-2xl brand-gradient font-semibold text-white">{index + 1}</div>
                  <p className="text-lg font-semibold text-white">{stage}</p>
                </article>
              ))}
            </div>
          </Container>
        </section>

        <section className="pb-24">
          <Container>
            <div className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:items-start">
              <div className="sticky top-28 hidden rounded-[28px] border border-violet-300/16 bg-white/5 p-6 lg:block">
                <FileCheck2 className="mb-5 size-9 text-cyan-100" aria-hidden="true" />
                <h2 className="text-2xl font-semibold text-white">Анкета помогает понять совпадение</h2>
                <p className="mt-4 leading-7 text-slate-300">
                  Мы не обещаем постоянный поток учеников. Заявки зависят от спроса, расписания, предмета и результатов отбора.
                </p>
                <ListChecks className="mt-8 size-9 text-violet-200" aria-hidden="true" />
              </div>
              <TutorApplicationForm />
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
