import { MainLayout } from "@/components/layout/MainLayout";
import { useLanguage, type Language } from "@/contexts/LanguageContext";
import { useTheme } from "@/contexts/ThemeContext";
import { Moon, Sun, Globe, Save, LogOut } from "lucide-react";

export default function Settings() {
  const { t, language, setLanguage } = useLanguage();
  const { theme, toggleTheme } = useTheme();

  const languages: { code: Language; label: string; flag: string }[] = [
    { code: "en", label: "English", flag: "🇺🇸" },
    { code: "es", label: "Español", flag: "🇪🇸" },
    { code: "fr", label: "Français", flag: "🇫🇷" },
    { code: "ar", label: "العربية", flag: "🇸🇦" },
  ];

  return (
    <MainLayout>
      <div className="max-w-2xl space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold">{t("settings")}</h1>
          <p className="text-muted-foreground mt-1">
            Customize your admin panel preferences
          </p>
        </div>

        {/* Theme Settings */}
        <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
          <div className="mb-6">
            <h2 className="text-lg font-semibold flex items-center gap-2 mb-2">
              <Sun size={20} />
              {t("settings.theme")}
            </h2>
            <p className="text-sm text-muted-foreground">
              Choose your preferred color theme
            </p>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <button
                onClick={() => {
                  if (theme === "dark") toggleTheme();
                }}
                className={`flex flex-1 items-center gap-4 rounded-lg border-2 p-4 transition-all ${
                  theme === "light"
                    ? "border-primary bg-secondary/30"
                    : "border-border hover:border-primary/50"
                }`}
              >
                <Sun size={24} className="text-yellow-500" />
                <div className="text-left">
                  <p className="font-medium">{t("light")}</p>
                  <p className="text-sm text-muted-foreground">
                    Bright and clean interface
                  </p>
                </div>
              </button>

              <button
                onClick={() => {
                  if (theme === "light") toggleTheme();
                }}
                className={`flex flex-1 items-center gap-4 rounded-lg border-2 p-4 transition-all ${
                  theme === "dark"
                    ? "border-primary bg-secondary/30"
                    : "border-border hover:border-primary/50"
                }`}
              >
                <Moon size={24} className="text-blue-500" />
                <div className="text-left">
                  <p className="font-medium">{t("dark")}</p>
                  <p className="text-sm text-muted-foreground">
                    Dark mode for reduced eye strain
                  </p>
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Language Settings */}
        <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
          <div className="mb-6">
            <h2 className="text-lg font-semibold flex items-center gap-2 mb-2">
              <Globe size={20} />
              {t("settings.language")}
            </h2>
            <p className="text-sm text-muted-foreground">
              Select your preferred language
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {languages.map((lang) => (
              <button
                key={lang.code}
                onClick={() => setLanguage(lang.code)}
                className={`flex items-center gap-3 rounded-lg border-2 p-4 transition-all text-left ${
                  language === lang.code
                    ? "border-primary bg-secondary/30"
                    : "border-border hover:border-primary/50"
                }`}
              >
                <span className="text-2xl">{lang.flag}</span>
                <div>
                  <p className="font-medium">{lang.label}</p>
                  <p className="text-xs text-muted-foreground uppercase">
                    {lang.code}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Account Settings */}
        <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
          <div className="mb-6">
            <h2 className="text-lg font-semibold mb-2">
              {t("settings.account")}
            </h2>
            <p className="text-sm text-muted-foreground">
              Manage your account information
            </p>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">
                Full Name
              </label>
              <input
                type="text"
                placeholder="Admin User"
                className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                {t("customers.email")}
              </label>
              <input
                type="email"
                placeholder="admin@example.com"
                className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                {t("customers.phone")}
              </label>
              <input
                type="tel"
                placeholder="+1 234-567-8900"
                className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <button className="w-full flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2 text-primary-foreground font-medium hover:bg-primary/90 transition-colors mt-6">
              <Save size={18} />
              {t("save")}
            </button>
          </div>
        </div>

        {/* Danger Zone */}
        <div className="rounded-lg border-2 border-destructive/30 bg-destructive/5 p-6">
          <div className="mb-6">
            <h2 className="text-lg font-semibold text-destructive mb-2">
              Danger Zone
            </h2>
            <p className="text-sm text-muted-foreground">
              Irreversible actions
            </p>
          </div>

          <button className="flex items-center justify-center gap-2 rounded-lg bg-destructive/10 px-4 py-2 text-destructive font-medium hover:bg-destructive/20 transition-colors">
            <LogOut size={18} />
            {t("logout")}
          </button>
        </div>
      </div>
    </MainLayout>
  );
}
