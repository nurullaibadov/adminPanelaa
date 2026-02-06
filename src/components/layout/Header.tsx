import { useTheme } from "@/contexts/ThemeContext";
import { useLanguage, type Language } from "@/contexts/LanguageContext";
import { cn } from "@/lib/utils";
import { Moon, Sun, Globe, Bell, LogOut, Settings, User } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";

export function Header() {
  const { theme, toggleTheme } = useTheme();
  const { t, language, setLanguage } = useLanguage();
  const [showNotificationDropdown, setShowNotificationDropdown] =
    useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const languages: { code: Language; label: string }[] = [
    { code: "en", label: "English" },
    { code: "es", label: "Español" },
    { code: "fr", label: "Français" },
    { code: "ar", label: "العربية" },
  ];

  const unreadNotifications = 3;

  return (
    <header className="sticky top-0 z-20 border-b border-border bg-card">
      <div className="flex h-16 items-center justify-between px-6">
        <div className="text-sm text-muted-foreground">
          {/* Admin Panel Title or Breadcrumb can go here */}
        </div>

        <div className="flex items-center gap-2">
          {/* Language Switcher */}
          <div className="relative group">
            <button
              className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:bg-secondary"
              title={t("settings.language")}
            >
              <Globe size={18} />
              <span className="hidden sm:inline uppercase">{language}</span>
            </button>

            <div className="absolute right-0 mt-0 w-40 rounded-lg border border-border bg-card shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => setLanguage(lang.code)}
                  className={cn(
                    "w-full text-left px-4 py-2 text-sm transition-colors first:rounded-t-lg last:rounded-b-lg",
                    language === lang.code
                      ? "bg-primary text-primary-foreground"
                      : "hover:bg-secondary",
                  )}
                >
                  {lang.label}
                </button>
              ))}
            </div>
          </div>

          {/* Theme Switcher */}
          <button
            onClick={toggleTheme}
            className="rounded-lg p-2 transition-colors hover:bg-secondary"
            title={t("settings.theme")}
            aria-label="Toggle theme"
          >
            {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
          </button>

          {/* Notifications */}
          <div className="relative">
            <button
              onClick={() =>
                setShowNotificationDropdown(!showNotificationDropdown)
              }
              className="relative rounded-lg p-2 transition-colors hover:bg-secondary"
              title="Notifications"
            >
              <Bell size={18} />
              {unreadNotifications > 0 && (
                <span className="absolute top-0 right-0 h-5 w-5 rounded-full bg-red-500 text-white text-xs flex items-center justify-center font-bold">
                  {unreadNotifications}
                </span>
              )}
            </button>

            {showNotificationDropdown && (
              <div className="absolute right-0 mt-2 w-80 rounded-lg border border-border bg-card shadow-lg">
                <div className="border-b border-border p-4 flex items-center justify-between">
                  <h3 className="font-semibold">Notifications</h3>
                  <Link
                    to="/notifications"
                    className="text-xs text-primary hover:underline"
                  >
                    View all
                  </Link>
                </div>
                <div className="max-h-96 overflow-y-auto">
                  {[
                    {
                      icon: "📦",
                      title: "New Order",
                      msg: "Order #1234 placed",
                      color: "blue",
                    },
                    {
                      icon: "⚠️",
                      title: "Low Stock",
                      msg: "5 items running low",
                      color: "orange",
                    },
                    {
                      icon: "⭐",
                      title: "New Review",
                      msg: "5-star review received",
                      color: "yellow",
                    },
                  ].map((notif, idx) => (
                    <div
                      key={idx}
                      className="border-b border-border p-4 hover:bg-secondary/30 transition-colors cursor-pointer"
                    >
                      <p className="text-sm font-medium">{notif.title}</p>
                      <p className="text-xs text-muted-foreground">
                        {notif.msg}
                      </p>
                    </div>
                  ))}
                </div>
                <div className="border-t border-border p-3">
                  <Link
                    to="/notifications"
                    className="block text-center text-sm text-primary hover:underline font-medium"
                  >
                    See all notifications
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* User Profile Menu */}
          <div className="relative ml-2 border-l border-border pl-2">
            <button
              onClick={() => setShowProfileMenu(!showProfileMenu)}
              className="flex items-center gap-2 rounded-lg px-2 py-2 transition-colors hover:bg-secondary"
            >
              <div className="hidden sm:block text-right">
                <p className="text-xs text-muted-foreground">Sarah</p>
              </div>
              <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center text-sm font-bold text-primary-foreground">
                SA
              </div>
            </button>

            {showProfileMenu && (
              <div className="absolute right-0 mt-2 w-48 rounded-lg border border-border bg-card shadow-lg">
                <Link
                  to="/profile"
                  className="flex items-center gap-3 w-full px-4 py-3 text-sm hover:bg-secondary/30 transition-colors border-b border-border"
                >
                  <User size={16} />
                  View Profile
                </Link>
                <Link
                  to="/settings"
                  className="flex items-center gap-3 w-full px-4 py-3 text-sm hover:bg-secondary/30 transition-colors border-b border-border"
                >
                  <Settings size={16} />
                  Settings
                </Link>
                <button className="flex items-center gap-3 w-full px-4 py-3 text-sm hover:bg-destructive/10 text-destructive transition-colors">
                  <LogOut size={16} />
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
