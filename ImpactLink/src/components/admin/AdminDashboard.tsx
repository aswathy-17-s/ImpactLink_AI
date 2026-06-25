import { useState } from "react";
import { motion } from "motion/react";
import {
  Users,
  FolderKanban,
  ArrowLeftRight,
  AlertTriangle,
  LogOut,
  TrendingUp,
  Activity,
  Target,
} from "lucide-react";
import { Button } from "../ui/button";

interface AdminDashboardProps {
  onLogout: () => void;
}

const stats = [
  {
    label: "Total Users",
    value: "10,234",
    change: "+12%",
    icon: Users,
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    label: "Active Projects",
    value: "456",
    change: "+8%",
    icon: FolderKanban,
    gradient: "from-green-500 to-emerald-500",
  },
  {
    label: "Exchanges",
    value: "1,234",
    change: "+15%",
    icon: ArrowLeftRight,
    gradient: "from-orange-500 to-pink-500",
  },
  {
    label: "Reports",
    value: "12",
    change: "-5%",
    icon: AlertTriangle,
    gradient: "from-red-500 to-rose-500",
  },
];

const recentUsers = [
  {
    name: "Hana",
    email: "hana@impactlink.ai",
    joined: "2 hours ago",
    status: "Active",
  },
  {
    name: "Arjun",
    email: "arjun@impactlink.ai",
    joined: "5 hours ago",
    status: "Active",
  },
  {
    name: "Dhanalakshmi",
    email: "dhanalakshmi@impactlink.ai",
    joined: "1 day ago",
    status: "Active",
  },
  {
    name: "Krish",
    email: "krish@impactlink.ai",
    joined: "2 days ago",
    status: "Pending",
  },
];

const recentProjects = [
  {
    name: "Urban Garden Initiative",
    leader: "Hana",
    participants: 45,
    status: "Active",
  },
  {
    name: "Clean Ocean Project",
    leader: "Arjun",
    participants: 89,
    status: "Active",
  },
  {
    name: "Solar Panel Workshop",
    leader: "Dhanalakshmi",
    participants: 32,
    status: "Review",
  },
  {
    name: "Zero Waste Campus",
    leader: "Aswathy",
    participants: 56,
    status: "Active",
  },
];

const reports = [
  {
    id: 1,
    type: "Spam",
    reporter: "User #2341",
    reported: "User #5678",
    date: "2 hours ago",
    status: "Pending",
  },
  {
    id: 2,
    type: "Inappropriate",
    reporter: "User #1234",
    reported: "Project #890",
    date: "1 day ago",
    status: "Resolved",
  },
];

export function AdminDashboard({
  onLogout,
}: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<
    "overview" | "users" | "projects" | "exchanges" | "reports"
  >("overview");

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-8 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Admin Dashboard
            </h1>
            <p className="text-gray-600 text-sm">
              ImpactLink AI Platform Management
            </p>
          </div>
          <Button
            onClick={onLogout}
            variant="outline"
            className="border-red-200 text-red-600 hover:bg-red-50"
          >
            <LogOut className="w-4 h-4 mr-2" />
            Logout
          </Button>
        </div>
      </header>

      <div className="p-8">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-2xl p-6 shadow-md"
            >
              <div className="flex items-center justify-between mb-4">
                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.gradient} flex items-center justify-center`}
                >
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
                <span
                  className={`text-sm ${stat.change.startsWith("+") ? "text-green-600" : "text-red-600"}`}
                >
                  {stat.change}
                </span>
              </div>
              <p className="text-3xl mb-1">{stat.value}</p>
              <p className="text-gray-600">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-8 overflow-x-auto">
          {[
            "overview",
            "users",
            "projects",
            "exchanges",
            "reports",
          ].map((tab) => (
            <Button
              key={tab}
              onClick={() =>
                setActiveTab(tab as typeof activeTab)
              }
              variant={
                activeTab === tab ? "default" : "outline"
              }
              className={`rounded-xl capitalize ${
                activeTab === tab
                  ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white"
                  : ""
              }`}
            >
              {tab}
            </Button>
          ))}
        </div>

        {/* Content */}
        {activeTab === "overview" && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-2xl p-6 shadow-md"
            >
              <h2 className="text-xl mb-4">Recent Users</h2>
              <div className="space-y-3">
                {recentUsers.map((user, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-xl"
                  >
                    <div>
                      <p className="font-medium">{user.name}</p>
                      <p className="text-sm text-gray-500">
                        {user.email}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-600">
                        {user.joined}
                      </p>
                      <span
                        className={`text-xs px-2 py-1 rounded-full ${
                          user.status === "Active"
                            ? "bg-green-100 text-green-700"
                            : "bg-yellow-100 text-yellow-700"
                        }`}
                      >
                        {user.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-2xl p-6 shadow-md"
            >
              <h2 className="text-xl mb-4">Recent Projects</h2>
              <div className="space-y-3">
                {recentProjects.map((project, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-xl"
                  >
                    <div>
                      <p className="font-medium">
                        {project.name}
                      </p>
                      <p className="text-sm text-gray-500">
                        By {project.leader} •{" "}
                        {project.participants} participants
                      </p>
                    </div>
                    <span
                      className={`text-xs px-2 py-1 rounded-full ${
                        project.status === "Active"
                          ? "bg-green-100 text-green-700"
                          : "bg-blue-100 text-blue-700"
                      }`}
                    >
                      {project.status}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        )}

        {activeTab === "users" && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl p-6 shadow-md"
          >
            <h2 className="text-xl mb-4">User Management</h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4">
                      Name
                    </th>
                    <th className="text-left py-3 px-4">
                      Email
                    </th>
                    <th className="text-left py-3 px-4">
                      Joined
                    </th>
                    <th className="text-left py-3 px-4">
                      Status
                    </th>
                    <th className="text-left py-3 px-4">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {recentUsers.map((user, index) => (
                    <tr
                      key={index}
                      className="border-b border-gray-100 hover:bg-gray-50"
                    >
                      <td className="py-3 px-4">{user.name}</td>
                      <td className="py-3 px-4">
                        {user.email}
                      </td>
                      <td className="py-3 px-4">
                        {user.joined}
                      </td>
                      <td className="py-3 px-4">
                        <span
                          className={`px-2 py-1 rounded-full text-xs ${
                            user.status === "Active"
                              ? "bg-green-100 text-green-700"
                              : "bg-yellow-100 text-yellow-700"
                          }`}
                        >
                          {user.status}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <Button
                          size="sm"
                          variant="outline"
                          className="mr-2"
                        >
                          View
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className="text-red-600 border-red-200 hover:bg-red-50"
                        >
                          Ban
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        )}

        {activeTab === "reports" && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl p-6 shadow-md"
          >
            <h2 className="text-xl mb-4">Reported Content</h2>
            <div className="space-y-4">
              {reports.map((report) => (
                <div
                  key={report.id}
                  className="p-4 border border-gray-200 rounded-xl"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <span className="px-2 py-1 bg-red-100 text-red-700 rounded-full text-xs">
                        {report.type}
                      </span>
                      <p className="mt-2 text-gray-600">
                        Reporter: {report.reporter}
                      </p>
                      <p className="text-gray-600">
                        Reported: {report.reported}
                      </p>
                      <p className="text-sm text-gray-500 mt-1">
                        {report.date}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        className="bg-green-500 hover:bg-green-600"
                      >
                        Resolve
                      </Button>
                      <Button size="sm" variant="outline">
                        View
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}