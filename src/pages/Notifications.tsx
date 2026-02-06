import { MainLayout } from "@/components/layout/MainLayout";
import { useLanguage } from "@/contexts/LanguageContext";
import {
  Trash2,
  Check,
  AlertCircle,
  CheckCircle2,
  Info,
  TrendingUp,
  Package,
  Users,
  DollarSign,
} from "lucide-react";
import { useState } from "react";

const mockNotifications = [
  {
    id: 1,
    type: "alert",
    icon: AlertCircle,
    title: "Low Stock Alert",
    message: "5 products are running low on inventory",
    time: "5 minutes ago",
    read: false,
    color: "orange",
  },
  {
    id: 2,
    type: "success",
    icon: CheckCircle2,
    title: "Order Completed",
    message: "Order #1005 has been successfully delivered",
    time: "1 hour ago",
    read: false,
    color: "green",
  },
  {
    id: 3,
    type: "info",
    icon: Info,
    title: "New Review Received",
    message: "Customer left a 5-star review on Wireless Headphones",
    time: "2 hours ago",
    read: true,
    color: "blue",
  },
  {
    id: 4,
    type: "alert",
    icon: AlertCircle,
    title: "Campaign Performance",
    message: "Spring Sale 2024 campaign reached 10K impressions!",
    time: "3 hours ago",
    read: true,
    color: "purple",
  },
  {
    id: 5,
    type: "success",
    icon: CheckCircle2,
    title: "Payment Received",
    message: "Invoice #INV-2024-001 payment of $5,420 received",
    time: "5 hours ago",
    read: true,
    color: "green",
  },
  {
    id: 6,
    type: "info",
    icon: Info,
    title: "Team Member Joined",
    message: "New team member Emma Johnson has joined the workspace",
    time: "Yesterday",
    read: true,
    color: "blue",
  },
  {
    id: 7,
    type: "alert",
    icon: AlertCircle,
    title: "Backup Completed",
    message: "Daily backup was successfully completed",
    time: "Yesterday",
    read: true,
    color: "green",
  },
];

const NotificationItem = ({ notification, onDelete, onRead }: any) => {
  const Icon = notification.icon;

  const colorMap: Record<string, string> = {
    orange:
      "bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400",
    green:
      "bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400",
    blue: "bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400",
    purple:
      "bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400",
  };

  return (
    <div
      className={`p-4 rounded-lg border transition-all ${notification.read ? "border-border bg-card" : "border-primary/20 bg-primary/5"}`}
    >
      <div className="flex items-start gap-4">
        <div
          className={`p-2.5 rounded-lg flex-shrink-0 ${colorMap[notification.color] || colorMap.blue}`}
        >
          <Icon size={20} />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-1">
            <h3
              className={`font-semibold text-sm ${!notification.read ? "text-foreground" : "text-muted-foreground"}`}
            >
              {notification.title}
            </h3>
            {!notification.read && (
              <span className="flex-shrink-0 h-2 w-2 rounded-full bg-primary mt-1.5" />
            )}
          </div>
          <p className="text-sm text-muted-foreground mb-2">
            {notification.message}
          </p>
          <p className="text-xs text-muted-foreground">{notification.time}</p>
        </div>
        <div className="flex items-center gap-2 flex-shrink-0">
          {!notification.read && (
            <button
              onClick={() => onRead(notification.id)}
              className="p-2 rounded-lg hover:bg-secondary transition-colors text-muted-foreground hover:text-foreground"
              title="Mark as read"
            >
              <Check size={16} />
            </button>
          )}
          <button
            onClick={() => onDelete(notification.id)}
            className="p-2 rounded-lg hover:bg-destructive/10 transition-colors text-muted-foreground hover:text-destructive"
            title="Delete"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default function Notifications() {
  const { t } = useLanguage();
  const [notifications, setNotifications] = useState(mockNotifications);
  const [filter, setFilter] = useState("all");

  const handleDelete = (id: number) => {
    setNotifications(notifications.filter((n) => n.id !== id));
  };

  const handleRead = (id: number) => {
    setNotifications(
      notifications.map((n) => (n.id === id ? { ...n, read: true } : n)),
    );
  };

  const filteredNotifications =
    filter === "unread" ? notifications.filter((n) => !n.read) : notifications;
  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <MainLayout>
      <div className="max-w-2xl space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Notifications</h1>
            <p className="text-muted-foreground mt-1">
              Stay updated with the latest activity
            </p>
          </div>
          {unreadCount > 0 && (
            <button className="px-4 py-2 rounded-lg bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors text-sm">
              Mark all as read
            </button>
          )}
        </div>

        {/* Notification Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="rounded-lg border border-border bg-card p-4 shadow-sm">
            <p className="text-sm text-muted-foreground mb-1">Total</p>
            <p className="text-2xl font-bold">{notifications.length}</p>
          </div>
          <div className="rounded-lg border border-border bg-card p-4 shadow-sm">
            <p className="text-sm text-muted-foreground mb-1">Unread</p>
            <p className="text-2xl font-bold text-primary">{unreadCount}</p>
          </div>
          <div className="rounded-lg border border-border bg-card p-4 shadow-sm">
            <p className="text-sm text-muted-foreground mb-1">Alerts</p>
            <p className="text-2xl font-bold">
              {notifications.filter((n) => n.type === "alert").length}
            </p>
          </div>
          <div className="rounded-lg border border-border bg-card p-4 shadow-sm">
            <p className="text-sm text-muted-foreground mb-1">Read</p>
            <p className="text-2xl font-bold">
              {notifications.filter((n) => n.read).length}
            </p>
          </div>
        </div>

        {/* Filters */}
        <div className="flex gap-2">
          <button
            onClick={() => setFilter("all")}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              filter === "all"
                ? "bg-primary text-primary-foreground"
                : "border border-border hover:bg-secondary"
            }`}
          >
            All
          </button>
          <button
            onClick={() => setFilter("unread")}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              filter === "unread"
                ? "bg-primary text-primary-foreground"
                : "border border-border hover:bg-secondary"
            }`}
          >
            Unread ({unreadCount})
          </button>
        </div>

        {/* Notifications List */}
        <div className="space-y-3">
          {filteredNotifications.length > 0 ? (
            filteredNotifications.map((notification) => (
              <NotificationItem
                key={notification.id}
                notification={notification}
                onDelete={handleDelete}
                onRead={handleRead}
              />
            ))
          ) : (
            <div className="text-center py-12 rounded-lg border border-border bg-card">
              <CheckCircle2
                size={48}
                className="mx-auto text-green-600 dark:text-green-400 mb-4"
              />
              <p className="text-lg font-semibold mb-2">All caught up!</p>
              <p className="text-muted-foreground">
                You have no {filter === "unread" ? "unread" : ""} notifications
              </p>
            </div>
          )}
        </div>
      </div>
    </MainLayout>
  );
}
