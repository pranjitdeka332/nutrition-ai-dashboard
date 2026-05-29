import type { ReactNode } from "react";

import { AppSidebar } from "@/components/layout/app-sidebar";
import { MobileBottomNav } from "@/components/layout/mobile-bottom-nav";
import { TopNavbar } from "@/components/layout/top-navbar";

type AppShellProps = {
  userEmail: string;
  consistencyScore?: number;
  children: ReactNode;
};

export function AppShell({ userEmail, consistencyScore, children }: AppShellProps) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="flex min-h-screen">
        <AppSidebar consistencyScore={consistencyScore} />
        <div className="flex min-h-screen flex-1 flex-col">
          <TopNavbar userEmail={userEmail} />
          <main className="flex-1 px-4 pb-24 pt-5 sm:px-6 lg:px-8 lg:pb-8">{children}</main>
        </div>
      </div>
      <MobileBottomNav />
    </div>
  );
}
