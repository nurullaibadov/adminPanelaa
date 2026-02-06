import { MainLayout } from "@/components/layout/MainLayout";
import { useLanguage } from "@/contexts/LanguageContext";
import { Search, Mail, Phone, Edit, Trash2 } from "lucide-react";

const mockCustomers = [
  {
    id: 1,
    name: "John Doe",
    email: "john@example.com",
    phone: "+1 234-567-8900",
    location: "New York, USA",
    joined: "2023-05-10",
    orders: 12,
    status: "Active",
  },
  {
    id: 2,
    name: "Jane Smith",
    email: "jane@example.com",
    phone: "+1 234-567-8901",
    location: "Los Angeles, USA",
    joined: "2023-06-15",
    orders: 8,
    status: "Active",
  },
  {
    id: 3,
    name: "Bob Johnson",
    email: "bob@example.com",
    phone: "+1 234-567-8902",
    location: "Chicago, USA",
    joined: "2023-07-20",
    orders: 15,
    status: "Active",
  },
  {
    id: 4,
    name: "Alice Brown",
    email: "alice@example.com",
    phone: "+1 234-567-8903",
    location: "Houston, USA",
    joined: "2023-08-25",
    orders: 5,
    status: "Inactive",
  },
  {
    id: 5,
    name: "Charlie Wilson",
    email: "charlie@example.com",
    phone: "+1 234-567-8904",
    location: "Phoenix, USA",
    joined: "2023-09-30",
    orders: 22,
    status: "Active",
  },
  {
    id: 6,
    name: "Diana Lee",
    email: "diana@example.com",
    phone: "+1 234-567-8905",
    location: "Philadelphia, USA",
    joined: "2023-10-05",
    orders: 3,
    status: "Active",
  },
  {
    id: 7,
    name: "Edward Davis",
    email: "edward@example.com",
    phone: "+1 234-567-8906",
    location: "San Antonio, USA",
    joined: "2023-11-10",
    orders: 18,
    status: "Active",
  },
  {
    id: 8,
    name: "Fiona Garcia",
    email: "fiona@example.com",
    phone: "+1 234-567-8907",
    location: "San Diego, USA",
    joined: "2023-12-15",
    orders: 6,
    status: "Active",
  },
];

export default function Customers() {
  const { t } = useLanguage();

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">{t("customers")}</h1>
            <p className="text-muted-foreground mt-1">
              Manage your customer database
            </p>
          </div>
        </div>

        {/* Search */}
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
          </select>
        </div>

        {/* Customers Table */}
        <div className="rounded-lg border border-border bg-card shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-secondary/30">
                  <th className="px-6 py-4 text-left text-sm font-semibold">
                    {t("customers.name")}
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">
                    {t("customers.email")}
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">
                    {t("customers.phone")}
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">
                    Location
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">
                    {t("customers.joined")}
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">
                    Orders
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">
                    {t("orders.status")}
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">
                    {t("actions")}
                  </th>
                </tr>
              </thead>
              <tbody>
                {mockCustomers.map((customer) => (
                  <tr
                    key={customer.id}
                    className="border-b border-border hover:bg-secondary/20 transition-colors"
                  >
                    <td className="px-6 py-4 text-sm font-medium">
                      {customer.name}
                    </td>
                    <td className="px-6 py-4 text-sm text-muted-foreground flex items-center gap-2">
                      <Mail size={14} className="text-muted-foreground" />
                      {customer.email}
                    </td>
                    <td className="px-6 py-4 text-sm text-muted-foreground flex items-center gap-2">
                      <Phone size={14} className="text-muted-foreground" />
                      {customer.phone}
                    </td>
                    <td className="px-6 py-4 text-sm text-muted-foreground">
                      {customer.location}
                    </td>
                    <td className="px-6 py-4 text-sm text-muted-foreground">
                      {customer.joined}
                    </td>
                    <td className="px-6 py-4 text-sm font-medium">
                      {customer.orders}
                    </td>
                    <td className="px-6 py-4 text-sm">
                      <span
                        className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                          customer.status === "Active"
                            ? "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400"
                            : "bg-gray-100 dark:bg-gray-900/30 text-gray-700 dark:text-gray-400"
                        }`}
                      >
                        {customer.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm">
                      <div className="flex items-center gap-2">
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
              Showing 1 to 8 of {mockCustomers.length} customers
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
