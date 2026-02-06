import { MainLayout } from "@/components/layout/MainLayout";
import { useLanguage } from "@/contexts/LanguageContext";
import { Search, Download, Filter } from "lucide-react";
import { Plus, Edit, Trash2, Eye, Share2 } from "lucide-react";

const mockActivityLogs = [
  {
    id: 1,
    timestamp: "2024-01-16 14:32:15",
    user: "Sarah Anderson",
    action: "Created Product",
    target: "Wireless Earbuds",
    type: "create",
    ip: "192.168.1.100",
  },
  {
    id: 2,
    timestamp: "2024-01-16 14:15:42",
    user: "Michael Chen",
    action: "Updated Order",
    target: "Order #1005",
    type: "update",
    ip: "192.168.1.101",
  },
  {
    id: 3,
    timestamp: "2024-01-16 13:58:20",
    user: "Emma Rodriguez",
    action: "Deleted Product",
    target: "Old Widget",
    type: "delete",
    ip: "192.168.1.102",
  },
  {
    id: 4,
    timestamp: "2024-01-16 13:42:55",
    user: "Sarah Anderson",
    action: "Created Discount",
    target: "SAVE25",
    type: "create",
    ip: "192.168.1.100",
  },
  {
    id: 5,
    timestamp: "2024-01-16 13:25:30",
    user: "Lisa Martinez",
    action: "Sent Campaign",
    target: "Spring Sale 2024",
    type: "execute",
    ip: "192.168.1.103",
  },
  {
    id: 6,
    timestamp: "2024-01-16 12:48:15",
    user: "James Wilson",
    action: "Exported Report",
    target: "Sales Report",
    type: "export",
    ip: "192.168.1.104",
  },
  {
    id: 7,
    timestamp: "2024-01-16 12:30:45",
    user: "Sarah Anderson",
    action: "Updated Settings",
    target: "Store Settings",
    type: "update",
    ip: "192.168.1.100",
  },
  {
    id: 8,
    timestamp: "2024-01-16 11:55:20",
    user: "Michael Chen",
    action: "Reviewed Product",
    target: "5-Star Review",
    type: "review",
    ip: "192.168.1.101",
  },
  {
    id: 9,
    timestamp: "2024-01-16 11:20:35",
    user: "Emma Rodriguez",
    action: "Created Blog Post",
    target: "New Tutorial",
    type: "create",
    ip: "192.168.1.102",
  },
  {
    id: 10,
    timestamp: "2024-01-16 10:45:10",
    user: "Sarah Anderson",
    action: "Invited User",
    target: "newuser@example.com",
    type: "create",
    ip: "192.168.1.100",
  },
];

const getActionIcon = (type: string) => {
  switch (type) {
    case "create":
      return <Plus size={16} className="text-green-600 dark:text-green-400" />;
    case "update":
      return <Edit size={16} className="text-blue-600 dark:text-blue-400" />;
    case "delete":
      return <Trash2 size={16} className="text-red-600 dark:text-red-400" />;
    case "view":
      return <Eye size={16} className="text-gray-600 dark:text-gray-400" />;
    case "execute":
      return (
        <Share2 size={16} className="text-purple-600 dark:text-purple-400" />
      );
    default:
      return <Edit size={16} className="text-gray-600 dark:text-gray-400" />;
  }
};

const getActionColor = (type: string) => {
  switch (type) {
    case "create":
      return "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400";
    case "update":
      return "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400";
    case "delete":
      return "bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400";
    case "export":
      return "bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400";
    case "execute":
      return "bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400";
    case "review":
      return "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400";
    default:
      return "bg-gray-100 dark:bg-gray-900/30 text-gray-700 dark:text-gray-400";
  }
};

export default function ActivityLogs() {
  const { t } = useLanguage();

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Activity Logs</h1>
            <p className="text-muted-foreground mt-1">
              Track all administrative actions and system events
            </p>
          </div>
          <button className="flex items-center gap-2 rounded-lg border border-border px-4 py-2 hover:bg-secondary transition-colors">
            <Download size={18} />
            Export Logs
          </button>
        </div>

        {/* Activity Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
            <p className="text-sm text-muted-foreground mb-2">
              Today's Activities
            </p>
            <p className="text-3xl font-bold">24</p>
            <p className="text-xs text-muted-foreground mt-2">Events logged</p>
          </div>
          <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
            <p className="text-sm text-muted-foreground mb-2">This Week</p>
            <p className="text-3xl font-bold">156</p>
            <p className="text-xs text-muted-foreground mt-2">Total events</p>
          </div>
          <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
            <p className="text-sm text-muted-foreground mb-2">Active Users</p>
            <p className="text-3xl font-bold">5</p>
            <p className="text-xs text-muted-foreground mt-2">
              On the platform
            </p>
          </div>
          <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
            <p className="text-sm text-muted-foreground mb-2">Failed Actions</p>
            <p className="text-3xl font-bold">2</p>
            <p className="text-xs text-muted-foreground mt-2">This week</p>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-4">
          <div className="flex-1 min-w-xs relative">
            <Search
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground"
              size={18}
            />
            <input
              type="text"
              placeholder={t("search")}
              className="w-full pl-10 pr-4 py-2 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          <button className="flex items-center gap-2 rounded-lg border border-border px-4 py-2 hover:bg-secondary transition-colors">
            <Filter size={18} />
            Filters
          </button>
          <select className="px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary">
            <option>All Actions</option>
            <option>Create</option>
            <option>Update</option>
            <option>Delete</option>
            <option>Export</option>
            <option>Review</option>
          </select>
        </div>

        {/* Activity Timeline */}
        <div className="rounded-lg border border-border bg-card shadow-sm overflow-hidden">
          <div className="divide-y divide-border">
            {mockActivityLogs.map((log) => (
              <div
                key={log.id}
                className="px-6 py-4 hover:bg-secondary/30 transition-colors"
              >
                <div className="flex items-start gap-4">
                  <div className={`p-2 rounded-lg ${getActionColor(log.type)}`}>
                    {getActionIcon(log.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <div>
                        <p className="font-semibold text-sm">{log.action}</p>
                        <p className="text-sm text-muted-foreground">
                          {log.target}
                        </p>
                      </div>
                      <div className="text-right text-xs text-muted-foreground flex-shrink-0">
                        <div>{log.timestamp}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <span className="font-medium text-foreground">
                        {log.user}
                      </span>
                      <span>IP: {log.ip}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between border-t border-border px-6 py-4 bg-secondary/20">
            <p className="text-sm text-muted-foreground">
              Showing 1 to 10 of 234 activities
            </p>
            <div className="flex gap-2">
              <button className="px-3 py-2 rounded-lg border border-border hover:bg-secondary transition-colors text-sm font-medium">
                Previous
              </button>
              <button className="px-3 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium">
                1
              </button>
              <button className="px-3 py-2 rounded-lg border border-border hover:bg-secondary transition-colors text-sm font-medium">
                2
              </button>
              <button className="px-3 py-2 rounded-lg border border-border hover:bg-secondary transition-colors text-sm font-medium">
                3
              </button>
              <button className="px-3 py-2 rounded-lg border border-border hover:bg-secondary transition-colors text-sm font-medium">
                Next
              </button>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
