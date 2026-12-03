import { CategoryName, CATEGORY_NAMES } from "@/lib/types";

export interface CategoryDef {
  name: CategoryName;
  slug: string;
}

function slugify(name: string) {
  return name
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\s+/g, "-");
}

export const categoryDefs: CategoryDef[] = CATEGORY_NAMES.map((name) => ({
  name,
  slug: slugify(name),
}));

export function getCategoryBySlug(slug: string): CategoryDef | undefined {
  return categoryDefs.find((c) => c.slug === slug);
}
