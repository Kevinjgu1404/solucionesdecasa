export const categories = {
  limpieza: {
    name: "Limpieza",
    short: "Limpieza",
    description: "Métodos claros para limpiar mejor, cuidar materiales y evitar trabajo de más.",
    color: "sage",
    image: "/images/limpieza.svg",
  },
  arreglos: {
    name: "Arreglos",
    short: "Arreglos",
    description: "Pequeñas soluciones domésticas explicadas con seguridad y sin complicaciones.",
    color: "clay",
    image: "/images/arreglos.svg",
  },
  organizacion: {
    name: "Organización",
    short: "Organización",
    description: "Ideas realistas para aprovechar el espacio y mantener el orden cada día.",
    color: "sky",
    image: "/images/organizacion.svg",
  },
  "cocina-practica": {
    name: "Cocina práctica",
    short: "Cocina",
    description: "Trucos útiles para cocinar, conservar y aprovechar mejor los alimentos.",
    color: "sun",
    image: "/images/cocina.svg",
  },
} as const;

export type CategoryKey = keyof typeof categories;

export const categoryKeys = Object.keys(categories) as CategoryKey[];

export const navItems = [
  { label: "Inicio", href: "/" },
  { label: "Limpieza", href: "/limpieza" },
  { label: "Arreglos", href: "/arreglos" },
  { label: "Organización", href: "/organizacion" },
  { label: "Cocina", href: "/cocina-practica" },
  { label: "Sobre nosotros", href: "/sobre-nosotros" },
  { label: "Contacto", href: "/contacto" },
];

// Rellenar con las URLs reales cuando existan las cuentas; hasta entonces
// el bloque de redes sociales del footer permanece oculto.
export const socialLinks = {
  instagram: "",
  pinterest: "",
  youtube: "",
} satisfies Record<string, string>;

export function articleHref(id: string, category: CategoryKey) {
  const slug = id.split("/").at(-1);
  return `/${category}/${slug}`;
}
