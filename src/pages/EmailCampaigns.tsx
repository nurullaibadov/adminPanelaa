import { MainLayout } from "@/components/layout/MainLayout";
import { useLanguage } from "@/contexts/LanguageContext";
import { Plus, Search, Edit, Trash2, Send, Eye, Copy } from "lucide-react";

const mockCampaigns = [
  {
    id: 1,
    name: "Welcome Series",
    type: "Automated",
    status: "Active",
    recipients: 3240,
    sent: 3240,
    opened: 1285,
    clicked: 456,
    createdDate: "2024-01-05",
    lastSent: "2024-01-15",
  },
  {
    id: 2,
    name: "Spring Sale 2024",
    type: "Manual",
    status: "Active",
    recipients: 8500,
    sent: 8500,
    opened: 4250,
    clicked: 1890,
    createdDate: "2024-02-01",
    lastSent: "2024-02-20",
  },
  {
    id: 3,
    name: "Product Recommendation",
    type: "Automated",
    status: "Active",
    recipients: 12000,
    sent: 9800,
    opened: 3920,
    clicked: 1470,
    createdDate: "2023-12-10",
    lastSent: "2024-01-16",
  },
  {
    id: 4,
    name: "Anniversary Special",
    type: "Manual",
    status: "Scheduled",
    recipients: 15000,
    sent: 0,
    opened: 0,
    clicked: 0,
    createdDate: "2024-01-10",
    lastSent: null,
  },
  {
    id: 5,
    name: "Flash Deal Notification",
    type: "Manual",
    status: "Draft",
    recipients: 0,
    sent: 0,
    opened: 0,
    clicked: 0,
    createdDate: "2024-01-16",
    lastSent: null,
  },
  {
    id: 6,
    name: "Abandoned Cart Recovery",
    type: "Automated",
    status: "Active",
    recipients: 5600,
    sent: 5200,
    opened: 1560,
    clicked: 520,
    createdDate: "2023-11-20",
    lastSent: "2024-01-14",
  },
];

const getStatusColor = (status: string) => {
  switch (status) {
    case "Active":
      return "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400";
    case "Draft":
      return "bg-gray-100 dark:bg-gray-900/30 text-gray-700 dark:text-gray-400";
    case "Scheduled":
      return "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400";
    case "Paused":
      return "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400";
    default:
      return "bg-gray-100 dark:bg-gray-900/30 text-gray-700 dark:text-gray-400";
  }
};

export default function EmailCampaigns() {
  const { t } = useLanguage();

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Email Campaigns</h1>
            <p className="text-muted-foreground mt-1">
              Create and manage email marketing campaigns
            </p>
          </div>
          <button className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-primary-foreground font-medium hover:bg-primary/90 transition-colors">
            <Plus size={18} />
            Create Campaign
          </button>
        </div>

        {/* Campaign Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
            <p className="text-sm text-muted-foreground mb-2">
              Total Campaigns
            </p>
            <p className="text-3xl font-bold">6</p>
            <p className="text-xs text-muted-foreground mt-2">
              4 active, 1 scheduled
            </p>
          </div>
          <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
            <p className="text-sm text-muted-foreground mb-2">
              Total Recipients
            </p>
            <p className="text-3xl font-bold">44.3K</p>
            <p className="text-xs text-muted-foreground mt-2">
              Unique subscribers
            </p>
          </div>
          <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
            <p className="text-sm text-muted-foreground mb-2">Avg Open Rate</p>
            <p className="text-3xl font-bold">38.5%</p>
            <p className="text-xs text-muted-foreground mt-2">
              Above industry avg
            </p>
          </div>
          <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
            <p className="text-sm text-muted-foreground mb-2">Avg Click Rate</p>
            <p className="text-3xl font-bold">14.2%</p>
            <p className="text-xs text-muted-foreground mt-2">
              Strong engagement
            </p>
          </div>
        </div>

        {/* Filters */}
        <div className="flex gap-4">
          <div className="flex-1 relative">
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
          <select className="px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary">
            <option>All Type</option>
            <option>Manual</option>
            <option>Automated</option>
          </select>
          <select className="px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary">
            <option>All Status</option>
            <option>Active</option>
            <option>Draft</option>
            <option>Scheduled</option>
            <option>Paused</option>
          </select>
        </div>

        {/* Campaigns Table */}
        <div className="rounded-lg border border-border bg-card shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-secondary/30">
                  <th className="px-6 py-4 text-left text-sm font-semibold">
                    Campaign Name
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">
                    Type
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">
                    Status
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">
                    Recipients
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">
                    Sent
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">
                    Opened
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">
                    Clicked
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">
                    Last Sent
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {mockCampaigns.map((campaign) => {
                  const openRate =
                    campaign.sent > 0
                      ? ((campaign.opened / campaign.sent) * 100).toFixed(1)
                      : 0;
                  const clickRate =
                    campaign.sent > 0
                      ? ((campaign.clicked / campaign.sent) * 100).toFixed(1)
                      : 0;

                  return (
                    <tr
                      key={campaign.id}
                      className="border-b border-border hover:bg-secondary/20 transition-colors"
                    >
                      <td className="px-6 py-4 text-sm font-medium">
                        {campaign.name}
                      </td>
                      <td className="px-6 py-4 text-sm text-muted-foreground">
                        {campaign.type}
                      </td>
                      <td className="px-6 py-4 text-sm">
                        <span
                          className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(campaign.status)}`}
                        >
                          {campaign.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm">
                        {campaign.recipients.toLocaleString()}
                      </td>
                      <td className="px-6 py-4 text-sm font-medium">
                        {campaign.sent.toLocaleString()}
                      </td>
                      <td className="px-6 py-4 text-sm">
                        <div className="flex flex-col gap-1">
                          <span className="font-medium">
                            {campaign.opened.toLocaleString()}
                          </span>
                          <span className="text-xs text-muted-foreground">
                            {openRate}%
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm">
                        <div className="flex flex-col gap-1">
                          <span className="font-medium">
                            {campaign.clicked.toLocaleString()}
                          </span>
                          <span className="text-xs text-muted-foreground">
                            {clickRate}%
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-muted-foreground">
                        {campaign.lastSent || "Never"}
                      </td>
                      <td className="px-6 py-4 text-sm">
                        <div className="flex items-center gap-2">
                          {campaign.status === "Draft" && (
                            <button
                              className="p-2 rounded-lg hover:bg-secondary transition-colors text-muted-foreground hover:text-foreground"
                              title="Send"
                            >
                              <Send size={16} />
                            </button>
                          )}
                          {campaign.status === "Active" && (
                            <button
                              className="p-2 rounded-lg hover:bg-secondary transition-colors text-muted-foreground hover:text-foreground"
                              title="View Analytics"
                            >
                              <Eye size={16} />
                            </button>
                          )}
                          <button className="p-2 rounded-lg hover:bg-secondary transition-colors text-muted-foreground hover:text-foreground">
                            <Edit size={16} />
                          </button>
                          <button className="p-2 rounded-lg hover:bg-destructive/10 transition-colors text-muted-foreground hover:text-destructive">
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between border-t border-border px-6 py-4">
            <p className="text-sm text-muted-foreground">
              Showing 1 to 6 of {mockCampaigns.length} campaigns
            </p>
            <div className="flex gap-2">
              <button className="px-3 py-2 rounded-lg border border-border hover:bg-secondary transition-colors text-sm font-medium">
                Previous
              </button>
              <button className="px-3 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium">
                1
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
