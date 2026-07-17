"use client";

import Link from "next/link";
import { X } from "lucide-react";
import { GradientButton } from "@/components/common/GradientButton";

const navItems = [
  { href: "/#how", label: "Как всё работает" },
  { href: "/#subjects", label: "Направления" },
  { href: "/#tutors", label: "Преподаватели" },
  { href: "/#prices", label: "Цены" },
  { href: "/#faq", label: "Вопросы" }
] as const;

type MobileMenuProps = {
  isOpen: boolean;
  onClose: () => void;
  ctaHref?: string;
  ctaLabel?: string;
};

export function MobileMenu({ isOpen, onClose, ctaHref = "/#student-form", ctaLabel = "Подобрать репетитора" }: MobileMenuProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xl lg:hidden" role="dialog" aria-modal="true" aria-label="Мобильное меню">
      <div className="absolute inset-x-4 top-4 rounded-[26px] border border-violet-300/20 bg-[#080d21]/95 p-5 shadow-2xl">
        <div className="flex items-center justify-between gap-4">
          <p className="text-sm font-semibold uppercase text-slate-200">Меню</p>
          <button
            type="button"
            className="grid size-11 place-items-center rounded-full border border-violet-300/20 bg-white/5 text-white"
            onClick={onClose}
            aria-label="Закрыть меню"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>
        <nav className="mt-6 grid gap-2" aria-label="Мобильная навигация">
          {navItems.map((item) => (
            <Link
              key={item.href}
              className="rounded-2xl px-4 py-3 text-base font-medium text-slate-100 transition hover:bg-white/6"
              href={item.href}
              onClick={onClose}
            >
              {item.label}
            </Link>
          ))}
          <Link className="rounded-2xl px-4 py-3 text-base font-medium text-cyan-100 transition hover:bg-white/6" href="/tutors" onClick={onClose}>
            Репетиторам
          </Link>
        </nav>
        <GradientButton href={ctaHref} className="mt-5 w-full" onClick={onClose}>
          {ctaLabel}
        </GradientButton>
      </div>
    </div>
  );
}
