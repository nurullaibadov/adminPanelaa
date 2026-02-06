import { MainLayout } from "@/components/layout/MainLayout";
import { useLanguage } from "@/contexts/LanguageContext";
import { Search, Eye, Download } from "lucide-react";

const mockOrders = [
  {
    id: "#1001",
    customer: "John Doe",
    email: "john@example.com",
    total: "$124.50",
    items: 3,
    status: "Completed",
    date: "2024-01-15",
  },
  {
    id: "#1002",
    customer: "Jane Smith",
    email: "jane@example.com",
    total: "$89.99",
    items: 2,
    status: "Pending",
    date: "2024-01-14",
  },
  {
    id: "#1003",
    customer: "Bob Johnson",
    email: "bob@example.com",
    total: "$234.00",
    items: 5,
    status: "Completed",
    date: "2024-01-13",
  },
  {
    id: "#1004",
    customer: "Alice Brown",
    email: "alice@example.com",
    total: "$156.75",
    items: 3,
    status: "Processing",
    date: "2024-01-12",
  },
  {
    id: "#1005",
    customer: "Charlie Wilson",
    email: "charlie@example.com",
    total: "$412.30",
    items: 7,
    status: "Completed",
    date: "2024-01-11",
  },
  {
    id: "#1006",
    customer: "Diana Lee",
    email: "diana@example.com",
    total: "$67.50",
    items: 1,
    status: "Cancelled",
    date: "2024-01-10",
  },
  {
    id: "#1007",
    customer: "Edward Davis",
    email: "edward@example.com",
    total: "$298.75",
    items: 4,
    status: "Completed",
    date: "2024-01-09",
  },
  {
    id: "#1008",
    customer: "Fiona Garcia",
    email: "fiona@example.com",
    total: "$145.25",
    items: 2,
    status: "Processing",
    date: "2024-01-08",
  },
];

export default function Orders() {
  const { t } = useLanguage();

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Completed":
        return "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400";
      case "Pending":
        return "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400";
      case "Processing":
        return "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400";
      case "Cancelled":
        return "bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400";
      default:
        return "bg-gray-100 dark:bg-gray-900/30 text-gray-700 dark:text-gray-400";
    }
  };

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">{t("orders")}</h1>
            <p className="text-muted-foreground mt-1">
              Track and manage your orders
            </p>
          </div>
          <button className="flex items-center gap-2 rounded-lg border border-border px-4 py-2 font-medium hover:bg-secondary transition-colors">
            <Download size={18} />
            Export
          </button>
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
            <option>Completed</option>
            <option>Processing</option>
            <option>Pending</option>
            <option>Cancelled</option>
          </select>
        </div>

        {/* Orders Table */}
        <div className="rounded-lg border border-border bg-card shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-secondary/30">
                  <th className="px-6 py-4 text-left text-sm font-semibold">
                    {t("orders.id")}
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">
                    {t("orders.customer")}
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">
                    Email
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">
                    Items
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">
                    {t("orders.date")}
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">
                    {t("orders.status")}
                  </th>
                  <th className="px-6 py-4 text-right text-sm font-semibold">
                    {t("orders.total")}
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">
                    {t("actions")}
                  </th>
                </tr>
              </thead>
              <tbody>
                {mockOrders.map((order) => (
                  <tr
                    key={order.id}
                    className="border-b border-border hover:bg-secondary/20 transition-colors"
                  >
                    <td className="px-6 py-4 text-sm font-medium">
                      {order.id}
                    </td>
                    <td className="px-6 py-4 text-sm font-medium">
                      {order.customer}
                    </td>
                    <td className="px-6 py-4 text-sm text-muted-foreground">
                      {order.email}
                    </td>
                    <td className="px-6 py-4 text-sm">{order.items}</td>
                    <td className="px-6 py-4 text-sm text-muted-foreground">
                      {order.date}
                    </td>
                    <td className="px-6 py-4 text-sm">
                      <span
                        className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}
                      >
                        {order.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm font-medium text-right">
                      {order.total}
                    </td>
                    <td className="px-6 py-4 text-sm">
                      <button className="p-2 rounded-lg hover:bg-secondary transition-colors text-muted-foreground hover:text-foreground">
                        <Eye size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between border-t border-border px-6 py-4">
            <p className="text-sm text-muted-foreground">
              Showing 1 to 8 of {mockOrders.length} orders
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
