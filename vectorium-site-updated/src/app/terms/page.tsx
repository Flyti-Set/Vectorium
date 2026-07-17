import type { Metadata } from "next";
import { Container } from "@/components/common/Container";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

export const metadata: Metadata = {
  title: "Условия оказания услуг",
  description: "Шаблон условий оказания услуг сервиса Векториум."
};

export default function TermsPage() {
  return (
    <>
      <Header />
      <main className="pt-32">
        <Container className="pb-24">
          <article className="glass mx-auto max-w-4xl rounded-[28px] p-6 sm:p-10">
            <p className="rounded-2xl border border-cyan-200/18 bg-cyan-300/8 p-4 text-sm leading-6 text-cyan-50">
              Перед публикацией документ необходимо проверить и заполнить вместе с юристом или ответственным лицом.
            </p>
            <h1 className="mt-8 text-4xl font-semibold text-white">Условия оказания услуг</h1>
            <div className="mt-8 space-y-7 leading-7 text-slate-300">
              <section>
                <h2 className="text-xl font-semibold text-white">1. Предмет</h2>
                <p className="mt-3">
                  Настоящий шаблон описывает общие условия взаимодействия с сервисом «Векториум» по подбору онлайн-преподавателей и организационному
                  сопровождению занятий.
                </p>
              </section>
              <section>
                <h2 className="text-xl font-semibold text-white">2. Формат занятий</h2>
                <p className="mt-3">
                  Занятия проходят онлайн. Конкретное расписание, платформа, стоимость, порядок оплаты и переноса согласуются до начала обучения.
                </p>
              </section>
              <section>
                <h2 className="text-xl font-semibold text-white">3. Ограничение обещаний</h2>
                <p className="mt-3">
                  Сервис не обещает гарантированную сдачу экзамена, конкретный балл или неизменный результат. Прогресс зависит от исходного уровня, регулярности
                  занятий и самостоятельной работы.
                </p>
              </section>
              <section>
                <h2 className="text-xl font-semibold text-white">4. Реквизиты</h2>
                <p className="mt-3">[Название ИП], [ИНН], [ОГРНИП], [Электронная почта], [Telegram].</p>
              </section>
            </div>
          </article>
        </Container>
      </main>
      <Footer />
    </>
  );
}
