import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Header } from "./Header";
import { Footer } from "./Footer";

interface Crumb {
  label: string;
  href?: string;
}

export function HelpPageLayout({
  crumbs,
  eyebrow,
  title,
  children,
}: {
  crumbs: Crumb[];
  eyebrow: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <Header />
      <main>
        <div className="max-w-content mx-auto px-6 py-10">
          <div className="flex flex-wrap items-center gap-1.5 text-[13px] text-ink/50 mb-8">
            {crumbs.map((c, i) => (
              <span key={c.label} className="flex items-center gap-1.5">
                {i > 0 && <ChevronRight size={13} />}
                {c.href ? (
                  <Link href={c.href} className="hover:text-navy transition-colors">
                    {c.label}
                  </Link>
                ) : (
                  <span className="text-ink/70">{c.label}</span>
                )}
              </span>
            ))}
          </div>

          <p className="text-[17px] uppercase tracking-widest2 text-gold mb-3">{eyebrow}</p>
          <h1 className="font-display text-[32px] leading-tight text-ink mb-8 max-w-xl">
            {title}
          </h1>

          <div className="max-w-2xl pb-20">{children}</div>
        </div>
      </main>
      <Footer />
    </>
  );
}
