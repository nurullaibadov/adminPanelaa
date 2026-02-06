import { MainLayout } from "@/components/layout/MainLayout";
import { useLanguage } from "@/contexts/LanguageContext";
import { Search, Star, MessageSquare, Trash2, Flag, Check } from "lucide-react";

const mockReviews = [
  {
    id: 1,
    product: "Wireless Headphones",
    customer: "John Doe",
    rating: 5,
    title: "Excellent quality!",
    content: "Amazing sound quality and very comfortable. Highly recommended!",
    status: "Approved",
    date: "2024-01-15",
    helpful: 234,
  },
  {
    id: 2,
    product: "USB-C Cable",
    customer: "Jane Smith",
    rating: 4,
    title: "Good value for money",
    content: "Works perfectly fine, durable cable. Good price point.",
    status: "Approved",
    date: "2024-01-14",
    helpful: 156,
  },
  {
    id: 3,
    product: "Phone Stand",
    customer: "Bob Johnson",
    rating: 3,
    title: "Average product",
    content: "Does the job but not exceptional. Some wobbling.",
    status: "Approved",
    date: "2024-01-13",
    helpful: 42,
  },
  {
    id: 4,
    product: "Laptop Backpack",
    customer: "Alice Brown",
    rating: 5,
    title: "Best backpack ever",
    content: "Spacious, comfortable, and well-made. Worth every penny!",
    status: "Pending",
    date: "2024-01-12",
    helpful: 0,
  },
  {
    id: 5,
    product: "Mechanical Keyboard",
    customer: "Charlie Wilson",
    rating: 2,
    title: "Not what I expected",
    content:
      "Keyboard quality is okay but customer service was poor. Slow delivery.",
    status: "Flagged",
    date: "2024-01-11",
    helpful: 89,
  },
  {
    id: 6,
    product: "Wireless Mouse",
    customer: "Diana Lee",
    rating: 4,
    title: "Very responsive",
    content: "Mouse is responsive and battery lasts long. Good purchase!",
    status: "Approved",
    date: "2024-01-10",
    helpful: 198,
  },
];

const StarRating = ({ rating }: { rating: number }) => (
  <div className="flex items-center gap-1">
    {[...Array(5)].map((_, i) => (
      <Star
        key={i}
        size={16}
        className={
          i < rating
            ? "fill-yellow-400 text-yellow-400"
            : "text-gray-300 dark:text-gray-600"
        }
      />
    ))}
  </div>
);

const getStatusColor = (status: string) => {
  switch (status) {
    case "Approved":
      return "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400";
    case "Pending":
      return "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400";
    case "Flagged":
      return "bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400";
    default:
      return "bg-gray-100 dark:bg-gray-900/30 text-gray-700 dark:text-gray-400";
  }
};

export default function Reviews() {
  const { t } = useLanguage();

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Reviews & Ratings</h1>
            <p className="text-muted-foreground mt-1">
              Manage customer reviews and ratings
            </p>
          </div>
        </div>

        {/* Rating Summary */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
            <p className="text-sm text-muted-foreground mb-3">Average Rating</p>
            <div className="flex items-center gap-2">
              <p className="text-4xl font-bold">4.3</p>
              <div>
                <StarRating rating={4} />
                <p className="text-xs text-muted-foreground mt-1">
                  from 856 reviews
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
            <p className="text-sm text-muted-foreground mb-3">5 Star Reviews</p>
            <p className="text-3xl font-bold">542</p>
            <p className="text-xs text-muted-foreground mt-2">63.3% of total</p>
          </div>

          <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
            <p className="text-sm text-muted-foreground mb-3">
              Pending Approval
            </p>
            <p className="text-3xl font-bold">12</p>
            <p className="text-xs text-muted-foreground mt-2">
              Needs moderation
            </p>
          </div>

          <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
            <p className="text-sm text-muted-foreground mb-3">
              Flagged Reviews
            </p>
            <p className="text-3xl font-bold">3</p>
            <p className="text-xs text-muted-foreground mt-2">
              Requires attention
            </p>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-4">
          <div className="relative flex-1 min-w-xs">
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
            <option>Approved</option>
            <option>Pending</option>
            <option>Flagged</option>
          </select>
          <select className="px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary">
            <option>All Ratings</option>
            <option>5 Stars</option>
            <option>4 Stars</option>
            <option>3 Stars</option>
            <option>2 Stars</option>
            <option>1 Star</option>
          </select>
        </div>

        {/* Reviews List */}
        <div className="space-y-4">
          {mockReviews.map((review) => (
            <div
              key={review.id}
              className="rounded-lg border border-border bg-card p-6 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <div>
                      <p className="font-semibold">{review.customer}</p>
                      <p className="text-xs text-muted-foreground">
                        {review.product}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <StarRating rating={review.rating} />
                    <span className="text-xs text-muted-foreground">
                      {review.date}
                    </span>
                  </div>
                </div>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(review.status)}`}
                >
                  {review.status}
                </span>
              </div>

              <div className="mb-4">
                <h3 className="font-semibold text-sm mb-1">{review.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {review.content}
                </p>
              </div>

              <div className="flex items-center justify-between border-t border-border pt-4">
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                  <MessageSquare size={16} />
                  <span>{review.helpful} found helpful</span>
                </div>
                <div className="flex items-center gap-2">
                  {review.status === "Pending" && (
                    <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 hover:bg-green-200 dark:hover:bg-green-900/50 transition-colors text-xs font-medium">
                      <Check size={14} />
                      Approve
                    </button>
                  )}
                  {review.status === "Flagged" && (
                    <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 hover:bg-blue-200 dark:hover:bg-blue-900/50 transition-colors text-xs font-medium">
                      <Check size={14} />
                      Review
                    </button>
                  )}
                  <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg hover:bg-secondary transition-colors text-xs font-medium">
                    <Flag size={14} />
                    Flag
                  </button>
                  <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg hover:bg-destructive/10 text-destructive transition-colors text-xs font-medium">
                    <Trash2 size={14} />
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </MainLayout>
  );
}
