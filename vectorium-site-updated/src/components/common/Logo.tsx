import Image from "next/image";
import Link from "next/link";

type LogoProps = {
  priority?: boolean;
  href?: string;
};

export function Logo({ priority = false, href = "/" }: LogoProps) {
  return (
    <Link className="flex min-w-0 items-center gap-3" href={href} aria-label="Векториум, на главную">
      <span className="relative grid size-12 shrink-0 place-items-center overflow-hidden rounded-full border border-violet-300/25 bg-slate-950 shadow-[0_0_32px_rgba(79,70,229,0.35)]">
        <Image
          src="/images/logo-96.png"
          alt=""
          width={48}
          height={48}
          priority={priority}
          className="size-full object-cover"
          aria-hidden="true"
        />
      </span>
      <span className="min-w-0">
        <span className="block truncate text-lg font-semibold text-white sm:text-xl">ВЕКТОРИУМ</span>
        <span className="block truncate text-[0.64rem] font-medium uppercase text-slate-300">Онлайн-репетиторы</span>
      </span>
    </Link>
  );
}
