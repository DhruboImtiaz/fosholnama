import type { SubscriptionPlan } from "@/types";

export const subscriptionPlans: SubscriptionPlan[] = [
  {
    id: "farmer",
    nameEn: "Farmer",
    nameBn: "কৃষক",
    monthlyPrice: 0,
    yearlyPrice: 0,
    descriptionEn: "Essential visual assessment for individual producers.",
    descriptionBn: "ব্যক্তিগত উৎপাদকদের জন্য মৌলিক দৃশ্যমান মূল্যায়ন।",
    featuresEn: [
      "Basic visual assessment",
      "Indicative price estimate",
      "Quality report preview",
      "Bangla interface",
    ],
    featuresBn: [
      "মৌলিক দৃশ্যমান মূল্যায়ন",
      "নির্দেশক মূল্য অনুমান",
      "মান প্রতিবেদন প্রিভিউ",
      "বাংলা ইন্টারফেস",
    ],
  },
  {
    id: "professional",
    nameEn: "Professional",
    nameBn: "পেশাদার",
    monthlyPrice: 499,
    yearlyPrice: 4990,
    descriptionEn: "Extended tools for traders and active assessors.",
    descriptionBn: "ব্যবসায়ী ও সক্রিয় মূল্যায়নকারীদের জন্য সম্প্রসারিত টুল।",
    featuresEn: [
      "Extended assessments",
      "Sample comparison",
      "Market insights",
      "Assessment history",
    ],
    featuresBn: [
      "সম্প্রসারিত মূল্যায়ন",
      "নমুনা তুলনা",
      "বাজার অন্তর্দৃষ্টি",
      "মূল্যায়ন ইতিহাস",
    ],
    highlighted: true,
  },
  {
    id: "business",
    nameEn: "Business",
    nameBn: "ব্যবসা",
    monthlyPrice: 2499,
    yearlyPrice: 24990,
    descriptionEn: "Procurement workspace for mills and wholesalers.",
    descriptionBn: "মিল ও পাইকারদের জন্য ক্রয় ওয়ার্কস্পেস।",
    featuresEn: [
      "Procurement workspace",
      "Supplier management",
      "Advanced analytics",
      "Multi-user interface preview",
    ],
    featuresBn: [
      "ক্রয় ওয়ার্কস্পেস",
      "সরবরাহকারী ব্যবস্থাপনা",
      "উন্নত বিশ্লেষণ",
      "মাল্টি-ইউজার ইন্টারফেস প্রিভিউ",
    ],
  },
  {
    id: "enterprise",
    nameEn: "Enterprise",
    nameBn: "এন্টারপ্রাইজ",
    monthlyPrice: null,
    yearlyPrice: null,
    descriptionEn: "Custom workflows, integrations and optional hardware.",
    descriptionBn: "কাস্টম ওয়ার্কফ্লো, ইন্টিগ্রেশন ও ঐচ্ছিক হার্ডওয়্যার।",
    featuresEn: [
      "Enterprise procurement workflow",
      "Future system integrations",
      "Optional calibrated hardware",
      "Dedicated support",
    ],
    featuresBn: [
      "এন্টারপ্রাইজ ক্রয় ওয়ার্কফ্লো",
      "ভবিষ্যৎ সিস্টেম ইন্টিগ্রেশন",
      "ঐচ্ছিক ক্যালিব্রেটেড হার্ডওয়্যার",
      "নিবেদিত সহায়তা",
    ],
  },
];

export const featureComparison = [
  { featureEn: "Visual assessments / month", featureBn: "দৃশ্যমান মূল্যায়ন / মাস", farmer: "10", professional: "100", business: "Unlimited*", enterprise: "Custom" },
  { featureEn: "Sample comparison", featureBn: "নমুনা তুলনা", farmer: "—", professional: "Yes", business: "Yes", enterprise: "Yes" },
  { featureEn: "Market intelligence", featureBn: "বাজার বুদ্ধিমত্তা", farmer: "Basic", professional: "Full", business: "Full", enterprise: "Full" },
  { featureEn: "Procurement workspace", featureBn: "ক্রয় ওয়ার্কস্পেস", farmer: "—", professional: "—", business: "Yes", enterprise: "Yes" },
  { featureEn: "Advanced analytics", featureBn: "উন্নত বিশ্লেষণ", farmer: "—", professional: "—", business: "Yes", enterprise: "Yes" },
  { featureEn: "Hardware roadmap access", featureBn: "হার্ডওয়্যার রোডম্যাপ অ্যাক্সেস", farmer: "—", professional: "—", business: "Preview", enterprise: "Priority" },
];
