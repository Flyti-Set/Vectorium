import type { Metadata } from "next";
import { Container } from "@/components/common/Container";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

export const metadata: Metadata = {
  title: "Согласие на обработку персональных данных",
  description: "Шаблон согласия на обработку персональных данных для сервиса Векториум."
};

export default function ConsentPage() {
  return (
    <>
      <Header />
      <main className="pt-32">
        <Container className="pb-24">
          <article className="glass mx-auto max-w-4xl rounded-[28px] p-6 sm:p-10">
            <p className="rounded-2xl border border-cyan-200/18 bg-cyan-300/8 p-4 text-sm leading-6 text-cyan-50">
              Перед публикацией документ необходимо проверить и заполнить вместе с юристом или ответственным лицом.
            </p>
            <h1 className="mt-8 text-4xl font-semibold text-white">Согласие на обработку персональных данных</h1>
            <div className="mt-8 space-y-7 leading-7 text-slate-300">
              <section>
                <h2 className="text-xl font-semibold text-white">1. Состав данных</h2>
                <p className="mt-3">
                  Пользователь даёт согласие на обработку данных, которые он указывает в формах сайта: имя, контакт, сведения об обучении или анкете
                  преподавателя, комментарии и иные добровольно предоставленные сведения.
                </p>
              </section>
              <section>
                <h2 className="text-xl font-semibold text-white">2. Цели обработки</h2>
                <p className="mt-3">
                  Связь с пользователем, обработка заявки, подбор преподавателя, рассмотрение анкеты преподавателя и организационное сопровождение.
                </p>
              </section>
              <section>
                <h2 className="text-xl font-semibold text-white">3. Срок действия согласия</h2>
                <p className="mt-3">
                  Срок действия, порядок отзыва согласия и контакты оператора необходимо уточнить и заполнить перед публикацией сайта.
                </p>
              </section>
              <section>
                <h2 className="text-xl font-semibold text-white">4. Оператор</h2>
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
