import type { Commodity, LocationOption } from "@/types";

export const commodities: Commodity[] = [
  {
    id: "milled-rice",
    nameEn: "Milled rice",
    nameBn: "চাল",
    descriptionEn:
      "Fully simulated demo commodity with grain segmentation, quality metrics and indicative pricing.",
    descriptionBn:
      "সম্পূর্ণ সিমুলেটেড ডেমো পণ্য — শস্য বিভাজন, মান মেট্রিক্স ও নির্দেশক মূল্যসহ।",
    demoReady: true,
    gradingParams: [
      "Whole grain %",
      "Broken grain %",
      "Visible impurities",
      "Discolouration",
      "Length / width",
    ],
  },
  {
    id: "paddy",
    nameEn: "Paddy",
    nameBn: "ধান",
    descriptionEn: "Planned expansion — husk integrity and moisture require calibrated sensing.",
    descriptionBn: "ভবিষ্যৎ সম্প্রসারণ — তুষ অখণ্ডতা ও আর্দ্রতার জন্য ক্যালিব্রেটেড সেন্সর প্রয়োজন।",
    demoReady: false,
    gradingParams: ["Husk integrity", "Immature grains", "Foreign matter"],
  },
  {
    id: "wheat",
    nameEn: "Wheat",
    nameBn: "গম",
    descriptionEn: "Planned expansion for grain size distribution and shrivelled kernels.",
    descriptionBn: "শস্য আকার বণ্টন ও শুকনো দানার জন্য পরিকল্পিত সম্প্রসারণ।",
    demoReady: false,
    gradingParams: ["Kernel size", "Shrivelled %", "Foreign matter"],
  },
  {
    id: "maize",
    nameEn: "Maize",
    nameBn: "ভুট্টা",
    descriptionEn: "Planned expansion for cob and kernel quality assessment.",
    descriptionBn: "মোচা ও দানা মান মূল্যায়নের জন্য পরিকল্পিত সম্প্রসারণ।",
    demoReady: false,
    gradingParams: ["Kernel colour", "Broken kernels", "Mold visibility"],
  },
  {
    id: "pulses",
    nameEn: "Pulses",
    nameBn: "ডাল",
    descriptionEn: "Planned expansion across lentil, mung and chickpea categories.",
    descriptionBn: "মসুর, মুগ ও ছোলার বিভাগে পরিকল্পিত সম্প্রসারণ।",
    demoReady: false,
    gradingParams: ["Split %", "Discolouration", "Foreign matter"],
  },
];

export const locations: LocationOption[] = [
  {
    division: "Rajshahi",
    divisionBn: "রাজশাহী",
    districts: [
      { id: "naogaon", nameEn: "Naogaon", nameBn: "নওগাঁ" },
      { id: "bogura", nameEn: "Bogura", nameBn: "বগুড়া" },
      { id: "rajshahi", nameEn: "Rajshahi", nameBn: "রাজশাহী" },
    ],
  },
  {
    division: "Rangpur",
    divisionBn: "রংপুর",
    districts: [
      { id: "dinajpur", nameEn: "Dinajpur", nameBn: "দিনাজপুর" },
      { id: "rangpur", nameEn: "Rangpur", nameBn: "রংপুর" },
    ],
  },
  {
    division: "Dhaka",
    divisionBn: "ঢাকা",
    districts: [
      { id: "dhaka", nameEn: "Dhaka", nameBn: "ঢাকা" },
      { id: "mymensingh", nameEn: "Mymensingh", nameBn: "ময়মনসিংহ" },
    ],
  },
  {
    division: "Khulna",
    divisionBn: "খুলনা",
    districts: [
      { id: "kushtia", nameEn: "Kushtia", nameBn: "কুষ্টিয়া" },
    ],
  },
  {
    division: "Chattogram",
    divisionBn: "চট্টগ্রাম",
    districts: [
      { id: "chattogram", nameEn: "Chattogram", nameBn: "চট্টগ্রাম" },
    ],
  },
];

export const marketRegions = [
  { id: "dhaka", nameEn: "Dhaka", nameBn: "ঢাকা", x: 58, y: 52 },
  { id: "naogaon", nameEn: "Naogaon", nameBn: "নওগাঁ", x: 38, y: 28 },
  { id: "dinajpur", nameEn: "Dinajpur", nameBn: "দিনাজপুর", x: 32, y: 18 },
  { id: "bogura", nameEn: "Bogura", nameBn: "বগুড়া", x: 42, y: 32 },
  { id: "kushtia", nameEn: "Kushtia", nameBn: "কুষ্টিয়া", x: 40, y: 48 },
  { id: "rajshahi", nameEn: "Rajshahi", nameBn: "রাজশাহী", x: 34, y: 38 },
  { id: "rangpur", nameEn: "Rangpur", nameBn: "রংপুর", x: 40, y: 16 },
  { id: "mymensingh", nameEn: "Mymensingh", nameBn: "ময়মনসিংহ", x: 55, y: 36 },
  { id: "chattogram", nameEn: "Chattogram", nameBn: "চট্টগ্রাম", x: 78, y: 68 },
] as const;
