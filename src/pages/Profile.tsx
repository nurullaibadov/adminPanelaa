import { MainLayout } from "@/components/layout/MainLayout";
import { useLanguage } from "@/contexts/LanguageContext";
import {
  Camera,
  Lock,
  Smartphone,
  Fingerprint,
  Copy,
  Check,
  Shield,
  LogOut,
  Download,
} from "lucide-react";
import { useState } from "react";

export default function Profile() {
  const { t } = useLanguage();
  const [faceIDEnabled, setFaceIDEnabled] = useState(true);
  const [biometricEnabled, setBiometricEnabled] = useState(false);
  const [copied, setCopied] = useState(false);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <MainLayout>
      <div className="max-w-4xl space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold">{t("profile")}</h1>
          <p className="text-muted-foreground mt-1">
            Manage your profile, security, and preferences
          </p>
        </div>

        {/* Profile Card */}
        <div className="rounded-lg border border-border bg-card shadow-sm overflow-hidden">
          <div className="h-32 bg-gradient-to-r from-primary via-primary/80 to-accent relative" />
          <div className="px-6 pb-6">
            <div className="flex flex-col md:flex-row md:items-end gap-4 -mt-16 mb-6 relative z-10">
              <div className="relative">
                <div className="h-32 w-32 rounded-xl bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center text-4xl font-bold text-primary-foreground shadow-lg border-4 border-card">
                  SA
                </div>
                <button className="absolute bottom-0 right-0 p-2 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors shadow-md">
                  <Camera size={18} />
                </button>
              </div>
              <div className="flex-1">
                <h2 className="text-3xl font-bold">Sarah Anderson</h2>
                <p className="text-muted-foreground flex items-center gap-2 mt-1">
                  <Shield
                    size={16}
                    className="text-green-600 dark:text-green-400"
                  />
                  Admin • Verified
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm text-muted-foreground">Member since</p>
                <p className="text-lg font-semibold">June 10, 2023</p>
              </div>
            </div>

            {/* Personal Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  value="Sarah Anderson"
                  className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  value="sarah@example.com"
                  className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  value="+1 (555) 234-5678"
                  className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">
                  Location
                </label>
                <input
                  type="text"
                  value="San Francisco, CA"
                  className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium mb-2">Bio</label>
                <textarea
                  value="Passionate about building amazing products and leading great teams. Coffee enthusiast and tech innovator."
                  rows={3}
                  className="w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
            </div>

            <button className="mt-6 px-6 py-2 rounded-lg bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors">
              Save Changes
            </button>
          </div>
        </div>

        {/* Security Section */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Lock size={24} />
            Security & Authentication
          </h2>

          {/* Face ID */}
          <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-blue-100 dark:bg-blue-900/30">
                  <Camera
                    size={24}
                    className="text-blue-600 dark:text-blue-400"
                  />
                </div>
                <div>
                  <h3 className="font-semibold">Face ID Authentication</h3>
                  <p className="text-sm text-muted-foreground">
                    Secure login using facial recognition
                  </p>
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={faceIDEnabled}
                  onChange={(e) => setFaceIDEnabled(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/20 dark:peer-focus:ring-primary/30 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-primary" />
              </label>
            </div>

            {faceIDEnabled && (
              <div className="space-y-4">
                <div className="p-4 rounded-lg bg-green-50 dark:bg-green-900/10 border border-green-200 dark:border-green-900/30">
                  <p className="text-sm text-green-800 dark:text-green-300 flex items-center gap-2">
                    <Check size={16} />
                    Face ID is active and enrolled
                  </p>
                </div>
                <button className="w-full px-4 py-2 rounded-lg border border-border hover:bg-secondary transition-colors font-medium">
                  Re-enroll Face ID
                </button>
              </div>
            )}

            {!faceIDEnabled && (
              <button className="w-full px-4 py-2 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors font-medium">
                Enable Face ID
              </button>
            )}
          </div>

          {/* Biometric Authentication */}
          <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-purple-100 dark:bg-purple-900/30">
                  <Fingerprint
                    size={24}
                    className="text-purple-600 dark:text-purple-400"
                  />
                </div>
                <div>
                  <h3 className="font-semibold">Fingerprint Authentication</h3>
                  <p className="text-sm text-muted-foreground">
                    Use your fingerprint for quick access
                  </p>
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={biometricEnabled}
                  onChange={(e) => setBiometricEnabled(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/20 dark:peer-focus:ring-primary/30 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-primary" />
              </label>
            </div>

            {!biometricEnabled && (
              <button className="w-full px-4 py-2 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors font-medium">
                Enable Fingerprint
              </button>
            )}
          </div>

          {/* Two-Factor Authentication */}
          <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-orange-100 dark:bg-orange-900/30">
                  <Smartphone
                    size={24}
                    className="text-orange-600 dark:text-orange-400"
                  />
                </div>
                <div>
                  <h3 className="font-semibold">Two-Factor Authentication</h3>
                  <p className="text-sm text-muted-foreground">
                    Add an extra layer of security
                  </p>
                </div>
              </div>
            </div>
            <div className="p-4 rounded-lg bg-green-50 dark:bg-green-900/10 border border-green-200 dark:border-green-900/30 mb-4">
              <p className="text-sm text-green-800 dark:text-green-300 flex items-center gap-2">
                <Check size={16} />
                2FA is enabled via SMS and authenticator app
              </p>
            </div>
            <button className="w-full px-4 py-2 rounded-lg border border-border hover:bg-secondary transition-colors font-medium">
              Manage 2FA Settings
            </button>
          </div>
        </div>

        {/* API Keys & Sessions */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold">API & Sessions</h2>

          {/* API Key */}
          <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
            <h3 className="font-semibold mb-4">API Key</h3>
            <div className="flex gap-2 mb-4">
              <div className="flex-1 px-4 py-3 rounded-lg border border-border bg-background font-mono text-sm text-muted-foreground truncate">
                REPLACE_WITH_YOUR_STRIPE_KEY
              </div>
              <button
                onClick={() =>
                  copyToClipboard("REPLACE_WITH_YOUR_STRIPE_KEY")
                }
                className="px-4 py-3 rounded-lg border border-border hover:bg-secondary transition-colors"
              >
                {copied ? <Check size={18} /> : <Copy size={18} />}
              </button>
            </div>
            <button className="px-4 py-2 rounded-lg border border-border hover:bg-secondary transition-colors font-medium text-sm">
              Regenerate Key
            </button>
          </div>

          {/* Active Sessions */}
          <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
            <h3 className="font-semibold mb-4">Active Sessions</h3>
            <div className="space-y-3">
              {[
                {
                  device: "MacBook Pro",
                  browser: "Chrome",
                  location: "San Francisco, CA",
                  time: "Current",
                  ip: "192.168.1.1",
                },
                {
                  device: "iPhone 14 Pro",
                  browser: "Safari",
                  location: "San Francisco, CA",
                  time: "2 hours ago",
                  ip: "192.168.1.2",
                },
                {
                  device: "iPad",
                  browser: "Safari",
                  location: "San Francisco, CA",
                  time: "Yesterday",
                  ip: "192.168.1.3",
                },
              ].map((session, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between p-3 rounded-lg border border-border bg-secondary/30"
                >
                  <div className="flex-1">
                    <p className="font-medium text-sm">{session.device}</p>
                    <p className="text-xs text-muted-foreground">
                      {session.browser} • {session.location} • {session.ip}
                    </p>
                  </div>
                  <div className="text-right mr-4">
                    <p className="text-xs text-muted-foreground">
                      {session.time}
                    </p>
                  </div>
                  <button className="px-3 py-2 rounded-lg border border-border hover:bg-destructive/10 text-destructive transition-colors text-xs font-medium">
                    Sign out
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Danger Zone */}
        <div className="rounded-lg border-2 border-destructive/30 bg-destructive/5 p-6">
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-destructive">Danger Zone</h2>

            <button className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg border border-destructive/50 text-destructive hover:bg-destructive/10 transition-colors font-medium">
              <LogOut size={18} />
              Sign Out Everywhere
            </button>

            <button className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg border border-destructive/50 text-destructive hover:bg-destructive/10 transition-colors font-medium">
              <Download size={18} />
              Delete Account
            </button>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
