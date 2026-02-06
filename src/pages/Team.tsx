import { MainLayout } from "@/components/layout/MainLayout";
import { useLanguage } from "@/contexts/LanguageContext";
import { Plus, Search, Edit, Trash2, Shield, Clock } from "lucide-react";

const mockTeamMembers = [
  {
    id: 1,
    name: "Sarah Anderson",
    email: "sarah@example.com",
    role: "Admin",
    status: "Active",
    joinDate: "2023-06-10",
    lastActive: "2024-01-16 14:30",
  },
  {
    id: 2,
    name: "Michael Chen",
    email: "michael@example.com",
    role: "Manager",
    status: "Active",
    joinDate: "2023-08-15",
    lastActive: "2024-01-16 10:15",
  },
  {
    id: 3,
    name: "Emma Rodriguez",
    email: "emma@example.com",
    role: "Editor",
    status: "Active",
    joinDate: "2023-10-20",
    lastActive: "2024-01-15 16:45",
  },
  {
    id: 4,
    name: "David Thompson",
    email: "david@example.com",
    role: "Viewer",
    status: "Inactive",
    joinDate: "2023-09-05",
    lastActive: "2024-01-10 09:20",
  },
  {
    id: 5,
    name: "Lisa Martinez",
    email: "lisa@example.com",
    role: "Editor",
    status: "Active",
    joinDate: "2023-11-12",
    lastActive: "2024-01-16 13:00",
  },
  {
    id: 6,
    name: "James Wilson",
    email: "james@example.com",
    role: "Manager",
    status: "Active",
    joinDate: "2023-07-25",
    lastActive: "2024-01-14 11:30",
  },
];

const getRoleBadgeColor = (role: string) => {
  switch (role) {
    case "Admin":
      return "bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400";
    case "Manager":
      return "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400";
    case "Editor":
      return "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400";
    case "Viewer":
      return "bg-gray-100 dark:bg-gray-900/30 text-gray-700 dark:text-gray-400";
    default:
      return "bg-gray-100 dark:bg-gray-900/30 text-gray-700 dark:text-gray-400";
  }
};

const getStatusColor = (status: string) => {
  switch (status) {
    case "Active":
      return "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400";
    case "Inactive":
      return "bg-gray-100 dark:bg-gray-900/30 text-gray-700 dark:text-gray-400";
    default:
      return "bg-gray-100 dark:bg-gray-900/30 text-gray-700 dark:text-gray-400";
  }
};

export default function Team() {
  const { t } = useLanguage();

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Team Management</h1>
            <p className="text-muted-foreground mt-1">
              Manage team members and their permissions
            </p>
          </div>
          <button className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-primary-foreground font-medium hover:bg-primary/90 transition-colors">
            <Plus size={18} />
            Invite Member
          </button>
        </div>

        {/* Team Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
            <p className="text-sm text-muted-foreground mb-2">Total Members</p>
            <p className="text-3xl font-bold">6</p>
            <p className="text-xs text-muted-foreground mt-2">
              5 active members
            </p>
          </div>
          <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
            <p className="text-sm text-muted-foreground mb-2">Admins</p>
            <p className="text-3xl font-bold">1</p>
            <p className="text-xs text-muted-foreground mt-2">Full access</p>
          </div>
          <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
            <p className="text-sm text-muted-foreground mb-2">Managers</p>
            <p className="text-3xl font-bold">2</p>
            <p className="text-xs text-muted-foreground mt-2">Edit & manage</p>
          </div>
          <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
            <p className="text-sm text-muted-foreground mb-2">Editors</p>
            <p className="text-3xl font-bold">3</p>
            <p className="text-xs text-muted-foreground mt-2">Create & edit</p>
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
            <option>All Status</option>
            <option>Active</option>
            <option>Inactive</option>
          </select>
          <select className="px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary">
            <option>All Roles</option>
            <option>Admin</option>
            <option>Manager</option>
            <option>Editor</option>
            <option>Viewer</option>
          </select>
        </div>

        {/* Team Members Table */}
        <div className="rounded-lg border border-border bg-card shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-secondary/30">
                  <th className="px-6 py-4 text-left text-sm font-semibold">
                    Member
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">
                    Email
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">
                    Role
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">
                    Status
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">
                    Joined
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">
                    Last Active
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {mockTeamMembers.map((member) => (
                  <tr
                    key={member.id}
                    className="border-b border-border hover:bg-secondary/20 transition-colors"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center text-sm font-bold text-primary-foreground">
                          {member.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </div>
                        <div>
                          <p className="text-sm font-semibold">{member.name}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-muted-foreground">
                      {member.email}
                    </td>
                    <td className="px-6 py-4 text-sm">
                      <div className="flex items-center gap-2">
                        <Shield size={14} className="text-muted-foreground" />
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-medium ${getRoleBadgeColor(member.role)}`}
                        >
                          {member.role}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm">
                      <span
                        className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(member.status)}`}
                      >
                        {member.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-muted-foreground">
                      {member.joinDate}
                    </td>
                    <td className="px-6 py-4 text-sm text-muted-foreground flex items-center gap-2">
                      <Clock size={14} />
                      {member.lastActive}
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
              Showing 1 to 6 of {mockTeamMembers.length} members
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

        {/* Role Permissions Info */}
        <div className="rounded-lg border border-border bg-card p-6 shadow-sm">
          <h2 className="text-lg font-semibold mb-6">Role Permissions</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {[
              {
                role: "Admin",
                permissions: [
                  "Full Access",
                  "Manage Team",
                  "View Analytics",
                  "All Settings",
                ],
              },
              {
                role: "Manager",
                permissions: [
                  "Manage Content",
                  "View Analytics",
                  "Manage Orders",
                  "Edit Settings",
                ],
              },
              {
                role: "Editor",
                permissions: [
                  "Create/Edit Content",
                  "View Orders",
                  "Limited Analytics",
                ],
              },
              { role: "Viewer", permissions: ["View Only", "No Edit Rights"] },
            ].map((item) => (
              <div
                key={item.role}
                className="rounded-lg border border-border p-4 bg-secondary/20"
              >
                <p className="font-semibold mb-3">{item.role}</p>
                <ul className="space-y-2">
                  {item.permissions.map((perm) => (
                    <li
                      key={perm}
                      className="text-xs text-muted-foreground flex items-start gap-2"
                    >
                      <span className="text-primary mt-1">✓</span>
                      {perm}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
