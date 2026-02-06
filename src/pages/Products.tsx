import { MainLayout } from "@/components/layout/MainLayout";
import { useLanguage } from "@/contexts/LanguageContext";
import { Plus, Search, Edit, Trash2 } from "lucide-react";

const mockProducts = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: "$79.99",
    stock: 145,
    category: "Electronics",
    status: "Active",
  },
  {
    id: 2,
    name: "USB-C Cable",
    price: "$12.99",
    stock: 542,
    category: "Accessories",
    status: "Active",
  },
  {
    id: 3,
    name: "Phone Stand",
    price: "$24.99",
    stock: 87,
    category: "Accessories",
    status: "Active",
  },
  {
    id: 4,
    name: "Laptop Backpack",
    price: "$49.99",
    stock: 23,
    category: "Bags",
    status: "Low Stock",
  },
  {
    id: 5,
    name: "Screen Protector",
    price: "$9.99",
    stock: 0,
    category: "Accessories",
    status: "Out of Stock",
  },
  {
    id: 6,
    name: "Mechanical Keyboard",
    price: "$129.99",
    stock: 67,
    category: "Electronics",
    status: "Active",
  },
  {
    id: 7,
    name: "Wireless Mouse",
    price: "$34.99",
    stock: 156,
    category: "Electronics",
    status: "Active",
  },
  {
    id: 8,
    name: "Monitor Arm",
    price: "$59.99",
    stock: 42,
    category: "Accessories",
    status: "Active",
  },
];

export default function Products() {
  const { t } = useLanguage();

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Active":
        return "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400";
      case "Low Stock":
        return "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400";
      case "Out of Stock":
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
            <h1 className="text-3xl font-bold">{t("products")}</h1>
            <p className="text-muted-foreground mt-1">
              Manage your product inventory
            </p>
          </div>
          <button className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-primary-foreground font-medium hover:bg-primary/90 transition-colors">
            <Plus size={18} />
            {t("products.add")}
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
            <option>All Categories</option>
            <option>Electronics</option>
            <option>Accessories</option>
            <option>Bags</option>
          </select>
        </div>

        {/* Products Table */}
        <div className="rounded-lg border border-border bg-card shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-secondary/30">
                  <th className="px-6 py-4 text-left text-sm font-semibold">
                    {t("products.name")}
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">
                    {t("products.category")}
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">
                    {t("products.price")}
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">
                    {t("products.stock")}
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
                {mockProducts.map((product) => (
                  <tr
                    key={product.id}
                    className="border-b border-border hover:bg-secondary/20 transition-colors"
                  >
                    <td className="px-6 py-4 text-sm font-medium">
                      {product.name}
                    </td>
                    <td className="px-6 py-4 text-sm text-muted-foreground">
                      {product.category}
                    </td>
                    <td className="px-6 py-4 text-sm font-medium">
                      {product.price}
                    </td>
                    <td className="px-6 py-4 text-sm">{product.stock}</td>
                    <td className="px-6 py-4 text-sm">
                      <span
                        className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(product.status)}`}
                      >
                        {product.status}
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
              Showing 1 to 8 of {mockProducts.length} products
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
                Next
              </button>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
