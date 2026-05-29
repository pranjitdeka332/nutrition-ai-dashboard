"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { mainNavItems } from "@/lib/navigation";
import { cn } from "@/lib/utils";

type AppSidebarProps = {
  consistencyScore?: number;
};

export function AppSidebar({ consistencyScore = 0 }: AppSidebarProps) {
  const pathname = usePathname();

  return (
    <aside className="hidden h-full w-72 shrink-0 border-r border-border/70 bg-sidebar/80 p-5 backdrop-blur-md lg:block">
      <div className="flex h-full flex-col">
        <div className="mb-8">
          <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">Nourish AI</p>
          <h1 className="mt-2 text-xl font-semibold">Performance Nutrition</h1>
        </div>

        <nav className="space-y-1">
          {mainNavItems.map(({ label, href, icon: Icon }) => {
            const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                className={cn(
                  "flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm transition-all",
                  active
                    ? "bg-primary/20 text-primary"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground",
                )}
              >
                <Icon className="h-4 w-4" />
                {label}
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto rounded-xl border border-border/70 bg-card/80 p-4">
          <p className="text-xs uppercase tracking-wider text-muted-foreground">Weekly Consistency</p>
          <p className="mt-1 text-2xl font-semibold">{Math.round(consistencyScore)}%</p>
          <p className="mt-1 text-xs text-muted-foreground">
            Based on your clean meal ratio and daily log score.
          </p>
        </div>
      </div>
    </aside>
  );
}
