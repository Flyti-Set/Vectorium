import Link from "next/link";
import type { Metadata } from "next";
import { MessageCircle } from "lucide-react";
import { Container } from "@/components/common/Container";
import { GradientButton } from "@/components/common/GradientButton";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

export const metadata: Metadata = {
  title: "Заявка отправлена",
  description: "Спасибо за заявку в Векториум."
};

export default function ThankYouPage() {
  return (
    <>
      <Header />
      <main className="min-h-[72vh] pt-32">
        <Container className="pb-24 pt-10">
          <div className="orbit-shell mx-auto max-w-3xl text-center">
            <div className="glass rounded-[28px] p-8 sm:p-12">
              <div className="hero-sphere mx-auto mb-8 grid size-28 place-items-center rounded-full text-5xl font-semibold text-white">V</div>
              <h1 className="text-4xl font-semibold text-white sm:text-5xl">Заявка отправлена</h1>
              <p className="mx-auto mt-5 max-w-xl text-lg leading-8 text-slate-300">
                Спасибо! Мы получили ваши данные и свяжемся с вами после обработки заявки.
              </p>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <GradientButton href="/">Вернуться на главную</GradientButton>
                <Link
                  href="https://t.me/"
                  className="inline-flex min-h-12 items-center justify-center rounded-[18px] border border-violet-300/24 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:border-cyan-300/45 hover:bg-white/8"
                >
                  <MessageCircle className="mr-2 size-4" aria-hidden="true" />
                  Написать в Telegram
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
