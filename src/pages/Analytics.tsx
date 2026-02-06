import { MainLayout } from "@/components/layout/MainLayout";
import { useLanguage } from "@/contexts/LanguageContext";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { Download, TrendingUp, Calendar } from "lucide-react";

const monthlyData = [
  { month: "Jan", revenue: 4000, orders: 240, customers: 120 },
  { month: "Feb", revenue: 3000, orders: 221, customers: 115 },
  { month: "Mar", revenue: 5000, orders: 229, customers: 140 },
  { month: "Apr", revenue: 4500, orders: 200, customers: 130 },
  { month: "May", revenue: 6200, orders: 240, customers: 160 },
  { month: "Jun", revenue: 5800, orders: 215, customers: 150 },
  { month: "Jul", revenue: 7200, orders: 280, customers: 190 },
];

const categoryData = [
  { name: "Electronics", value: 35, fill: "#3b82f6" },
  { name: "Accessories", value: 28, fill: "#10b981" },
  { name: "Clothing", value: 22, fill: "#f59e0b" },
  { name: "Home", value: 15, fill: "#ef4444" },
];

const topProducts = [
  {
    id: 1,
    name: "Wireless Headphones",
    sales: 542,
    revenue: "$32,520",
    growth: 12.5,
  },
  { id: 2, name: "USB-C Cable", sales: 1240, revenue: "$16,120", growth: 8.3 },
  { id: 3, name: "Phone Stand", sales: 320, revenue: "$7,680", growth: -2.1 },
  {
    id: 4,
    name: "Laptop Backpack",
    sales: 189,
    revenue: "$9,451",
    growth: 15.2,
  },
  {
    id: 5,
    name: "Screen Protector",
    sales: 876,
    revenue: "$8,714",
    growth: 5.8,
  },
];

const MetricCard = ({ label, value, change, icon: Icon }: any) => (
  <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
    <div className="flex items-center justify-between mb-3">
      <p className="text-sm text-muted-foreground">{label}</p>
      <Icon size={18} className="text-primary" />
    </div>
    <p className="text-3xl font-bold">{value}</p>
    <p
      className={`text-xs mt-2 flex items-center gap-1 ${change >= 0 ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400"}`}
    >
      <TrendingUp size={14} /> {Math.abs(change)}%{" "}
      {change >= 0 ? "increase" : "decrease"}
    </p>
  </div>
);

