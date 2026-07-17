import type { Metadata } from "next";
import { Container } from "@/components/common/Container";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

export const metadata: Metadata = {
  title: "Политика конфиденциальности",
  description: "Шаблон политики конфиденциальности сервиса Векториум."
};

export default function PrivacyPage() {
  return (
    <>
      <Header />
      <main className="pt-32">
        <Container className="pb-24">
          <article className="glass mx-auto max-w-4xl rounded-[28px] p-6 sm:p-10">
            <p className="rounded-2xl border border-cyan-200/18 bg-cyan-300/8 p-4 text-sm leading-6 text-cyan-50">
              Перед публикацией документ необходимо проверить и заполнить вместе с юристом или ответственным лицом.
            </p>
            <h1 className="mt-8 text-4xl font-semibold text-white">Политика конфиденциальности</h1>
            <div className="mt-8 space-y-7 leading-7 text-slate-300">
              <section>
                <h2 className="text-xl font-semibold text-white">1. Общие положения</h2>
                <p className="mt-3">
                  Настоящий шаблон описывает порядок обработки персональных данных пользователей сайта сервиса «Векториум». Оператор: [Название ИП],
                  [ИНН], [ОГРНИП].
                </p>
              </section>
              <section>
                <h2 className="text-xl font-semibold text-white">2. Какие данные могут обрабатываться</h2>
                <p className="mt-3">
                  Имя, контактные данные, класс ученика, предмет, цель обучения, комментарии к заявке, а также данные, указанные преподавателем в анкете.
                </p>
              </section>
              <section>
                <h2 className="text-xl font-semibold text-white">3. Цели обработки</h2>
                <p className="mt-3">
                  Обработка выполняется для связи с пользователем, подбора преподавателя, рассмотрения анкет преподавателей, организации занятий и исполнения
                  договорённостей.
                </p>
              </section>
              <section>
                <h2 className="text-xl font-semibold text-white">4. Хранение и защита</h2>
                <p className="mt-3">
                  Данные должны храниться с применением организационных и технических мер защиты. Конкретный порядок хранения и сроки необходимо заполнить перед
                  публикацией.
                </p>
              </section>
              <section>
                <h2 className="text-xl font-semibold text-white">5. Контакты</h2>
                <p className="mt-3">Для вопросов по обработке персональных данных используйте: [Электронная почта], [Telegram].</p>
              </section>
            </div>
          </article>
        </Container>
      </main>
      <Footer />
    </>
  );
}
