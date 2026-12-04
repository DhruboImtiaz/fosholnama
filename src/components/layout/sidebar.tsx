"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { ChevronLeft, ChevronRight, FlaskConical, Languages } from "lucide-react";
import { Logo } from "@/components/shared/logo";
import {
  marketNav,
  platformNav,
  workspaceNav,
} from "@/components/navigation/nav-config";
import { useApp } from "@/context/app-context";
import { translations } from "@/data/translations";
import { cn } from "@/lib/utils";

function NavSection({
  title,
  items,
  collapsed,
}: {
  title: string;
  items: ReadonlyArray<{
    href: string;
    labelKey: keyof (typeof translations.en)["nav"];
    icon: (typeof workspaceNav)[number]["icon"];
  }>;
  collapsed: boolean;
}) {
  const pathname = usePathname();
  const { t, language } = useApp();

  return (
    <div className="mb-5">
      {!collapsed ? (
        <p className="px-3 mb-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-sidebar-muted">
          {title}
        </p>
      ) : null}
      <ul className="space-y-0.5">
        {items.map((item) => {
          const active =
            pathname === item.href || pathname.startsWith(`${item.href}/`);
          const label = t.nav[item.labelKey];
          const Icon = item.icon;
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                className={cn(
                  "relative flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors duration-150",
                  active
                    ? "bg-white/10 text-white"
                    : "text-sidebar-text/80 hover:bg-white/5 hover:text-white",
                  collapsed && "justify-center px-2",
                )}
                title={collapsed ? label : undefined}
              >
                {active ? (
                  <motion.span
                    layoutId="sidebar-active"
                    className="absolute inset-0 rounded-lg bg-white/10"
                    transition={{ type: "spring", stiffness: 380, damping: 34 }}
                  />
                ) : null}
                <Icon className="relative size-4 shrink-0" aria-hidden />
                {!collapsed ? (
                  <span
                    className={cn(
                      "relative truncate",
                      language === "bn" && "font-bn",
                    )}
                  >
                    {label}
                  </span>
                ) : null}
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function Sidebar() {
  const {
    t,
    language,
    setLanguage,
    sidebarCollapsed,
    setSidebarCollapsed,
    prefs,
  } = useApp();

  return (
    <aside
      className={cn(
        "hidden lg:flex flex-col h-full bg-sidebar text-sidebar-text border-r border-white/5 transition-[width] duration-300 ease-out",
        sidebarCollapsed ? "w-[72px]" : "w-[240px]",
      )}
    >
      <div
        className={cn(
          "flex items-center h-14 px-3 border-b border-white/5",
          sidebarCollapsed ? "justify-center" : "justify-between",
        )}
      >
        <Logo href="/dashboard" compact={sidebarCollapsed} inverted />
        <button
          type="button"
          onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
          className="size-8 rounded-md hover:bg-white/10 inline-flex items-center justify-center text-sidebar-muted"
          aria-label={sidebarCollapsed ? t.shell.expandSidebar : t.shell.collapseSidebar}
        >
          {sidebarCollapsed ? (
            <ChevronRight className="size-4" />
          ) : (
            <ChevronLeft className="size-4" />
          )}
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto px-2 py-4">
        <NavSection
          title={t.nav.workspace}
          items={workspaceNav}
          collapsed={sidebarCollapsed}
        />
        <NavSection
          title={t.nav.marketIntel}
          items={marketNav}
          collapsed={sidebarCollapsed}
        />
        <NavSection
          title={t.nav.platform}
          items={platformNav}
          collapsed={sidebarCollapsed}
        />
      </nav>

      <div className="border-t border-white/5 p-3 space-y-2">
        <button
          type="button"
          onClick={() => setLanguage(language === "en" ? "bn" : "en")}
          className={cn(
            "w-full flex items-center gap-2 rounded-lg px-3 py-2 text-xs text-sidebar-text/80 hover:bg-white/5",
            sidebarCollapsed && "justify-center px-2",
          )}
        >
          <Languages className="size-4 shrink-0" />
          {!sidebarCollapsed ? (
            <span>{language === "en" ? "বাংলা" : "ইংরেজি"}</span>
          ) : null}
        </button>
        {!sidebarCollapsed ? (
          <div className="rounded-lg bg-white/5 px-3 py-2.5">
            <p className={`text-xs font-medium text-white truncate ${language === "bn" ? "font-bn" : ""}`}>
              {t.roles[prefs.role]}
            </p>
            <p className={`text-[11px] text-sidebar-muted truncate ${language === "bn" ? "font-bn" : ""}`}>
              {language === "bn" ? prefs.locationBn : prefs.location} · {t.shell.demoUser}
            </p>
          </div>
        ) : null}
        <div
          className={cn(
            "flex items-center gap-2 rounded-lg px-3 py-2 text-[11px] text-gold bg-gold/10",
            sidebarCollapsed && "justify-center px-2",
          )}
        >
          <FlaskConical className="size-3.5 shrink-0" />
          {!sidebarCollapsed ? <span className={language === "bn" ? "font-bn" : ""}>{t.shell.demoMode}</span> : null}
        </div>
      </div>
    </aside>
  );
}