export default function Analytics() {
  const { t } = useLanguage();

  return (
    <MainLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Analytics & Reports</h1>
            <p className="text-muted-foreground mt-1">
              Comprehensive business metrics and insights
            </p>
          </div>
          <button className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-primary-foreground font-medium hover:bg-primary/90 transition-colors">
            <Download size={18} />
            Export Report
          </button>
        </div>

        {/* Date Range Selector */}
        <div className="flex gap-3 items-center">
          <button className="flex items-center gap-2 rounded-lg border border-border px-4 py-2 hover:bg-secondary transition-colors">
            <Calendar size={18} />
            Last 7 Days
          </button>
          <button className="flex items-center gap-2 rounded-lg border border-border px-4 py-2 hover:bg-secondary transition-colors">
            Last 30 Days
          </button>
          <button className="flex items-center gap-2 rounded-lg border border-border px-4 py-2 hover:bg-secondary transition-colors">
            Last 90 Days
          </button>
          <button className="flex items-center gap-2 rounded-lg border border-border px-4 py-2 hover:bg-secondary transition-colors">
            Custom Range
          </button>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <MetricCard
            label="Total Revenue"
            value="$85,420"
            change={18.5}
            icon={TrendingUp}
          />
          <MetricCard
            label="Total Orders"
            value="2,847"
            change={12.3}
            icon={TrendingUp}
          />
          <MetricCard
            label="Avg Order Value"
            value="$145.32"
            change={5.8}
            icon={TrendingUp}
          />
          <MetricCard
            label="Conversion Rate"
            value="3.24%"
            change={-2.1}
            icon={TrendingUp}
          />
        </div>

        {/* Charts Row 1 */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Revenue Trend */}
          <div className="lg:col-span-2 rounded-lg border border-border bg-card p-6 shadow-sm">
            <div className="mb-6">
              <h2 className="text-lg font-semibold">Revenue Trend</h2>
              <p className="text-sm text-muted-foreground mt-1">
                7-month revenue growth
              </p>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="month" stroke="var(--muted-foreground)" />
                <YAxis stroke="var(--muted-foreground)" />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="revenue"
                  stroke="hsl(var(--primary))"
                  strokeWidth={2}
                  dot={{ fill: "hsl(var(--primary))", r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Sales by Category */}
          <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
            <div className="mb-6">
              <h2 className="text-lg font-semibold">Sales by Category</h2>
              <p className="text-sm text-muted-foreground mt-1">
                Distribution %
              </p>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name} ${value}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Charts Row 2 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Orders & Customers */}
          <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
            <div className="mb-6">
              <h2 className="text-lg font-semibold">Orders vs Customers</h2>
              <p className="text-sm text-muted-foreground mt-1">
                Monthly comparison
              </p>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="month" stroke="var(--muted-foreground)" />
                <YAxis stroke="var(--muted-foreground)" />
                <Tooltip />
                <Legend />
                <Bar
                  dataKey="orders"
                  fill="hsl(var(--primary))"
                  radius={[8, 8, 0, 0]}
                />
                <Bar
                  dataKey="customers"
                  fill="hsl(var(--accent))"
                  radius={[8, 8, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Growth Analysis */}
          <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
            <div className="mb-6">
              <h2 className="text-lg font-semibold">Growth Analysis</h2>
              <p className="text-sm text-muted-foreground mt-1">
                YoY comparison
              </p>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm">Q1 2024</span>
                <div className="flex items-center gap-2">
                  <div className="w-32 h-2 bg-secondary rounded-full overflow-hidden">
                    <div className="h-full w-3/4 bg-primary rounded-full" />
                  </div>
                  <span className="text-sm font-medium">75%</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Q2 2024</span>
                <div className="flex items-center gap-2">
                  <div className="w-32 h-2 bg-secondary rounded-full overflow-hidden">
                    <div className="h-full w-5/6 bg-primary rounded-full" />
                  </div>
                  <span className="text-sm font-medium">83%</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Q3 2024</span>
                <div className="flex items-center gap-2">
                  <div className="w-32 h-2 bg-secondary rounded-full overflow-hidden">
                    <div className="h-full w-full bg-primary rounded-full" />
                  </div>
                  <span className="text-sm font-medium">100%</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Q4 2024</span>
                <div className="flex items-center gap-2">
                  <div className="w-32 h-2 bg-secondary rounded-full overflow-hidden">
                    <div className="h-full w-11/12 bg-orange-500 rounded-full" />
                  </div>
                  <span className="text-sm font-medium">92%</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Top Products */}
        <div className="rounded-lg border border-border bg-card shadow-sm">
          <div className="border-b border-border px-6 py-4">
            <h2 className="text-lg font-semibold">Top Performing Products</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-secondary/30">
                  <th className="px-6 py-4 text-left text-sm font-semibold">
                    Product Name
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">
                    Sales
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">
                    Revenue
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">
                    Growth
                  </th>
                </tr>
              </thead>
              <tbody>
                {topProducts.map((product) => (
                  <tr
                    key={product.id}
                    className="border-b border-border hover:bg-secondary/20 transition-colors"
                  >
                    <td className="px-6 py-4 text-sm font-medium">
                      {product.name}
                    </td>
                    <td className="px-6 py-4 text-sm">{product.sales}</td>
                    <td className="px-6 py-4 text-sm font-medium">
                      {product.revenue}
                    </td>
                    <td className="px-6 py-4 text-sm">
                      <span
                        className={
                          product.growth >= 0
                            ? "text-green-600 dark:text-green-400"
                            : "text-red-600 dark:text-red-400"
                        }
                      >
                        {product.growth >= 0 ? "+" : ""}
                        {product.growth}%
                      </span>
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
