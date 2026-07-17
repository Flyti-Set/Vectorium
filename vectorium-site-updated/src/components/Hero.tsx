"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, BadgeCheck, ClipboardCheck, FileText, ShieldCheck, Target } from "lucide-react";
import Image from "next/image";
import { Container } from "@/components/common/Container";
import { GradientButton } from "@/components/common/GradientButton";

const benefits = [
  "проверенные преподаватели",
  "индивидуальный план обучения",
  "домашние задания и проверка",
  "отчёты о прогрессе",
  "бесплатная замена преподавателя"
] as const;

const floatingCards = [
  { label: "Диагностика", icon: BadgeCheck },
  { label: "План обучения", icon: FileText },
  { label: "Контроль прогресса", icon: ClipboardCheck }
] as const;

export function Hero() {
  const reducedMotion = useReducedMotion();

  return (
    <section className="relative isolate pt-28 sm:pt-32 lg:pt-24" aria-labelledby="hero-title">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_70%_20%,rgba(34,211,238,0.14),transparent_28rem)]" aria-hidden="true" />
      <Container className="grid items-center gap-10 pb-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-8 lg:pb-8">
        <div>
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={reducedMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
          >
            <p className="mb-5 inline-flex rounded-full border border-cyan-300/24 bg-cyan-300/8 px-4 py-2 text-sm font-semibold text-cyan-100">
              Первое диагностическое занятие — скидка 50%
            </p>
            <h1 id="hero-title" className="max-w-[22rem] break-words text-4xl font-semibold leading-tight text-white sm:max-w-4xl sm:text-6xl lg:text-6xl">
              Онлайн-репетитор, подобранный <span className="block text-gradient sm:inline">под цель ученика</span>
            </h1>
            <p className="mt-6 max-w-[21.5rem] break-words text-base leading-8 text-slate-300 sm:max-w-2xl sm:text-xl">
              Математика и информатика для 5-11 классов. Подготовка к ОГЭ и ЕГЭ, устранение пробелов и повышение успеваемости.
            </p>
          </motion.div>

          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {benefits.map((benefit) => (
              <li key={benefit} className="flex items-start gap-3 text-sm text-slate-200">
                <ShieldCheck className="mt-0.5 size-5 shrink-0 text-cyan-200" aria-hidden="true" />
                <span>{benefit}</span>
              </li>
            ))}
          </ul>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <GradientButton href="#student-form">
              Подобрать репетитора
              <ArrowRight className="ml-2 size-4" aria-hidden="true" />
            </GradientButton>
            <GradientButton href="#prices" variant="secondary">
              Посмотреть цены
            </GradientButton>
          </div>
        </div>

        <motion.div
          className="orbit-shell mx-auto w-full max-w-[26rem] lg:max-w-[24rem]"
          initial={reducedMotion ? false : { opacity: 0, scale: 0.96 }}
          animate={reducedMotion ? undefined : { opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.12, ease: "easeOut" }}
          aria-hidden="true"
        >
          <div className="relative aspect-square rounded-full p-8">
            <div className="hero-sphere absolute inset-[13%] rounded-full" />
            <div className="absolute inset-[24%] grid place-items-center rounded-full border border-cyan-200/30 bg-black/20 shadow-[0_0_52px_rgba(34,211,238,0.18)]">
              <Image src="/images/logo-192.png" alt="" width={172} height={172} className="size-36 rounded-full object-cover opacity-95 sm:size-44" />
            </div>
            <div className="absolute left-[7%] top-[21%] text-5xl font-semibold text-white/10">∑</div>
            <div className="absolute bottom-[16%] right-[10%] text-4xl font-semibold text-cyan-200/12">{"{ }"}</div>
            <div className="absolute right-[16%] top-[11%] grid size-12 place-items-center rounded-full border border-cyan-200/24 bg-cyan-300/10 text-cyan-100 shadow-[0_0_26px_rgba(34,211,238,0.24)]">
              <Target className="size-5" />
            </div>
            <div className="absolute bottom-[12%] left-[10%] size-5 rounded-full border border-violet-200/40 bg-violet-400/70 shadow-[0_0_24px_rgba(139,92,246,0.7)]" />
            <div className="absolute inset-x-0 bottom-0 grid gap-3 sm:grid-cols-3">
              {floatingCards.map(({ label, icon: Icon }) => (
                <div key={label} className="glass-soft rounded-[22px] p-3 text-center text-xs font-semibold text-slate-100">
                  <Icon className="mx-auto mb-2 size-5 text-cyan-100" />
                  {label}
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
