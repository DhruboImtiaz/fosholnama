import type { HardwareConcept } from "@/types";

export const hardwareConcept: HardwareConcept = {
  id: "fn-station-1",
  nameEn: "Fosholnama Assessment Station",
  nameBn: "ফসলনামা মূল্যায়ন স্টেশন",
  descriptionEn:
    "A proposed future commercial imaging station with controlled lighting, a standardized tray and optional moisture sensing. Not required for the core mobile software experience.",
  descriptionBn:
    "নিয়ন্ত্রিত আলো, মানসম্মত ট্রে ও ঐচ্ছিক আর্দ্রতা সেন্সরসহ প্রস্তাবিত ভবিষ্যৎ বাণিজ্যিক ইমেজিং স্টেশন। মূল মোবাইল সফটওয়্যার অভিজ্ঞতার জন্য প্রয়োজনীয় নয়।",
  components: [
    {
      nameEn: "Controlled LED lighting",
      nameBn: "নিয়ন্ত্রিত এলইডি আলো",
      detailEn: "Even illumination to reduce shadow artefacts during capture.",
      detailBn: "ক্যাপচারের সময় ছায়াজনিত ত্রুটি কমাতে সমান আলোকপাত।",
    },
    {
      nameEn: "Standardized sample tray",
      nameBn: "মানসম্মত নমুনা ট্রে",
      detailEn: "Fixed geometry for repeatable grain distribution.",
      detailBn: "পুনরাবৃত্তিযোগ্য শস্য বণ্টনের জন্য নির্দিষ্ট জ্যামিতি।",
    },
    {
      nameEn: "Calibrated imaging mount",
      nameBn: "ক্যালিব্রেটেড ইমেজিং মাউন্ট",
      detailEn: "Consistent camera distance and framing.",
      detailBn: "ধারাবাহিক ক্যামেরা দূরত্ব ও ফ্রেমিং।",
    },
    {
      nameEn: "Moisture sensor (optional)",
      nameBn: "আর্দ্রতা সেন্সর (ঐচ্ছিক)",
      detailEn: "Separate contact measurement — never inferred from photos.",
      detailBn: "পৃথক যোগাযোগভিত্তিক পরিমাপ — কখনো ছবি থেকে অনুমান করা হয় না।",
    },
    {
      nameEn: "Wireless / phone tether",
      nameBn: "ওয়্যারলেস / ফোন সংযোগ",
      detailEn: "Conceptual link to the Fosholnama app for report sync.",
      detailBn: "রিপোর্ট সিঙ্কের জন্য ফসলনামা অ্যাপে ধারণাগত সংযোগ।",
    },
  ],
};

export const hardwareComparison = [
  {
    aspectEn: "Lighting control",
    aspectBn: "আলো নিয়ন্ত্রণ",
    mobile: "Ambient / variable",
    mobileBn: "পরিবেশ / পরিবর্তনশীল",
    station: "Controlled LED array",
    stationBn: "নিয়ন্ত্রিত এলইডি অ্যারে",
  },
  {
    aspectEn: "Sample geometry",
    aspectBn: "নমুনা জ্যামিতি",
    mobile: "User-prepared surface",
    mobileBn: "ব্যবহারকারী-প্রস্তুত পৃষ্ঠ",
    station: "Fixed calibrated tray",
    stationBn: "স্থির ক্যালিব্রেটেড ট্রে",
  },
  {
    aspectEn: "Moisture reading",
    aspectBn: "আর্দ্রতা পাঠ",
    mobile: "Manual entry only",
    mobileBn: "শুধু ম্যানুয়াল এন্ট্রি",
    station: "Optional dedicated sensor",
    stationBn: "ঐচ্ছিক ডেডিকেটেড সেন্সর",
  },
  {
    aspectEn: "Best suited for",
    aspectBn: "সবচেয়ে উপযোগী",
    mobile: "Field & farm-gate checks",
    mobileBn: "মাঠ ও ফার্ম-গেট পরীক্ষা",
    station: "Mills, traders, QC desks",
    stationBn: "মিল, ব্যবসায়ী, কিউসি ডেস্ক",
  },
];

export const hardwareRoadmap = [
  {
    phase: "2026 H2",
    titleEn: "Concept validation",
    titleBn: "ধারণা যাচাই",
    detailEn: "Industrial design and imaging trials.",
    detailBn: "ইন্ডাস্ট্রিয়াল ডিজাইন ও ইমেজিং ট্রায়াল।",
  },
  {
    phase: "2027 H1",
    titleEn: "Pilot stations",
    titleBn: "পাইলট স্টেশন",
    detailEn: "Limited commercial pilots with partner mills.",
    detailBn: "অংশীদার মিলের সীমিত বাণিজ্যিক পাইলট।",
  },
  {
    phase: "2027 H2",
    titleEn: "Lease programme",
    titleBn: "লিজ কর্মসূচি",
    detailEn: "Subscription + hardware lease packaging.",
    detailBn: "সাবস্ক্রিপশন + হার্ডওয়্যার লিজ প্যাকেজিং।",
  },
];

export const simulatedDeviceStats = [
  { labelEn: "Station uptime", labelBn: "স্টেশন আপটাইম", value: "99.1%" },
  { labelEn: "Captures today", labelBn: "আজকের ক্যাপচার", value: "47" },
  { labelEn: "Avg. tray cycle", labelBn: "গড় ট্রে চক্র", value: "48s" },
  { labelEn: "Moisture probes", labelBn: "আর্দ্রতা প্রোব", value: "Connected*" },
];
