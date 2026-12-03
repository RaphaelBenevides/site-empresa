"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface FaqItem {
  question: string;
  answer: string;
}

// Dois formatos de produto: folhas de 30x47 cm (vendidas por unidade de 6 folhas) e
// painéis sob medida em faixas numeradas, para paredes grandes. O material é
// o mesmo nos dois, então as respostas sobre cola, vinil, textura, acabamento,
// água e limpeza valem para ambos.
export const faqItems: FaqItem[] = [
  {
    question: "Quais tamanhos e formatos o ZippyWall tem?",
    answer:
      "Temos dois formatos. As folhas de 30x47 cm são vendidas por unidade no anúncio do marketplace: cada unidade traz 6 folhas e cobre aproximadamente 1 m², e você escolhe quantas unidades quer, de pequenos detalhes a projetos maiores. Já o painel sob medida é feito no tamanho da sua parede e vem em faixas numeradas (Parte 1, Parte 2, Parte 3…) que se encaixam na instalação — ideal para paredes grandes. O material é exatamente o mesmo nos dois formatos.",
  },
  {
    question: "O produto já vem com cola?",
    answer:
      "Sim. Tanto as folhas quanto as faixas do painel sob medida já vêm com adesivo aplicado de fábrica, prontas para colar — não é necessário comprar cola ou adesivo separado.",
  },
  {
    question: "O produto vem em rolo?",
    answer:
      "No formato em folhas, não: elas são individuais, de 30x47 cm, organizadas dentro de uma caixa, o que facilita o manuseio, o transporte e a aplicação. O painel sob medida, pensado para paredes grandes, vem em faixas numeradas (Parte 1, Parte 2, Parte 3…), enviadas separadas e instaladas em sequência, com a estampa se encaixando de uma faixa na outra.",
  },
  {
    question: "Ele resiste à água?",
    answer:
      "Sim, dentro de limites: o produto é resistente a respingos e à umidade leve do ambiente, mas não é à prova d'água. Por isso, não é recomendado o contato direto e contínuo com grande volume de água. Isso vale para os dois formatos, folhas e painel sob medida.",
  },
  {
    question: "Como limpar o papel de parede?",
    answer:
      "Basta passar um pano macio levemente úmido. Não utilize esponjas, buchas ou produtos abrasivos — apenas produtos leves, quando necessário — para não danificar a superfície. A recomendação vale para os dois formatos.",
  },
  {
    question: "Como calcular a quantidade necessária para o meu projeto?",
    answer:
      "No formato em folhas, cada unidade do anúncio traz 6 folhas e cobre aproximadamente 1 m² (1 unidade = 6 folhas ≈ 1 m², 2 unidades = 12 folhas ≈ 2 m², e assim por diante): meça a área do seu projeto em metros quadrados e sempre compre uma quantidade de segurança: recomendamos cerca de 30% a mais (por exemplo, para 10 m², escolha 13 unidades) para cobrir recortes, ajustes e possíveis perdas. No painel sob medida, é só informar a largura e a altura da sua parede na calculadora da página do produto — o site mostra a metragem e quantas faixas (partes) você vai precisar.",
  },
  {
    question: "Posso mudar a estampa do painel sob medida?",
    answer:
      "Não. O painel sob medida é produzido apenas com a estampa que está no site — o que você personaliza é o tamanho, de acordo com a sua parede.",
  },
  {
    question: "Posso mudar a cor do painel sob medida?",
    answer:
      "Não. A cor é exatamente a que aparece no site, sem alterações.",
  },
  {
    question: "O produto é de vinil?",
    answer:
      "Não. O ZippyWall não é feito de vinil — nem nas folhas, nem no painel sob medida, que utilizam o mesmo material.",
  },
  {
    question: "O produto tem textura?",
    answer:
      "Sim. O produto possui textura, o que agrega profundidade e um acabamento mais sofisticado ao ambiente, nos dois formatos.",
  },
  {
    question: "O produto é brilhante?",
    answer: "Não. O acabamento é fosco, tanto nas folhas quanto no painel sob medida.",
  },
  {
    question: "Onde eu faço a compra?",
    answer:
      "As compras são feitas diretamente pelo Mercado Livre. Os links para cada produto estão disponíveis na página correspondente aqui no site.",
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="bg-mist/50 border-y hairline">
      <div className="max-w-content mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <p className="font-display italic font-semibold text-gold text-[17px] tracking-wide mb-3">
            Ainda com dúvidas?
          </p>
          <h2 className="font-display text-[32px] text-ink tracking-tightest">
            Perguntas frequentes
          </h2>
        </div>

        <div className="max-w-2xl mx-auto divide-y hairline border-t border-b hairline">
          {faqItems.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={item.question}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left"
                >
                  <span className="font-display text-[16px] text-ink">
                    {item.question}
                  </span>
                  <ChevronDown
                    size={17}
                    strokeWidth={1.75}
                    className={cn(
                      "shrink-0 text-ink/40 transition-transform duration-300 ease-smooth",
                      isOpen && "rotate-180"
                    )}
                  />
                </button>
                {isOpen && (
                  <p className="pb-5 pr-8 text-[13px] text-ink/60 leading-relaxed">
                    {item.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
