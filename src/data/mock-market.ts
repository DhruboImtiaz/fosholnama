import type { MarketPrice } from "@/types";

export const mockMarketPrices: MarketPrice[] = [
  { id: "m1", commodityId: "milled-rice", region: "Dhaka", regionBn: "ঢাকা", date: "2026-05-02", wholesale: 72, retail: 84, qualityAdjustedLow: 68, qualityAdjustedHigh: 78, trendPct: 1.2 },
  { id: "m2", commodityId: "milled-rice", region: "Naogaon", regionBn: "নওগাঁ", date: "2026-05-02", wholesale: 68, retail: 78, qualityAdjustedLow: 64, qualityAdjustedHigh: 74, trendPct: 0.6 },
  { id: "m3", commodityId: "milled-rice", region: "Dinajpur", regionBn: "দিনাজপুর", date: "2026-05-02", wholesale: 65, retail: 76, qualityAdjustedLow: 58, qualityAdjustedHigh: 72, trendPct: -0.4 },
  { id: "m4", commodityId: "milled-rice", region: "Bogura", regionBn: "বগুড়া", date: "2026-05-02", wholesale: 66, retail: 77, qualityAdjustedLow: 60, qualityAdjustedHigh: 72, trendPct: 0.3 },
  { id: "m5", commodityId: "milled-rice", region: "Kushtia", regionBn: "কুষ্টিয়া", date: "2026-05-02", wholesale: 65, retail: 76, qualityAdjustedLow: 61, qualityAdjustedHigh: 71, trendPct: 0.1 },
  { id: "m6", commodityId: "milled-rice", region: "Rajshahi", regionBn: "রাজশাহী", date: "2026-05-02", wholesale: 67, retail: 78, qualityAdjustedLow: 62, qualityAdjustedHigh: 73, trendPct: 0.8 },
  { id: "m7", commodityId: "milled-rice", region: "Rangpur", regionBn: "রংপুর", date: "2026-05-02", wholesale: 64, retail: 75, qualityAdjustedLow: 59, qualityAdjustedHigh: 71, trendPct: -0.2 },
  { id: "m8", commodityId: "milled-rice", region: "Mymensingh", regionBn: "ময়মনসিংহ", date: "2026-05-02", wholesale: 66, retail: 77, qualityAdjustedLow: 58, qualityAdjustedHigh: 72, trendPct: 0.5 },
  { id: "m9", commodityId: "milled-rice", region: "Chattogram", regionBn: "চট্টগ্রাম", date: "2026-05-02", wholesale: 70, retail: 82, qualityAdjustedLow: 66, qualityAdjustedHigh: 76, trendPct: 1.0 },
];

export const ricePriceTrend = [
  { date: "2026-03-01", naogaon: 62, dhaka: 68, dinajpur: 60, bogura: 61 },
  { date: "2026-03-08", naogaon: 63, dhaka: 69, dinajpur: 61, bogura: 62 },
  { date: "2026-03-15", naogaon: 64, dhaka: 70, dinajpur: 62, bogura: 63 },
  { date: "2026-03-22", naogaon: 63, dhaka: 69, dinajpur: 61, bogura: 62 },
  { date: "2026-03-29", naogaon: 65, dhaka: 70, dinajpur: 63, bogura: 64 },
  { date: "2026-04-05", naogaon: 66, dhaka: 71, dinajpur: 64, bogura: 65 },
  { date: "2026-04-12", naogaon: 65, dhaka: 71, dinajpur: 63, bogura: 64 },
  { date: "2026-04-19", naogaon: 67, dhaka: 72, dinajpur: 64, bogura: 65 },
  { date: "2026-04-26", naogaon: 67, dhaka: 72, dinajpur: 65, bogura: 66 },
  { date: "2026-05-02", naogaon: 68, dhaka: 72, dinajpur: 65, bogura: 66 },
];

export const brokenGrainTrend = [
  { date: "Mar W1", pct: 18.2 },
  { date: "Mar W2", pct: 17.5 },
  { date: "Mar W3", pct: 16.8 },
  { date: "Mar W4", pct: 17.1 },
  { date: "Apr W1", pct: 15.9 },
  { date: "Apr W2", pct: 16.4 },
  { date: "Apr W3", pct: 15.2 },
  { date: "Apr W4", pct: 14.8 },
  { date: "May W1", pct: 15.5 },
];

export const qualityDistribution = [
  { grade: "A", count: 6, labelEn: "Grade A", labelBn: "গ্রেড ক" },
  { grade: "B", count: 5, labelEn: "Grade B", labelBn: "গ্রেড খ" },
  { grade: "C", count: 3, labelEn: "Grade C", labelBn: "গ্রেড গ" },
  { grade: "D", count: 1, labelEn: "Grade D", labelBn: "গ্রেড ঘ" },
];

export const marketInsights = [
  {
    id: "i1",
    titleEn: "Naogaon wholesale firming",
    titleBn: "নওগাঁর পাইকারি মূল্য মজবুত",
    bodyEn: "Simulated wholesale quotes for milled rice in Naogaon edged higher over the past fortnight.",
    bodyBn: "সিমুলেটেড তথ্যে নওগাঁর চালের পাইকারি উদ্ধৃতি গত দুই সপ্তাহে সামান্য বেড়েছে।",
    tag: "trend",
  },
  {
    id: "i2",
    titleEn: "Quality-adjusted spreads widen",
    titleBn: "মান-সমন্বিত ব্যবধান বাড়ছে",
    bodyEn: "Demo data shows larger spreads between higher whole-grain lots and elevated broken lots.",
    bodyBn: "ডেমো তথ্যে উচ্চ অখণ্ড দানা ও অধিক ভাঙা লটের মধ্যে ব্যবধান বড় দেখা যাচ্ছে।",
    tag: "quality",
  },
  {
    id: "i3",
    titleEn: "Dhaka retail premium persists",
    titleBn: "ঢাকায় খুচরা প্রিমিয়াম অব্যাহত",
    bodyEn: "Simulated Dhaka retail remains above producing-region wholesale by roughly ৳10–12/kg.",
    bodyBn: "সিমুলেটেড ঢাকা খুচরা উৎপাদন অঞ্চলের পাইকারির চেয়ে প্রায় ৳১০–১২/কেজি বেশি।",
    tag: "region",
  },
];

export const watchlist = [
  { commodityId: "milled-rice" as const, region: "Naogaon", price: 68, changePct: 0.6 },
  { commodityId: "milled-rice" as const, region: "Dhaka", price: 72, changePct: 1.2 },
  { commodityId: "milled-rice" as const, region: "Dinajpur", price: 65, changePct: -0.4 },
];
