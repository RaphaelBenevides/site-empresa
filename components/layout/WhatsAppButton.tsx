"use client";

import { useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { MessageCircle, X, ChevronLeft, Send } from "lucide-react";
import { products } from "@/lib/data/products";

// Número no formato internacional: 55 (Brasil) + DDD + número, sem espaços ou símbolos
const PHONE_NUMBER = "5511964201136";

export function buildWhatsAppLink(message: string) {
  return `https://wa.me/${PHONE_NUMBER}?text=${encodeURIComponent(message)}`;
}

// Perguntas rápidas do chat — propositalmente diferentes da FAQ do site.
// A FAQ (components/home/FAQ.tsx) cobre dúvidas sobre o produto em si
// (cola, rolo, vinil, textura, limpeza, o que dá pra personalizar no painel
// sob medida...), que a pessoa lê com calma enquanto avalia a compra. Aqui o
// momento é outro: quem abre o WhatsApp já gostou e está decidindo se compra
// agora, então as perguntas são sobre entrega, troca, garantia, escolha do
// formato (folhas x painel sob medida) e as contas da compra — a última
// dúvida antes de fechar.
interface QuickQuestion {
  question: string;
  answer: string;
}

const whatsappQuickQuestions: QuickQuestion[] = [
  {
    question: "Qual a diferença entre as folhas e o painel sob medida?",
    answer:
      "O material é o mesmo, o que muda é o formato. As folhas têm 30x47 cm e você escolhe a quantidade em unidades no anúncio: cada unidade traz 6 folhas e cobre aproximadamente 1 m². O painel sob medida é feito no tamanho da sua parede e vem em faixas numeradas (Parte 1, Parte 2…) que se encaixam na instalação — ideal para paredes grandes.",
  },
  {
    question: "Como calculo a metragem do painel sob medida?",
    answer:
      "É só informar a largura e a altura da parede que você vai revestir na calculadora da página do painel. O site mostra a metragem e quantas faixas (partes) você vai precisar.",
  },
  {
    question: "Como calculo quantas unidades eu preciso?",
    answer:
      "Cada unidade do anúncio traz 6 folhas e cobre aproximadamente 1 m² (2 unidades = 12 folhas ≈ 2 m², e assim por diante). Meça a área do seu projeto em m² e sempre compre uma quantidade de segurança: recomendamos cerca de 30% a mais (por exemplo, pra 10 m², escolha 13 unidades) pra cobrir recortes, ajustes e possíveis perdas.",
  },
  {
    question: "Posso colocar em área molhada?",
    answer:
      "O papel é resistente à água, como respingos e umidade leve, mas não é à prova d'água. Então ele funciona bem em ambientes úmidos, desde que não fique em contato direto e contínuo com muita água. Vale para as folhas e para o painel sob medida.",
  },
  {
    question: "Qual o prazo de entrega?",
    answer:
      "O prazo é calculado pelo Mercado Livre de acordo com o seu CEP — ele aparece automaticamente na página do produto antes de você finalizar a compra, e também no checkout.",
  },
  {
    question: "Como funciona a garantia?",
    answer:
      "Oferecemos garantia própria de 30 dias contra defeito de fabricação (impressão, textura ou corte), além da proteção ao comprador do Mercado Livre, que cobre desde o não recebimento até divergências no pedido.",
  },
  {
    question: "Posso trocar ou devolver se não gostar?",
    answer:
      "Sim. Como a compra é feita no Mercado Livre, você tem direito de arrependimento dentro do prazo da própria plataforma, além da nossa garantia de 30 dias contra defeito de fabricação.",
  },
  {
    question: "Preciso de ajuda pra aplicar o papel?",
    answer:
      "É bem simples: prepare a parede, descole a película protetora de cada folha, cole alisando com um pano ou espátula e finalize pressionando as bordas. O passo a passo em imagens também está na página de cada produto, no ícone de lupa.",
  },
];

// Botão flutuante com mini-chat: dá boas-vindas, mostra as dúvidas mais
// comuns como opções clicáveis e responde na hora — sem precisar de nenhum
// serviço pago. No final, sempre oferece o caminho pra falar com um
// atendente de verdade no WhatsApp.
export function WhatsAppButton() {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<number | null>(null);
  const pathname = usePathname();

  // Reconhece automaticamente se a pessoa está numa página de produto pelo
  // slug na URL (/produto/[slug]) — não precisa de nada extra em cada
  // página de produto, o botão já sabe o que ela está olhando.
  const productSlug = pathname?.startsWith("/produto/")
    ? pathname.split("/produto/")[1]?.split("/")[0]
    : null;
  const currentProduct = productSlug
    ? products.find((p) => p.slug === productSlug)
    : null;

  function handleClose() {
    setOpen(false);
    setSelected(null);
  }

  const greeting = currentProduct
    ? `Vimos que você está olhando o ${currentProduct.name} 👀 Posso te ajudar com alguma dúvida sobre ele?`
    : "Olá! 👋 Bem-vindo(a) à ZippyWall. Sou o assistente virtual — no que posso te ajudar?";

  const ctaMessage =
    selected !== null
      ? currentProduct
        ? `Olá! Estou vendo o produto ${currentProduct.name} e tenho uma dúvida: "${whatsappQuickQuestions[selected].question}"`
        : `Olá! Tenho uma dúvida sobre: "${whatsappQuickQuestions[selected].question}"`
      : currentProduct
      ? `Olá! Estava olhando o produto ${currentProduct.name} e gostaria de tirar uma dúvida sobre ele.`
      : "Olá! Tenho interesse nos papéis de parede da ZippyWall e gostaria de tirar algumas dúvidas.";

  return (
    <>
      {open && (
        <div className="fixed bottom-28 right-4 sm:right-6 z-50 flex w-[340px] max-w-[calc(100vw-2rem)] max-h-[70vh] flex-col overflow-hidden rounded-2xl border hairline bg-paper shadow-2xl">
          {/* Cabeçalho */}
          <div className="flex items-center justify-between bg-[#25D366] px-4 py-3.5">
            <div>
              <p className="font-display text-[17px] leading-tight text-white">ZippyWall</p>
              <p className="text-[13px] text-white/80">Normalmente responde em minutos</p>
            </div>
            <button
              onClick={handleClose}
              aria-label="Fechar"
              className="text-white/90 transition-colors hover:text-white"
            >
              <X size={18} />
            </button>
          </div>

          {/* Corpo do chat */}
          <div className="flex-1 space-y-3 overflow-y-auto bg-[#E5DDD5] px-3 py-4">
            <div className="flex items-end gap-2">
              <span className="relative w-14 h-14 shrink-0 rounded-full bg-white shadow-sm overflow-hidden">
                <Image
                  src="/brand/mascote-zippywall-avatar.png"
                  alt="Mascote ZippyWall"
                  fill
                  className="object-cover"
                />
              </span>
              <div className="max-w-[85%] rounded-lg rounded-tl-none bg-white px-3.5 py-2.5 shadow-sm">
                <p className="text-[15px] leading-relaxed text-ink">{greeting}</p>
              </div>
            </div>

            {selected === null ? (
              <div className="space-y-2">
                {whatsappQuickQuestions.map((item, i) => (
                  <button
                    key={item.question}
                    onClick={() => setSelected(i)}
                    className="block w-full rounded-lg bg-white px-3.5 py-2.5 text-left text-[15px] text-ink/80 shadow-sm transition-colors hover:bg-mist"
                  >
                    {item.question}
                  </button>
                ))}
              </div>
            ) : (
              <>
                <div className="ml-auto max-w-[85%] rounded-lg rounded-tr-none bg-[#DCF8C6] px-3.5 py-2.5 shadow-sm">
                  <p className="text-[15px] leading-relaxed text-ink">
                    {whatsappQuickQuestions[selected].question}
                  </p>
                </div>
                <div className="max-w-[85%] rounded-lg rounded-tl-none bg-white px-3.5 py-2.5 shadow-sm">
                  <p className="text-[15px] leading-relaxed text-ink">
                    {whatsappQuickQuestions[selected].answer}
                  </p>
                </div>
                <button
                  onClick={() => setSelected(null)}
                  className="flex items-center gap-1 pt-1 text-[13px] text-navy transition-colors hover:text-navy-deep"
                >
                  <ChevronLeft size={14} /> Ver outras perguntas
                </button>
              </>
            )}
          </div>

          {/* Chamada pra falar com um atendente de verdade */}
          <div className="border-t hairline bg-paper p-3">
            <a
              href={buildWhatsAppLink(ctaMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] py-2.5 text-[15px] font-medium text-white transition-colors hover:bg-[#1FAE58]"
            >
              <Send size={14} />
              Falar com um atendente
            </a>
          </div>
        </div>
      )}

      {/* Botão que abre/fecha o chat */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="Falar no WhatsApp"
        className="fixed bottom-6 right-4 sm:right-6 z-50 flex items-center gap-2.5 rounded-full bg-[#25D366] py-4 pl-5 pr-6 text-white shadow-lg transition-colors hover:bg-[#1FAE58]"
      >
        <span className="relative flex h-3.5 w-3.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-75" />
          <span className="relative inline-flex h-3.5 w-3.5 rounded-full bg-white" />
        </span>
        <MessageCircle size={26} strokeWidth={2} />
        <span className="text-[17px] font-semibold tracking-wide">WhatsApp</span>
      </button>
    </>
  );
}

// Link contextual pra usar dentro da página de um produto específico —
// abre direto o WhatsApp real, já com o nome do produto na mensagem.
export function WhatsAppInlineLink({ productName }: { productName: string }) {
  const link = buildWhatsAppLink(
    `Olá! Tenho interesse no papel de parede ${productName} e gostaria de tirar algumas dúvidas.`
  );

  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 text-[16px] text-ink/55 transition-colors hover:text-forest"
    >
      <MessageCircle size={15} strokeWidth={1.75} />
      Tirar dúvidas sobre este produto no WhatsApp
    </a>
  );
}
