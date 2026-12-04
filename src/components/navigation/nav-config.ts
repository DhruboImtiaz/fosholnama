import {
  BarChart3,
  Boxes,
  ClipboardList,
  Cpu,
  GitCompare,
  History,
  LayoutDashboard,
  ScanLine,
  Settings,
  Store,
  Wallet,
} from "lucide-react";

export const workspaceNav = [
  { href: "/dashboard", labelKey: "overview" as const, icon: LayoutDashboard },
  { href: "/assess", labelKey: "assess" as const, icon: ScanLine },
  { href: "/compare", labelKey: "compare" as const, icon: GitCompare },
  { href: "/history", labelKey: "history" as const, icon: History },
];

export const marketNav = [
  { href: "/market", labelKey: "market" as const, icon: Store },
  { href: "/procurement", labelKey: "procurement" as const, icon: ClipboardList },
  { href: "/analytics", labelKey: "analytics" as const, icon: BarChart3 },
];

export const platformNav = [
  { href: "/hardware", labelKey: "hardware" as const, icon: Cpu },
  { href: "/pricing", labelKey: "pricing" as const, icon: Wallet },
  { href: "/settings", labelKey: "settings" as const, icon: Settings },
];

export const mobilePrimaryNav = [
  { href: "/dashboard", labelKey: "overview" as const, icon: LayoutDashboard },
  { href: "/assess", labelKey: "assess" as const, icon: ScanLine },
  { href: "/market", labelKey: "market" as const, icon: Store },
  { href: "/history", labelKey: "history" as const, icon: History },
  { href: "/settings", labelKey: "settings" as const, icon: Settings },
];

export const marketingLinks = [
  { href: "/about", label: "About" },
  { href: "/pricing", label: "Pricing" },
  { href: "/hardware", label: "Hardware" },
  { href: "/onboarding", label: "Get started" },
];

export { Boxes };
