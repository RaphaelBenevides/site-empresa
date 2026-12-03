import { Check } from "lucide-react";

const differentiators = [
  {
    title: "Papel texturizado",
    desc: "Textura em relevo que dá profundidade real à parede — não é só uma imagem impressa lisa.",
  },
  {
    title: "Fabricação própria",
    desc: "Produzimos nosso próprio papel, do zero — controle total de qualidade em cada etapa.",
  },
  {
    title: "Fácil aplicação",
    desc: "Autoadesivo, sem cola extra: descole a proteção e aplique você mesmo em minutos.",
  },
  {
    title: "Qualidade superior",
    desc: "Material resistente e durável, pensado para manter a cor e a textura por muito mais tempo.",
  },
  {
    title: "Sob medida",
    desc: "Você informa as dimensões da sua parede e enviamos exatamente no tamanho certo.",
  },
  {
    title: "Garantia de 30 dias",
    desc: "Defeito de fabricação tem troca garantida dentro do prazo, sem burocracia.",
  },
];

export function Differentials() {
  return (
    <section className="bg-navy-mist">
      <div className="max-w-content mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <p className="font-display italic font-semibold text-gold text-[17px] tracking-wide mb-3">
            Por que escolher a ZippyWall
          </p>
          <h2 className="font-display text-[34px] text-ink tracking-tightest">
            Feito para durar, fácil de aplicar
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-8">
          {differentiators.map((d) => (
            <div key={d.title} className="flex gap-3">
              <div className="w-6 h-6 rounded-full bg-navy flex items-center justify-center shrink-0 mt-0.5">
                <Check size={13} strokeWidth={2.5} className="text-paper" />
              </div>
              <div>
                <p className="font-display text-[17px] text-ink mb-1">
                  {d.title}
                </p>
                <p className="text-[14px] text-ink/60 leading-relaxed">
                  {d.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
