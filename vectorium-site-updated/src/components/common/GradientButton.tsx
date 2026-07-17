import type { ButtonHTMLAttributes, MouseEventHandler, ReactNode } from "react";
import Link from "next/link";

type GradientButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  className?: string;
  href?: string;
  variant?: "primary" | "secondary";
};

export function GradientButton({
  children,
  className = "",
  href,
  variant = "primary",
  ...buttonProps
}: GradientButtonProps) {
  const classes =
    variant === "primary"
      ? `inline-flex min-h-12 items-center justify-center rounded-[18px] brand-gradient px-6 py-3 text-sm font-semibold text-white cta-glow transition hover:-translate-y-0.5 hover:shadow-[0_18px_45px_rgba(79,70,229,0.45)] focus-visible:outline-cyan-300 disabled:pointer-events-none disabled:opacity-60 ${className}`
      : `inline-flex min-h-12 items-center justify-center rounded-[18px] border border-violet-300/24 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:border-cyan-300/45 hover:bg-white/8 disabled:pointer-events-none disabled:opacity-60 ${className}`;

  if (href) {
    const linkOnClick = buttonProps.onClick as MouseEventHandler<HTMLAnchorElement> | undefined;

    return (
      <Link href={href} className={classes} onClick={linkOnClick}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...buttonProps}>
      {children}
    </button>
  );
}
