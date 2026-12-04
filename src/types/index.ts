export type Language = "en" | "bn";
export type ThemeMode = "light" | "dark" | "system";

export type UserRole =
  | "farmer"
  | "trader"
  | "mill"
  | "wholesaler"
  | "cooperative";

export type CommodityId =
  | "milled-rice"
  | "paddy"
  | "wheat"
  | "maize"
  | "pulses";

export type QualityGrade = "A" | "B" | "C" | "D";

export type AssessmentStatus = "completed" | "draft" | "archived";

export type GrainClass =
  | "whole"
  | "broken"
  | "impurity"
  | "discoloured";

export interface Commodity {
  id: CommodityId;
  nameEn: string;
  nameBn: string;
  descriptionEn: string;
  descriptionBn: string;
  demoReady: boolean;
  gradingParams: string[];
}

export interface LocationOption {
  division: string;
  divisionBn: string;
  districts: { id: string; nameEn: string; nameBn: string }[];
}

export interface GrainAnnotation {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  classification: GrainClass;
  lengthMm: number;
  widthMm: number;
}

export interface GrainMeasurement {
  averageLengthMm: number;
  averageWidthMm: number;
  lengthWidthRatio: number;
  grainCount: number;
}

export interface QualityMetrics {
  wholeGrainPct: number;
  brokenGrainPct: number;
  impurityPct: number;
  discolourationPct: number;
  grade: QualityGrade;
  gradeLabelEn: string;
  gradeLabelBn: string;
}

export interface PriceEstimate {
  referencePricePerKg: number;
  qualityAdjustmentPct: number;
  indicativeMin: number;
  indicativeMax: number;
  currency: "BDT";
  region: string;
}

export interface Assessment {
  id: string;
  commodityId: CommodityId;
  date: string;
  location: string;
  locationBn: string;
  sampleSource: string;
  sampleSourceBn: string;
  status: AssessmentStatus;
  mode: "demo" | "prototype";
  scenarioId: "premium" | "mixed" | "broken";
  imageSrc: string;
  annotations: GrainAnnotation[];
  metrics: QualityMetrics;
  measurements: GrainMeasurement;
  price: PriceEstimate;
  notesEn: string;
  notesBn: string;
}

export interface MarketPrice {
  id: string;
  commodityId: CommodityId;
  region: string;
  regionBn: string;
  date: string;
  wholesale: number;
  retail: number;
  qualityAdjustedLow: number;
  qualityAdjustedHigh: number;
  trendPct: number;
}

export interface Supplier {
  id: string;
  name: string;
  nameBn: string;
  region: string;
  regionBn: string;
  role: UserRole;
  avgWholeGrainPct: number;
  avgBrokenPct: number;
  reliabilityScore: number;
  batchesDelivered: number;
  lastDelivery: string;
}

export type ProcurementStatus =
  | "pending"
  | "approved"
  | "rejected"
  | "received"
  | "in-review";

export interface ProcurementRecord {
  id: string;
  supplierId: string;
  commodityId: CommodityId;
  quantityKg: number;
  offeredPricePerKg: number;
  assessedPricePerKg: number;
  assessmentId: string;
  status: ProcurementStatus;
  createdAt: string;
  batchLabel: string;
}

export interface HardwareConcept {
  id: string;
  nameEn: string;
  nameBn: string;
  descriptionEn: string;
  descriptionBn: string;
  components: { nameEn: string; nameBn: string; detailEn: string; detailBn: string }[];
}

export interface SubscriptionPlan {
  id: "farmer" | "professional" | "business" | "enterprise";
  nameEn: string;
  nameBn: string;
  monthlyPrice: number | null;
  yearlyPrice: number | null;
  descriptionEn: string;
  descriptionBn: string;
  featuresEn: string[];
  featuresBn: string[];
  highlighted?: boolean;
}

export interface OnboardingState {
  language: Language;
  role: UserRole | null;
  commodity: CommodityId | null;
  division: string | null;
  district: string | null;
  completed: boolean;
}

export interface AppPreferences {
  language: Language;
  theme: ThemeMode;
  role: UserRole;
  commodity: CommodityId;
  location: string;
  locationBn: string;
  notifications: {
    marketAlerts: boolean;
    assessmentReminders: boolean;
    procurementUpdates: boolean;
  };
  accessibility: {
    reduceMotion: boolean;
    largerText: boolean;
  };
}
