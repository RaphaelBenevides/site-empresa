import type { Metadata } from "next";
import Link from "next/link";
import { HelpPageLayout } from "@/components/layout/HelpPageLayout";
import { categoryDefs } from "@/lib/data/categories";

export const metadata: Metadata = {
  title: "Nossa Curadoria",
  description: "Como a ZippyWall seleciona e desenvolve as estampas exclusivas do catálogo.",
};

export default function CuradoriaPage() {
  return (
    <HelpPageLayout
      crumbs={[{ label: "Início", href: "/" }, { label: "Nossa Curadoria" }]}
      eyebrow="Institucional"
      title="Nossa Curadoria"
    >
      <p className="text-[15px] text-ink/70 leading-relaxed mb-4">
        Cada estampa que entra no catálogo da ZippyWall passa por um processo de
        curadoria próprio, pensado para garantir que o que chega até você tenha
        identidade — não apenas um padrão repetido de catálogo genérico.
      </p>
      <p className="text-[15px] text-ink/70 leading-relaxed mb-10">
        Organizamos as coleções por ambiente e estilo, justamente para facilitar a
        escolha de quem está decorando: floral, linha pássaros, linha praia, linha
        folhas, linha linho, infantil, abstratos e diversos — cada linha desenvolvida
        com uma proposta visual coerente, do tom de cor ao nível de textura.
      </p>

      <div className="flex flex-wrap gap-2 mb-10">
        {categoryDefs.map((c) => (
          <Link
            key={c.slug}
            href={`/categoria/${c.slug}`}
            className="text-[13px] border border-ink/15 rounded-full px-3.5 py-1.5 text-ink/70 hover:border-navy hover:text-navy transition-colors"
          >
            {c.name}
          </Link>
        ))}
      </div>

      <div className="space-y-6">
        <div>
          <p className="font-display text-[16px] text-ink mb-1.5">Design com propósito</p>
          <p className="text-[14px] text-ink/60 leading-relaxed">
            Antes de qualquer estampa entrar em produção, avaliamos como ela se comporta
            em diferentes ambientes — escala do padrão, contraste de cor e como fica
            aplicada em paredes grandes ou pequenas.
          </p>
        </div>
        <div>
          <p className="font-display text-[16px] text-ink mb-1.5">Qualidade de fabricação própria</p>
          <p className="text-[14px] text-ink/60 leading-relaxed">
            Como produzimos nosso próprio papel, a curadoria não para no design: também
            testamos textura, acabamento fosco e resistência de cada coleção antes de
            disponibilizá-la no catálogo.
          </p>
        </div>
        <div>
          <p className="font-display text-[16px] text-ink mb-1.5">Coleções em constante renovação</p>
          <p className="text-[14px] text-ink/60 leading-relaxed">
            Novas estampas entram periodicamente, sempre respeitando a mesma exigência de
            qualidade e identidade visual que define a ZippyWall.
          </p>
        </div>
      </div>
    </HelpPageLayout>
  );
}
