"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence } from "framer-motion";
import { Home, Dumbbell, Timer, Map, LayoutGrid } from "lucide-react";
import { cn } from "@/lib/utils";
import { useAppStore } from "@/store/useAppStore";
import { ProfilePicker } from "@/components/ProfilePicker";

const NAV = [
  { href: "/", label: "Home", icon: Home },
  { href: "/workout", label: "Workout", icon: Dumbbell },
  { href: "/timers", label: "Timers", icon: Timer },
  { href: "/strategy", label: "Strategy", icon: Map },
  { href: "/more", label: "More", icon: LayoutGrid },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const { theme, athlete } = useAppStore((s) => s.settings);
  const [hydrated, setHydrated] = useState(false);
  const pathname = usePathname();

  useEffect(() => setHydrated(true), []);

  useEffect(() => {
    document.documentElement.classList.toggle("light", theme === "light");
  }, [theme]);

  useEffect(() => {
    if ("serviceWorker" in navigator && process.env.NODE_ENV === "production") {
      navigator.serviceWorker.register("/sw.js").catch(() => {});
    }
  }, []);

  return (
    <div className="relative z-10 mx-auto min-h-dvh w-full max-w-lg">
      {/* Avoid hydration flash of stale persisted UI */}
      <main className={cn("px-4 pt-4 pb-safe transition-opacity", hydrated ? "opacity-100" : "opacity-0")}>
        {children}
      </main>

      <AnimatePresence>{hydrated && !athlete && <ProfilePicker />}</AnimatePresence>

      <nav className="fixed bottom-0 left-1/2 z-50 w-full max-w-lg -translate-x-1/2">
        <div className="glass mx-3 mb-2 rounded-3xl nav-safe">
          <div className="flex items-center justify-around py-2">
            {NAV.map(({ href, label, icon: Icon }) => {
              const active = pathname === href || (href !== "/" && pathname.startsWith(href));
              return (
                <Link
                  key={href}
                  href={href}
                  className={cn(
                    "flex flex-col items-center gap-0.5 rounded-2xl px-3 py-1.5 transition-colors",
                    active ? "text-accent" : "text-muted hover:text-foreground"
                  )}
                >
                  <Icon size={22} strokeWidth={active ? 2.4 : 1.8} />
                  <span className="text-[10px] font-medium">{label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </nav>
    </div>
  );
}
