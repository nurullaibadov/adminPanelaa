import { MainLayout } from "@/components/layout/MainLayout";
import { useLanguage } from "@/contexts/LanguageContext";
import {
  Search,
  Plus,
  Edit,
  Trash2,
  AlertTriangle,
  TrendingDown,
} from "lucide-react";

const mockInventory = [
  {
    id: 1,
    sku: "WH-001",
    name: "Wireless Headphones",
    warehouse: "Main",
    quantity: 145,
    reserved: 32,
    available: 113,
    minStock: 50,
    reorderLevel: 100,
    status: "Good",
  },
  {
    id: 2,
    name: "USB-C Cable",
    sku: "USB-001",
    warehouse: "Main",
    quantity: 542,
    reserved: 89,
    available: 453,
    minStock: 100,
    reorderLevel: 200,
    status: "Good",
  },
  {
    id: 3,
    name: "Phone Stand",
    sku: "PS-001",
    warehouse: "Warehouse B",
    quantity: 87,
    reserved: 15,
    available: 72,
    minStock: 30,
    reorderLevel: 60,
    status: "Low Stock",
  },
  {
    id: 4,
    name: "Laptop Backpack",
    sku: "LB-001",
    warehouse: "Main",
    quantity: 23,
    reserved: 8,
    available: 15,
    minStock: 50,
    reorderLevel: 80,
    status: "Critical",
  },
  {
    id: 5,
    name: "Screen Protector",
    sku: "SP-001",
    warehouse: "Main",
    quantity: 0,
    reserved: 0,
    available: 0,
    minStock: 100,
    reorderLevel: 150,
    status: "Out of Stock",
  },
  {
    id: 6,
    name: "Mechanical Keyboard",
    sku: "MK-001",
    warehouse: "Warehouse B",
    quantity: 67,
    reserved: 12,
    available: 55,
    minStock: 40,
    reorderLevel: 80,
    status: "Good",
  },
  {
    id: 7,
    name: "Wireless Mouse",
    sku: "WM-001",
    warehouse: "Main",
    quantity: 156,
    reserved: 28,
    available: 128,
    minStock: 50,
    reorderLevel: 100,
    status: "Good",
  },
  {
    id: 8,
    name: "Monitor Arm",
    sku: "MA-001",
    warehouse: "Warehouse B",
    quantity: 42,
    reserved: 6,
    available: 36,
    minStock: 30,
    reorderLevel: 60,
    status: "Good",
  },
];

const getStatusColor = (status: string) => {
  switch (status) {
    case "Good":
      return "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400";
    case "Low Stock":
      return "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400";
    case "Critical":
      return "bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400";
    case "Out of Stock":
      return "bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400";
    default:
      return "bg-gray-100 dark:bg-gray-900/30 text-gray-700 dark:text-gray-400";
  }
};

const getStockPercentage = (available: number, minStock: number) => {
  return Math.min((available / minStock) * 100, 100);
};

