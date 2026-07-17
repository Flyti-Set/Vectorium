"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu } from "lucide-react";
import { usePathname } from "next/navigation";
import { Container } from "@/components/common/Container";
import { GradientButton } from "@/components/common/GradientButton";
import { Logo } from "@/components/common/Logo";
import { MobileMenu } from "@/components/MobileMenu";

const navItems = [
  { href: "/#how", label: "Как всё работает" },
  { href: "/#subjects", label: "Направления" },
  { href: "/#tutors", label: "Преподаватели" },
  { href: "/#prices", label: "Цены" },
  { href: "/#faq", label: "Вопросы" }
] as const;

export function Header() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const isTutorsPage = pathname.startsWith("/tutors");
  const ctaHref = isTutorsPage ? "/tutors#tutor-form" : "/#student-form";
  const ctaLabel = isTutorsPage ? "Подать заявку" : "Подобрать репетитора";

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition ${
          isScrolled ? "border-b border-violet-300/12 bg-[#050816]/86 shadow-2xl shadow-black/20 backdrop-blur-xl" : "bg-transparent"
        }`}
      >
        <Container className="relative flex h-20 items-center justify-between gap-4 pr-20 lg:pr-8">
          <Logo priority />
          <nav className="hidden items-center gap-7 text-sm font-medium text-slate-300 lg:flex" aria-label="Основная навигация">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} className="transition hover:text-white">
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="hidden items-center gap-4 lg:flex">
            <Link href="/tutors" className="text-sm font-semibold text-cyan-100 transition hover:text-white">
              Репетиторам
            </Link>
            <GradientButton href={ctaHref}>{ctaLabel}</GradientButton>
          </div>
          <button
            type="button"
            className="fixed top-5 z-[60] grid size-11 place-items-center rounded-full border border-cyan-200/45 bg-[#0a1026] text-white shadow-[0_0_30px_rgba(34,211,238,0.28)] backdrop-blur lg:hidden"
            style={{ right: "1rem" }}
            onClick={() => setIsMenuOpen(true)}
            aria-label="Открыть меню"
            aria-expanded={isMenuOpen}
          >
            <Menu className="size-5" aria-hidden="true" />
          </button>
        </Container>
      </header>
      <MobileMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} ctaHref={ctaHref} ctaLabel={ctaLabel} />
    </>
  );
}
