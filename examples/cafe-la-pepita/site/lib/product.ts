export type Grind = "grano" | "molido";
export type Size = "cuarto" | "media" | "libra";

export const GRINDS: Record<
  Grind,
  { label: string; packImage: string; field: string }
> = {
  grano: {
    label: "En grano",
    packImage: "/images/pack-bean.jpg",
    field: "var(--field-bean)",
  },
  molido: {
    label: "Molido",
    packImage: "/images/pack-ground.jpg",
    field: "var(--field-ground)",
  },
};

export const SIZES: Record<
  Size,
  { label: string; grams: string; priceCop: number; scale: number }
> = {
  cuarto: { label: "¼ LB", grams: "113 g", priceCop: 28000, scale: 0.82 },
  media: { label: "½ LB", grams: "226 g", priceCop: 52000, scale: 0.91 },
  libra: { label: "1 LB", grams: "454 g", priceCop: 98000, scale: 1 },
};

export const formatCop = (v: number) =>
  new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0,
  }).format(v);
