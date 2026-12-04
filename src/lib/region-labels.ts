import { mockMarketPrices } from "@/data/mock-market";
import { mockSuppliers } from "@/data/mock-suppliers";
import type { Language } from "@/types";

const analyticsSupplierIds: Record<string, string> = {
  Greenfield: "sup-01",
  "Padma Mills": "sup-02",
  Uttaranchal: "sup-03",
  Karatoa: "sup-04",
  Teesta: "sup-05",
  "Surma Port": "sup-06",
};

/** Region display name from mock market data. */
export function regionLabel(regionEn: string, language: Language): string {
  if (language !== "bn") return regionEn;
  const row = mockMarketPrices.find((p) => p.region === regionEn);
  return row?.regionBn ?? regionEn;
}

/** Chart legend key (e.g. naogaon) → localized region name. */
export function chartRegionLabel(dataKey: string, language: Language): string {
  const en =
    dataKey.charAt(0).toUpperCase() + dataKey.slice(1).toLowerCase();
  return regionLabel(en, language);
}

/** Short supplier label used in analytics charts → localized name. */
export function supplierChartLabel(shortName: string, language: Language): string {
  if (language !== "bn") return shortName;
  const id = analyticsSupplierIds[shortName];
  const s = id ? mockSuppliers.find((x) => x.id === id) : undefined;
  return s?.nameBn ?? shortName;
}