export default function Inventory() {
  const { t } = useLanguage();

  const lowStockItems = mockInventory.filter(
    (item) => item.available < item.minStock,
  ).length;
  const outOfStock = mockInventory.filter((item) => item.quantity === 0).length;

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Inventory Management</h1>
            <p className="text-muted-foreground mt-1">
              Monitor stock levels and manage warehouse
            </p>
          </div>
          <button className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-primary-foreground font-medium hover:bg-primary/90 transition-colors">
            <Plus size={18} />
            Add Stock
          </button>
        </div>

        {/* Alerts */}
        {(lowStockItems > 0 || outOfStock > 0) && (
          <div className="rounded-lg border border-orange-200 dark:border-orange-900/30 bg-orange-50 dark:bg-orange-900/10 p-4 flex gap-3">
            <AlertTriangle
              size={20}
              className="text-orange-700 dark:text-orange-400 flex-shrink-0 mt-0.5"
            />
            <div className="text-sm text-orange-800 dark:text-orange-300">
              <strong>{lowStockItems} items</strong> are running low on stock,
              and <strong>{outOfStock} items</strong> are out of stock. Review
              and reorder soon.
            </div>
          </div>
        )}

        {/* Inventory Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
            <p className="text-sm text-muted-foreground mb-2">Total Items</p>
            <p className="text-3xl font-bold">{mockInventory.length}</p>
            <p className="text-xs text-muted-foreground mt-2">Different SKUs</p>
          </div>
          <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
            <p className="text-sm text-muted-foreground mb-2">Total Stock</p>
            <p className="text-3xl font-bold">
              {mockInventory
                .reduce((acc, item) => acc + item.quantity, 0)
                .toLocaleString()}
            </p>
            <p className="text-xs text-muted-foreground mt-2">
              Units in warehouse
            </p>
          </div>
          <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
            <p className="text-sm text-muted-foreground mb-2">Reserved Items</p>
            <p className="text-3xl font-bold">
              {mockInventory
                .reduce((acc, item) => acc + item.reserved, 0)
                .toLocaleString()}
            </p>
            <p className="text-xs text-muted-foreground mt-2">
              For pending orders
            </p>
          </div>
          <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
            <p className="text-sm text-muted-foreground mb-2">
              Low Stock Alert
            </p>
            <p className="text-3xl font-bold text-orange-600 dark:text-orange-400">
              {lowStockItems}
            </p>
            <p className="text-xs text-muted-foreground mt-2">
              Items below minimum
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
            <option>All Warehouses</option>
            <option>Main</option>
            <option>Warehouse B</option>
          </select>
          <select className="px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary">
            <option>All Stock Status</option>
            <option>Good</option>
            <option>Low Stock</option>
            <option>Critical</option>
            <option>Out of Stock</option>
          </select>
        </div>

        {/* Inventory Table */}
        <div className="rounded-lg border border-border bg-card shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-secondary/30">
                  <th className="px-6 py-4 text-left text-sm font-semibold">
                    SKU
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">
                    Product Name
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">
                    Warehouse
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">
                    Total
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">
                    Reserved
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">
                    Available
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">
                    Stock Level
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">
                    Status
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {mockInventory.map((item) => {
                  const stockPercentage = getStockPercentage(
                    item.available,
                    item.minStock,
                  );

                  return (
                    <tr
                      key={item.id}
                      className="border-b border-border hover:bg-secondary/20 transition-colors"
                    >
                      <td className="px-6 py-4">
                        <code className="rounded px-2 py-1 bg-secondary text-xs font-mono font-semibold">
                          {item.sku}
                        </code>
                      </td>
                      <td className="px-6 py-4 text-sm font-medium">
                        {item.name}
                      </td>
                      <td className="px-6 py-4 text-sm text-muted-foreground">
                        {item.warehouse}
                      </td>
                      <td className="px-6 py-4 text-sm">
                        {item.quantity.toLocaleString()}
                      </td>
                      <td className="px-6 py-4 text-sm">{item.reserved}</td>
                      <td className="px-6 py-4 text-sm font-medium">
                        {item.available}
                      </td>
                      <td className="px-6 py-4">
                        <div className="w-24">
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-xs font-medium">
                              {Math.round(stockPercentage)}%
                            </span>
                          </div>
                          <div className="w-full h-2 bg-secondary rounded-full overflow-hidden">
                            <div
                              className={`h-full rounded-full transition-all ${
                                stockPercentage > 80
                                  ? "bg-green-600"
                                  : stockPercentage > 50
                                    ? "bg-yellow-600"
                                    : stockPercentage > 20
                                      ? "bg-orange-600"
                                      : "bg-red-600"
                              }`}
                              style={{ width: `${stockPercentage}%` }}
                            />
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm">
                        <span
                          className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(item.status)}`}
                        >
                          {item.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm">
                        <div className="flex items-center gap-2">
                          <button className="p-2 rounded-lg hover:bg-secondary transition-colors text-muted-foreground hover:text-foreground">
                            <Edit size={16} />
                          </button>
                          <button className="p-2 rounded-lg hover:bg-secondary transition-colors text-muted-foreground hover:text-foreground">
                            <TrendingDown size={16} />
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
              Showing 1 to 8 of {mockInventory.length} items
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
