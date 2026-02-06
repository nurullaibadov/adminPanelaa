import { MainLayout } from "@/components/layout/MainLayout";
import { useLanguage } from "@/contexts/LanguageContext";
import {
  BarChart,
  LineChart,
  Line,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import {
  TrendingUp,
  Users,
  ShoppingCart,
  DollarSign,
  ArrowUpRight,
  ArrowDownRight,
  Activity,
  Zap,
} from "lucide-react";
import { Link } from "react-router-dom";

// Mock data
const chartData = [
  { name: "Jan", value: 4000, orders: 240 },
  { name: "Feb", value: 3000, orders: 221 },
  { name: "Mar", value: 2000, orders: 229 },
  { name: "Apr", value: 2780, orders: 200 },
  { name: "May", value: 1890, orders: 229 },
  { name: "Jun", value: 2390, orders: 200 },
  { name: "Jul", value: 3490, orders: 210 },
];

const recentOrders = [
  {
    id: "#1001",
    customer: "John Doe",
    total: "$124.50",
    status: "Completed",
    date: "2024-01-15",
  },
  {
    id: "#1002",
    customer: "Jane Smith",
    total: "$89.99",
    status: "Pending",
    date: "2024-01-14",
  },
  {
    id: "#1003",
    customer: "Bob Johnson",
    total: "$234.00",
    status: "Completed",
    date: "2024-01-13",
  },
  {
    id: "#1004",
    customer: "Alice Brown",
    total: "$156.75",
    status: "Processing",
    date: "2024-01-12",
  },
  {
    id: "#1005",
    customer: "Charlie Wilson",
    total: "$412.30",
    status: "Completed",
    date: "2024-01-11",
  },
];

const StatCard = ({
  icon: Icon,
  title,
  value,
  change,
  color = "primary",
}: any) => {
  const colorMap: Record<string, string> = {
    primary: "bg-primary/10 text-primary",
    green:
      "bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400",
    blue: "bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400",
    purple:
      "bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400",
  };

  const isPositive = change >= 0;

  return (
    <div className="rounded-lg border border-border bg-card p-6 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-muted-foreground mb-2">{title}</p>
          <p className="text-3xl font-bold mb-2">{value}</p>
          <div
            className={`text-xs flex items-center gap-1 ${isPositive ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400"}`}
          >
            {isPositive ? (
              <ArrowUpRight size={14} />
            ) : (
              <ArrowDownRight size={14} />
            )}
            {Math.abs(change)}% {isPositive ? "increase" : "decrease"}
          </div>
        </div>
        <div
          className={`p-3 rounded-lg ${colorMap[color] || colorMap.primary}`}
        >
          <Icon size={28} />
        </div>
      </div>
    </div>
  );
};

export default function Dashboard() {
  const { t } = useLanguage();

  return (
    <MainLayout>
      <div className="space-y-8">
        {/* Header with Quick Actions */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">{t("dashboard")}</h1>
            <p className="text-muted-foreground mt-1">
              {t("dashboard.overview")}
            </p>
          </div>
          <div className="flex gap-2">
            <button className="px-4 py-2 rounded-lg bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors text-sm">
              + New Order
            </button>
            <button className="px-4 py-2 rounded-lg bg-secondary hover:bg-secondary/80 transition-colors text-sm font-medium">
              Download Report
            </button>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Link
            to="/products"
            className="rounded-lg border border-border bg-card p-4 hover:shadow-md transition-all cursor-pointer hover:border-primary/50"
          >
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-semibold text-sm">Quick Add Product</h3>
              <Zap size={18} className="text-yellow-600 dark:text-yellow-400" />
            </div>
            <p className="text-xs text-muted-foreground">
              Add new product to catalog
            </p>
          </Link>
          <Link
            to="/campaigns"
            className="rounded-lg border border-border bg-card p-4 hover:shadow-md transition-all cursor-pointer hover:border-primary/50"
          >
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-semibold text-sm">Send Campaign</h3>
              <Activity
                size={18}
                className="text-blue-600 dark:text-blue-400"
              />
            </div>
            <p className="text-xs text-muted-foreground">
              Launch email campaign
            </p>
          </Link>
          <Link
            to="/orders"
            className="rounded-lg border border-border bg-card p-4 hover:shadow-md transition-all cursor-pointer hover:border-primary/50"
          >
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-semibold text-sm">View Orders</h3>
              <ShoppingCart
                size={18}
                className="text-purple-600 dark:text-purple-400"
              />
            </div>
            <p className="text-xs text-muted-foreground">
              Manage pending orders
            </p>
          </Link>
          <Link
            to="/team"
            className="rounded-lg border border-border bg-card p-4 hover:shadow-md transition-all cursor-pointer hover:border-primary/50"
          >
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-semibold text-sm">Team Settings</h3>
              <Users size={18} className="text-green-600 dark:text-green-400" />
            </div>
            <p className="text-xs text-muted-foreground">Manage team members</p>
          </Link>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            icon={DollarSign}
            title={t("dashboard.revenue")}
            value="$45,231.89"
            change={20.1}
            color="green"
          />
          <StatCard
            icon={ShoppingCart}
            title={t("dashboard.orders")}
            value="1,247"
            change={15.3}
            color="blue"
          />
          <StatCard
            icon={Users}
            title={t("dashboard.customers")}
            value="892"
            change={8.5}
            color="purple"
          />
          <StatCard
            icon={ShoppingCart}
            title={t("dashboard.products")}
            value="432"
            change={3.2}
            color="primary"
          />
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Revenue Chart */}
          <div className="lg:col-span-2 rounded-lg border border-border bg-card p-6 shadow-sm">
            <h2 className="text-lg font-semibold mb-6">
              {t("dashboard.revenue")}
            </h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="name" stroke="var(--muted-foreground)" />
                <YAxis stroke="var(--muted-foreground)" />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="value"
                  stroke="hsl(var(--primary))"
                  strokeWidth={2}
                  dot={{ fill: "hsl(var(--primary))", r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Orders Chart */}
          <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
            <h2 className="text-lg font-semibold mb-6">{t("orders")}</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="name" stroke="var(--muted-foreground)" />
                <YAxis stroke="var(--muted-foreground)" />
                <Tooltip />
                <Bar
                  dataKey="orders"
                  fill="hsl(var(--accent))"
                  radius={[8, 8, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Orders */}
        <div className="rounded-lg border border-border bg-card shadow-sm">
          <div className="border-b border-border px-6 py-4">
            <h2 className="text-lg font-semibold">{t("orders")}</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border text-sm font-medium text-muted-foreground">
                  <th className="px-6 py-3 text-left">{t("orders.id")}</th>
                  <th className="px-6 py-3 text-left">
                    {t("orders.customer")}
                  </th>
                  <th className="px-6 py-3 text-left">{t("orders.date")}</th>
                  <th className="px-6 py-3 text-left">{t("orders.status")}</th>
                  <th className="px-6 py-3 text-right">{t("orders.total")}</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((order) => (
                  <tr
                    key={order.id}
                    className="border-b border-border hover:bg-secondary/30 transition-colors"
                  >
                    <td className="px-6 py-4 text-sm font-medium">
                      {order.id}
                    </td>
                    <td className="px-6 py-4 text-sm">{order.customer}</td>
                    <td className="px-6 py-4 text-sm text-muted-foreground">
                      {order.date}
                    </td>
                    <td className="px-6 py-4 text-sm">
                      <span
                        className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                          order.status === "Completed"
                            ? "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400"
                            : order.status === "Pending"
                              ? "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400"
                              : "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400"
                        }`}
                      >
                        {order.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm font-medium text-right">
                      {order.total}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
