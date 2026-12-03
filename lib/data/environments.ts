function slugify(name: string) {
  return name
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\s+/g, "-");
}

export const ENVIRONMENT_NAMES = [
  "Sala",
  "Quarto",
  "Escritório",
  "Lavabo",
  "Cozinha",
  "Quarto Infantil",
] as const;

export interface EnvironmentDef {
  name: string;
  slug: string;
}

export const environmentDefs: EnvironmentDef[] = ENVIRONMENT_NAMES.map((name) => ({
  name,
  slug: slugify(name),
}));

export function getEnvironmentBySlug(slug: string): EnvironmentDef | undefined {
  return environmentDefs.find((e) => e.slug === slug);
}
