import { Link, useLocation } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import { cn } from "@/lib/utils";
import {
  BarChart3,
  Package,
  ShoppingCart,
  Users,
  FileText,
  Settings,
  Menu,
  TrendingUp,
  Percent,
  Star,
  Mail,
  Shield,
  Activity,
  BoxesIcon,
} from "lucide-react";
import { useState } from "react";

const navItems = [
  { id: "dashboard", path: "/", icon: BarChart3, label: "Dashboard" },
  { id: "analytics", path: "/analytics", icon: TrendingUp, label: "Analytics" },
  { id: "products", path: "/products", icon: Package, label: "Products" },
  { id: "inventory", path: "/inventory", icon: BoxesIcon, label: "Inventory" },
  { id: "orders", path: "/orders", icon: ShoppingCart, label: "Orders" },
  { id: "customers", path: "/customers", icon: Users, label: "Customers" },
  { id: "discounts", path: "/discounts", icon: Percent, label: "Discounts" },
  { id: "reviews", path: "/reviews", icon: Star, label: "Reviews" },
  { id: "campaigns", path: "/campaigns", icon: Mail, label: "Campaigns" },
  { id: "blog", path: "/blog", icon: FileText, label: "Blog" },
  { id: "team", path: "/team", icon: Shield, label: "Team" },
  { id: "logs", path: "/logs", icon: Activity, label: "Activity Logs" },
  { id: "settings", path: "/settings", icon: Settings, label: "Settings" },
];

export function Sidebar() {
  const { t } = useLanguage();
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="md:hidden fixed top-4 left-4 z-40 p-2 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90"
      >
        <Menu size={20} />
      </button>

      <div
        className={cn(
          "fixed inset-y-0 left-0 z-30 w-64 border-r border-border bg-card transition-transform duration-200 md:relative md:translate-x-0",
          isOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex h-16 items-center justify-between border-b border-border px-6">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center text-sm font-bold text-primary-foreground">
              A
            </div>
            <div className="text-xl font-bold text-primary">Admin</div>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="md:hidden text-muted-foreground hover:text-foreground"
          >
            ✕
          </button>
        </div>

        <nav className="space-y-1 p-4 overflow-y-auto max-h-[calc(100vh-8rem)]">
          {/* Main Section */}
          <div className="mb-6">
            <p className="text-xs font-semibold text-muted-foreground px-2 mb-2 uppercase">
              Main
            </p>
            {navItems.slice(0, 2).map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;

              return (
                <Link
                  key={item.id}
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-4 py-2.5 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-primary text-primary-foreground"
                      : "text-foreground hover:bg-secondary",
                  )}
                >
                  <Icon size={18} />
                  {item.label}
                </Link>
              );
            })}
          </div>

          {/* Business Section */}
          <div className="mb-6">
            <p className="text-xs font-semibold text-muted-foreground px-2 mb-2 uppercase">
              Business
            </p>
            {navItems.slice(2, 8).map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;

              return (
                <Link
                  key={item.id}
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-4 py-2.5 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-primary text-primary-foreground"
                      : "text-foreground hover:bg-secondary",
                  )}
                >
                  <Icon size={18} />
                  {item.label}
                </Link>
              );
            })}
          </div>

          {/* Management Section */}
          <div className="mb-6">
            <p className="text-xs font-semibold text-muted-foreground px-2 mb-2 uppercase">
              Management
            </p>
            {navItems.slice(8, 12).map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;

              return (
                <Link
                  key={item.id}
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-4 py-2.5 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-primary text-primary-foreground"
                      : "text-foreground hover:bg-secondary",
                  )}
                >
                  <Icon size={18} />
                  {item.label}
                </Link>
              );
            })}
          </div>

          {/* Settings Section */}
          <div>
            <p className="text-xs font-semibold text-muted-foreground px-2 mb-2 uppercase">
              Settings
            </p>
            {navItems.slice(12).map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;

              return (
                <Link
                  key={item.id}
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-4 py-2.5 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-primary text-primary-foreground"
                      : "text-foreground hover:bg-secondary",
                  )}
                >
                  <Icon size={18} />
                  {item.label}
                </Link>
              );
            })}
          </div>
        </nav>
      </div>

      {isOpen && (
        <div
          className="fixed inset-0 z-20 bg-black/50 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
}
