import { MainLayout } from "@/components/layout/MainLayout";
import { useLanguage } from "@/contexts/LanguageContext";
import { Plus, Search, Edit, Trash2, Eye } from "lucide-react";

const mockBlogPosts = [
  {
    id: 1,
    title: "Getting Started with React",
    author: "John Doe",
    status: "Published",
    views: 1250,
    date: "2024-01-15",
    category: "Tutorial",
  },
  {
    id: 2,
    title: "Advanced TypeScript Tips",
    author: "Jane Smith",
    status: "Draft",
    views: 0,
    date: "2024-01-14",
    category: "Tutorial",
  },
  {
    id: 3,
    title: "UI Design Best Practices",
    author: "Bob Johnson",
    status: "Published",
    views: 3420,
    date: "2024-01-13",
    category: "Design",
  },
  {
    id: 4,
    title: "Performance Optimization Guide",
    author: "Alice Brown",
    status: "Published",
    views: 2156,
    date: "2024-01-12",
    category: "Performance",
  },
  {
    id: 5,
    title: "Web Development Trends 2024",
    author: "Charlie Wilson",
    status: "Scheduled",
    views: 0,
    date: "2024-01-20",
    category: "News",
  },
  {
    id: 6,
    title: "CSS Grid Mastery",
    author: "Diana Lee",
    status: "Published",
    views: 1890,
    date: "2024-01-11",
    category: "Tutorial",
  },
  {
    id: 7,
    title: "Building Scalable Apps",
    author: "Edward Davis",
    status: "Published",
    views: 4120,
    date: "2024-01-10",
    category: "Architecture",
  },
  {
    id: 8,
    title: "Testing Strategies",
    author: "Fiona Garcia",
    status: "Draft",
    views: 0,
    date: "2024-01-09",
    category: "Testing",
  },
];

export default function Blog() {
  const { t } = useLanguage();

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Published":
        return "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400";
      case "Draft":
        return "bg-gray-100 dark:bg-gray-900/30 text-gray-700 dark:text-gray-400";
      case "Scheduled":
        return "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400";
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
            <h1 className="text-3xl font-bold">{t("blog.posts")}</h1>
            <p className="text-muted-foreground mt-1">
              Create and manage your blog content
            </p>
          </div>
          <button className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-primary-foreground font-medium hover:bg-primary/90 transition-colors">
            <Plus size={18} />
            {t("blog.add")}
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
            <option>Published</option>
            <option>Draft</option>
            <option>Scheduled</option>
          </select>
        </div>

        {/* Blog Posts Table */}
        <div className="rounded-lg border border-border bg-card shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-secondary/30">
                  <th className="px-6 py-4 text-left text-sm font-semibold">
                    {t("blog.title")}
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">
                    {t("blog.author")}
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">
                    Category
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">
                    {t("blog.published")}
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">
                    {t("orders.status")}
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">
                    Views
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">
                    {t("actions")}
                  </th>
                </tr>
              </thead>
              <tbody>
                {mockBlogPosts.map((post) => (
                  <tr
                    key={post.id}
                    className="border-b border-border hover:bg-secondary/20 transition-colors"
                  >
                    <td className="px-6 py-4 text-sm font-medium">
                      {post.title}
                    </td>
                    <td className="px-6 py-4 text-sm text-muted-foreground">
                      {post.author}
                    </td>
                    <td className="px-6 py-4 text-sm text-muted-foreground">
                      {post.category}
                    </td>
                    <td className="px-6 py-4 text-sm text-muted-foreground">
                      {post.date}
                    </td>
                    <td className="px-6 py-4 text-sm">
                      <span
                        className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(post.status)}`}
                      >
                        {post.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm font-medium">
                      {post.views.toLocaleString()}
                    </td>
                    <td className="px-6 py-4 text-sm">
                      <div className="flex items-center gap-2">
                        {post.status === "Published" && (
                          <button className="p-2 rounded-lg hover:bg-secondary transition-colors text-muted-foreground hover:text-foreground">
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
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between border-t border-border px-6 py-4">
            <p className="text-sm text-muted-foreground">
              Showing 1 to 8 of {mockBlogPosts.length} posts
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
