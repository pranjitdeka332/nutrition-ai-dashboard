"use client";

import { format } from "date-fns";
import { Bell, Menu } from "lucide-react";
import { usePathname } from "next/navigation";
import { useState } from "react";

import { signOutAction } from "@/app/(auth)/actions";
import { MobileSidebar } from "@/components/layout/mobile-sidebar";
import { Button } from "@/components/ui/button";

type TopNavbarProps = {
  userEmail: string;
};

const routeMeta: Record<string, { title: string; subtitle: string }> = {
  "/": { title: "Dashboard", subtitle: "Daily overview" },
  "/meals": { title: "Meals", subtitle: "Meal tracking" },
  "/nutrition": { title: "Nutrition", subtitle: "Macro targets" },
  "/weight": { title: "Weight", subtitle: "Bodyweight logs" },
  "/analytics": { title: "Analytics", subtitle: "Trends & insights" },
  "/settings": { title: "Settings", subtitle: "Profile & targets" },
};

export function TopNavbar({ userEmail }: TopNavbarProps) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const meta = routeMeta[pathname] ?? { title: "Nutrition Tracker", subtitle: "Performance nutrition" };

  return (
    <>
      <header className="sticky top-0 z-20 border-b border-border/70 bg-background/80 px-4 py-3 backdrop-blur-md sm:px-6">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 lg:hidden">
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="rounded-full"
              onClick={() => setMenuOpen(true)}
            >
              <Menu className="h-5 w-5" />
            </Button>
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{meta.title}</p>
            <h2 className="text-base font-semibold sm:text-lg">
              {pathname === "/" ? format(new Date(), "EEEE, MMMM d") : meta.subtitle}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <p className="hidden max-w-[180px] truncate text-xs text-muted-foreground sm:block">
              {userEmail}
            </p>
            <Button variant="outline" size="icon" className="rounded-full" type="button" disabled>
              <Bell className="h-4 w-4" />
            </Button>
            <form action={signOutAction}>
              <Button type="submit" variant="ghost" className="text-xs">
                Sign out
              </Button>
            </form>
          </div>
        </div>
      </header>
      <MobileSidebar open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
