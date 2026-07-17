import Link from "next/link";
import { Mail, MessageCircle } from "lucide-react";
import { Container } from "@/components/common/Container";
import { Logo } from "@/components/common/Logo";
import { companyInfo, hasLegalDetails, hasPublicContacts } from "@/data/company";

const year = new Date().getFullYear();

const navLinks = [
  { href: "/#how", label: "Как всё работает" },
  { href: "/#subjects", label: "Направления" },
  { href: "/#prices", label: "Цены" },
  { href: "/#faq", label: "Вопросы" },
  { href: "/tutors", label: "Репетиторам" }
] as const;

const legalLinks = [
  { href: "/privacy", label: "Политика конфиденциальности" },
  { href: "/consent", label: "Согласие на обработку персональных данных" },
  { href: "/terms", label: "Условия оказания услуг" }
] as const;

export function Footer() {
  return (
    <footer className="border-t border-violet-300/12 bg-[#040714]/88 py-12">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr_0.85fr_1fr]">
          <div>
            <Logo />
            <p className="mt-5 max-w-sm leading-7 text-slate-400">
              Онлайн-подбор преподавателей по математике и информатике для учеников 5-11 классов.
            </p>
          </div>
          <div>
            <h2 className="text-sm font-semibold text-white">Навигация</h2>
            <nav className="mt-4 grid gap-3 text-sm text-slate-400" aria-label="Навигация в подвале">
              {navLinks.map((link) => (
                <Link key={link.href} href={link.href} className="transition hover:text-white">
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
          <div>
            <h2 className="text-sm font-semibold text-white">Документы</h2>
            <nav className="mt-4 grid gap-3 text-sm text-slate-400" aria-label="Юридические страницы">
              {legalLinks.map((link) => (
                <Link key={link.href} href={link.href} className="transition hover:text-white">
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
          <div>
            <h2 className="text-sm font-semibold text-white">Контакты и реквизиты</h2>
            <div className="mt-4 grid gap-3 text-sm text-slate-400">
              {hasPublicContacts ? (
                <>
                  {companyInfo.telegramUrl || companyInfo.telegramLabel ? (
                    <p className="flex gap-2">
                      <MessageCircle className="size-4 text-cyan-100" aria-hidden="true" />
                      {companyInfo.telegramUrl ? (
                        <Link className="transition hover:text-white" href={companyInfo.telegramUrl}>
                          {companyInfo.telegramLabel || "Telegram"}
                        </Link>
                      ) : (
                        <span>{companyInfo.telegramLabel}</span>
                      )}
                    </p>
                  ) : null}
                  {companyInfo.email ? (
                    <p className="flex gap-2">
                      <Mail className="size-4 text-cyan-100" aria-hidden="true" />
                      <Link className="transition hover:text-white" href={`mailto:${companyInfo.email}`}>
                        {companyInfo.email}
                      </Link>
                    </p>
                  ) : null}
                </>
              ) : (
                <p className="leading-6 text-amber-100/90">Контакты нужно заполнить перед публикацией сайта.</p>
              )}

              {hasLegalDetails ? (
                <>
                  <p>{companyInfo.legalName}</p>
                  <p>ИНН {companyInfo.inn}</p>
                  <p>ОГРНИП {companyInfo.ogrnip}</p>
                </>
              ) : (
                <p className="leading-6 text-slate-500">Реквизиты будут опубликованы после юридической проверки документов.</p>
              )}
            </div>
          </div>
        </div>
        <p className="mt-10 border-t border-violet-300/12 pt-6 text-sm text-slate-500">© {year} {companyInfo.publicName}. Все права защищены.</p>
      </Container>
    </footer>
  );
}
