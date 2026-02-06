import { MainLayout } from "@/components/layout/MainLayout";
import { useLanguage } from "@/contexts/LanguageContext";
import { Plus, Search, Edit, Trash2, Copy, AlertCircle } from "lucide-react";

const mockDiscounts = [
  {
    id: 1,
    code: "SAVE20",
    type: "Percentage",
    value: "20%",
    minOrder: "$50",
    uses: 342,
    maxUses: 500,
    status: "Active",
    startDate: "2024-01-01",
    endDate: "2024-12-31",
  },
  {
    id: 2,
    code: "FLAT10",
    type: "Fixed",
    value: "$10",
    minOrder: "$100",
    uses: 156,
    maxUses: 1000,
    status: "Active",
    startDate: "2024-01-15",
    endDate: "2024-06-15",
  },
  {
    id: 3,
    code: "WELCOME15",
    type: "Percentage",
    value: "15%",
    minOrder: null,
    uses: 78,
    maxUses: 100,
    status: "Inactive",
    startDate: "2023-12-01",
    endDate: "2024-01-31",
  },
  {
    id: 4,
    code: "SPRING25",
    type: "Percentage",
    value: "25%",
    minOrder: "$75",
    uses: 0,
    maxUses: 250,
    status: "Scheduled",
    startDate: "2024-03-20",
    endDate: "2024-03-27",
  },
  {
    id: 5,
    code: "FREEDSHIP",
    type: "Free Shipping",
    value: "Free",
    minOrder: "$100",
    uses: 234,
    maxUses: Infinity,
    status: "Active",
    startDate: "2024-01-01",
    endDate: "2024-12-31",
  },
  {
    id: 6,
    code: "VIP30",
    type: "Percentage",
    value: "30%",
    minOrder: null,
    uses: 45,
    maxUses: 150,
    status: "Active",
    startDate: "2024-02-01",
    endDate: "2024-12-31",
  },
];

const getStatusColor = (status: string) => {
  switch (status) {
    case "Active":
      return "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400";
    case "Inactive":
      return "bg-gray-100 dark:bg-gray-900/30 text-gray-700 dark:text-gray-400";
    case "Scheduled":
      return "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400";
    default:
      return "bg-gray-100 dark:bg-gray-900/30 text-gray-700 dark:text-gray-400";
  }
};

export default function Discounts() {
  const { t } = useLanguage();

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Promotions & Discounts</h1>
            <p className="text-muted-foreground mt-1">
              Create and manage discount codes
            </p>
          </div>
          <button className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-primary-foreground font-medium hover:bg-primary/90 transition-colors">
            <Plus size={18} />
            Create Discount
          </button>
        </div>

        {/* Info Banner */}
        <div className="rounded-lg border border-yellow-200 dark:border-yellow-900/30 bg-yellow-50 dark:bg-yellow-900/10 p-4 flex gap-3">
          <AlertCircle
            size={20}
            className="text-yellow-700 dark:text-yellow-400 flex-shrink-0 mt-0.5"
          />
          <div className="text-sm text-yellow-800 dark:text-yellow-300">
            You have <strong>3 discounts</strong> expiring soon. Review them to
            avoid losing revenue opportunities.
          </div>
        </div>

        {/* Search and Filter */}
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
            <option>All Status</option>
            <option>Active</option>
            <option>Inactive</option>
            <option>Scheduled</option>
          </select>
        </div>

        {/* Discounts Table */}
        <div className="rounded-lg border border-border bg-card shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-secondary/30">
                  <th className="px-6 py-4 text-left text-sm font-semibold">
                    Code
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">
                    Type
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">
                    Value
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">
                    Min Order
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">
                    Uses
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">
                    Status
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">
                    Valid Until
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {mockDiscounts.map((discount) => (
                  <tr
                    key={discount.id}
                    className="border-b border-border hover:bg-secondary/20 transition-colors"
                  >
                    <td className="px-6 py-4">
                      <code className="rounded px-2 py-1 bg-secondary text-sm font-mono font-semibold">
                        {discount.code}
                      </code>
                    </td>
                    <td className="px-6 py-4 text-sm">{discount.type}</td>
                    <td className="px-6 py-4 text-sm font-semibold text-green-600 dark:text-green-400">
                      {discount.value}
                    </td>
                    <td className="px-6 py-4 text-sm text-muted-foreground">
                      {discount.minOrder || "None"}
                    </td>
                    <td className="px-6 py-4 text-sm">
                      <div className="flex items-center gap-1">
                        <span className="font-medium">{discount.uses}</span>
                        <span className="text-muted-foreground">
                          /{" "}
                          {discount.maxUses === Infinity
                            ? "∞"
                            : discount.maxUses}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm">
                      <span
                        className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(discount.status)}`}
                      >
                        {discount.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-muted-foreground">
                      {discount.endDate}
                    </td>
                    <td className="px-6 py-4 text-sm">
                      <div className="flex items-center gap-2">
                        <button
                          className="p-2 rounded-lg hover:bg-secondary transition-colors text-muted-foreground hover:text-foreground"
                          title="Copy code"
                        >
                          <Copy size={16} />
                        </button>
                        <button className="p-2 rounded-lg hover:bg-secondary transition-colors text-muted-foreground hover:text-foreground">
                          <Edit size={16} />
                        </button>
                        <button className="p-2 rounded-lg hover:bg-destructive/10 transition-colors text-muted-foreground hover:text-destructive">
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between border-t border-border px-6 py-4">
            <p className="text-sm text-muted-foreground">
              Showing 1 to 6 of {mockDiscounts.length} discounts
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

        {/* Analytics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
            <p className="text-sm text-muted-foreground mb-2">
              Active Discounts
            </p>
            <p className="text-3xl font-bold">4</p>
            <p className="text-xs text-muted-foreground mt-2">
              Generating revenue
            </p>
          </div>
          <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
            <p className="text-sm text-muted-foreground mb-2">
              Total Savings Given
            </p>
            <p className="text-3xl font-bold">$8,456</p>
            <p className="text-xs text-muted-foreground mt-2">This month</p>
          </div>
          <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
            <p className="text-sm text-muted-foreground mb-2">Usage Rate</p>
            <p className="text-3xl font-bold">42%</p>
            <p className="text-xs text-muted-foreground mt-2">
              Of active discounts
            </p>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
