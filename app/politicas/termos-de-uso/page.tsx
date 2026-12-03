import type { Metadata } from "next";
import { HelpPageLayout } from "@/components/layout/HelpPageLayout";

export const metadata: Metadata = {
  title: "Termos de Uso",
  description: "Condições de uso do site e do catálogo ZippyWall.",
};

export default function TermosDeUsoPage() {
  return (
    <HelpPageLayout
      crumbs={[
        { label: "Início", href: "/" },
        { label: "Termos de Uso" },
      ]}
      eyebrow="Políticas"
      title="Termos de Uso"
    >
      <div className="space-y-6 text-[14px] text-ink/65 leading-relaxed">
        <div>
          <p className="font-display text-[16px] text-ink mb-1.5">1. Natureza do site</p>
          <p>
            O site zippywall.com.br funciona como uma vitrine digital de produtos. As
            informações aqui (estampas, descrições, medidas e imagens) têm caráter
            informativo para apresentar o catálogo ZippyWall. A compra dos produtos é
            realizada exclusivamente através do Mercado Livre, e está
            sujeita aos termos de uso e às políticas da plataforma.
          </p>
        </div>

        <div>
          <p className="font-display text-[16px] text-ink mb-1.5">
            2. Propriedade intelectual
          </p>
          <p>
            As estampas, imagens, textos e a identidade visual da ZippyWall são de
            propriedade da marca e não podem ser reproduzidos, copiados ou utilizados
            comercialmente sem autorização prévia.
          </p>
        </div>

        <div>
          <p className="font-display text-[16px] text-ink mb-1.5">3. Uso do site</p>
          <p>
            Ao navegar pelo site, você concorda em não utilizá-lo de forma que possa
            danificar, sobrecarregar ou prejudicar seu funcionamento, nem para fins
            ilícitos.
          </p>
        </div>

        <div>
          <p className="font-display text-[16px] text-ink mb-1.5">
            4. Precisão das informações
          </p>
          <p>
            Fazemos o possível para manter descrições e imagens atualizadas, mas
            pequenas variações entre a foto e o produto físico podem ocorrer. Em caso de
            dúvida sobre uma característica específica, fale com a gente antes de
            comprar.
          </p>
        </div>

        <div>
          <p className="font-display text-[16px] text-ink mb-1.5">
            5. Alterações destes termos
          </p>
          <p>
            Estes termos podem ser atualizados periodicamente. Recomendamos revisitar
            esta página de tempos em tempos.
          </p>
        </div>

        <p className="text-[12px] text-ink/40 pt-4 border-t hairline">
          Este texto é um modelo geral e não substitui uma revisão jurídica. Recomendamos
          que a versão final publicada seja validada por um advogado antes de entrar no
          ar oficialmente.
        </p>
      </div>
    </HelpPageLayout>
  );
}
