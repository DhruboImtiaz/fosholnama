import type { Metadata } from "next";
import { Geist, Geist_Mono, Noto_Sans_Bengali, Outfit } from "next/font/google";
import Script from "next/script";
import { AppProvider } from "@/context/app-context";
import { AppMotionProvider } from "@/components/shared/motion";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const notoBengali = Noto_Sans_Bengali({
  variable: "--font-noto-bengali",
  subsets: ["bengali"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "ফসলনামা — Agricultural Quality Intelligence",
    template: "%s · ফসলনামা",
  },
  description:
    "Fosholnama is an AI-powered agricultural quality assessment and transparent procurement platform prototype for Bangladesh. Fair prices begin with fair measurement.",
  icons: {
    icon: "/logos/mark.svg",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} ${outfit.variable} ${notoBengali.variable} h-full`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col font-sans antialiased">
        {/* Theme + language class before paint (avoids FOUC; not a React <script> child). */}
        <Script
          id="fosholnama-prefs-boot"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var raw=localStorage.getItem("fosholnama-prefs-v1");if(!raw)return;var p=JSON.parse(raw);var t=p&&p.theme;var dark=t==="dark"||(t==="system"&&window.matchMedia("(prefers-color-scheme: dark)").matches);var root=document.documentElement;root.classList.toggle("dark",!!dark);if(p&&p.language==="bn"){root.classList.add("lang-bn");root.lang="bn";}}catch(e){}})();`,
          }}
        />
        <AppProvider>
          <AppMotionProvider>{children}</AppMotionProvider>
        </AppProvider>
      </body>
    </html>
  );
}
