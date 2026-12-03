import type { Metadata } from "next";
import { HelpPageLayout } from "@/components/layout/HelpPageLayout";

export const metadata: Metadata = {
  title: "Política de Privacidade",
  description: "Como a ZippyWall trata os dados de quem visita o site.",
};

export default function PrivacidadePage() {
  return (
    <HelpPageLayout
      crumbs={[
        { label: "Início", href: "/" },
        { label: "Política de Privacidade" },
      ]}
      eyebrow="Políticas"
      title="Política de Privacidade"
    >
      <div className="space-y-6 text-[14px] text-ink/65 leading-relaxed">
        <div>
          <p className="font-display text-[16px] text-ink mb-1.5">O que este site é</p>
          <p>
            A ZippyWall (zippywall.com.br) é um catálogo digital — uma vitrine de
            produtos. Não processamos pagamentos, não temos carrinho de compras e não
            armazenamos dados de cartão: a compra é sempre concluída no site oficial do
            Mercado Livre.
          </p>
        </div>

        <div>
          <p className="font-display text-[16px] text-ink mb-1.5">
            Quais dados coletamos
          </p>
          <p>
            Ao navegar pelo site, podemos coletar informações básicas de uso (como
            páginas visitadas e interações) para entender o comportamento de navegação e
            melhorar o catálogo. Também podemos utilizar cookies para funcionalidades
            simples, como lembrar seus favoritos durante a visita.
          </p>
        </div>

        <div>
          <p className="font-display text-[16px] text-ink mb-1.5">
            Dados fornecidos ao marketplace
          </p>
          <p>
            Ao clicar em “Comprar” e seguir para o Mercado Livre, qualquer
            dado pessoal, de pagamento ou de entrega que você fornecer passa a ser
            tratado diretamente pela política de privacidade daquela plataforma, que é
            independente da ZippyWall.
          </p>
        </div>

        <div>
          <p className="font-display text-[16px] text-ink mb-1.5">
            Compartilhamento de dados
          </p>
          <p>
            Não vendemos nem compartilhamos dados de navegação com terceiros para fins
            de publicidade fora do necessário para o funcionamento do site.
          </p>
        </div>

        <div>
          <p className="font-display text-[16px] text-ink mb-1.5">Fale conosco</p>
          <p>
            Dúvidas sobre privacidade podem ser enviadas para{" "}
            <a
              href="mailto:comercial@zippywall.com.br"
              className="text-navy hover:text-navy-deep transition-colors"
            >
              comercial@zippywall.com.br
            </a>
            .
          </p>
        </div>

        <p className="text-[12px] text-ink/40 pt-4 border-t hairline">
          Este texto é um modelo geral e não substitui uma revisão jurídica. Recomendamos
          que a versão final publicada seja validada por um advogado especializado em
          LGPD antes de entrar no ar oficialmente.
        </p>
      </div>
    </HelpPageLayout>
  );
}
