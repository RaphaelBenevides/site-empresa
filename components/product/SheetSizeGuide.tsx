import Image from "next/image";
import { ProductSpecsLightboxButton } from "./ProductSpecsLightbox";

// Same reference graphic on every product page — it's generic (not tied to
// any specific pattern), just explaining physical sheet size and package
// options, so we don't need one image per wallpaper design.
//
// NOTE: using explicit width/height (the image's real pixel size) instead of
// `fill` + an arbitrary aspect-ratio class. The fill+aspect-[] combo depends
// on Tailwind generating a one-off utility class for the exact ratio; if that
// class doesn't make it into the CSS bundle (stale cache, JIT edge case,
// etc.) the container ends up with no defined height and the image gets
// clipped. Explicit width/height + `h-auto` sizes correctly from the
// image's own intrinsic ratio, no custom class required.
export function SheetSizeGuide() {
  return (
    <div className="border hairline rounded-sm overflow-hidden bg-mist/40">
      <p className="text-[12px] uppercase tracking-wide text-ink/40 px-5 pt-5">
        Como vem o seu papel
      </p>
      <div className="relative w-full px-5 pb-5 pt-3">
        {/* Em telas estreitas o infográfico (3 caixas lado a lado) fica
            ilegível se só encolher pra caber na largura — por isso, abaixo
            de `sm`, ele mantém uma largura mínima legível e rola na
            horizontal, em vez de espremer o texto das caixas. */}
        <div className="overflow-x-auto">
          <Image
            src="/brand/sheet-size-guide.jpg"
            alt="Papel de parede ZippyWall: cada unidade do anúncio traz 6 folhas de 30x47cm e cobre aproximadamente 1 m². Exemplos: 1 unidade (6 folhas), 2 unidades (12 folhas) e 3 unidades (18 folhas)"
            width={1553}
            height={1013}
            className="h-auto w-[640px] max-w-none sm:w-full"
          />
        </div>
        <p className="mt-2 text-[11px] text-ink/40 sm:hidden">
          Arraste para o lado para ver os 3 tamanhos →
        </p>
        <div className="absolute right-8 top-6">
          <ProductSpecsLightboxButton />
        </div>
      </div>
    </div>
  );
}
