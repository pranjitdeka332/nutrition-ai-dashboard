import {
  Activity,
  ChartLine,
  Salad,
  Scale,
  Settings,
  Utensils,
  type LucideIcon,
} from "lucide-react";

export type NavItem = {
  label: string;
  href: string;
  icon: LucideIcon;
  mobile?: boolean;
};

export const mainNavItems: NavItem[] = [
  { label: "Dashboard", href: "/", icon: Activity, mobile: true },
  { label: "Meals", href: "/meals", icon: Utensils, mobile: true },
  { label: "Nutrition", href: "/nutrition", icon: Salad },
  { label: "Weight", href: "/weight", icon: Scale, mobile: true },
  { label: "Analytics", href: "/analytics", icon: ChartLine, mobile: true },
  { label: "Settings", href: "/settings", icon: Settings },
];

export const mobileNavItems = mainNavItems.filter((item) => item.mobile);

export function isActiveNavPath(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}
