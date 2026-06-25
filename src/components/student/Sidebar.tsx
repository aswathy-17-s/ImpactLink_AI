import { motion } from "motion/react";
import {
  Home,
  MessageCircle,
  FolderKanban,
  ArrowLeftRight,
  Calendar,
  Sparkles,
  Users,
  Trophy,
  User,
  LogOut,
  Moon,
  Sun,
} from "lucide-react";
import { StudentPage } from "./StudentDashboard";
import { useTheme } from "../../contexts/ThemeContext";

interface SidebarProps {
  currentPage: StudentPage;
  onNavigate: (page: StudentPage) => void;
  onLogout: () => void;
}

const navItems = [
  { id: "feed" as StudentPage, label: "Home", icon: Home },
  { id: "chat" as StudentPage, label: "Messages", icon: MessageCircle, badge: 3 },
  { id: "projects" as StudentPage, label: "Projects", icon: FolderKanban },
  { id: "exchanges" as StudentPage, label: "Exchanges", icon: ArrowLeftRight },
  { id: "events" as StudentPage, label: "Events", icon: Calendar },
  { id: "mentor" as StudentPage, label: "AI Mentor", icon: Sparkles },
  { id: "community" as StudentPage, label: "Community", icon: Users },
  { id: "leaderboard" as StudentPage, label: "Leaderboard", icon: Trophy },
];

export function Sidebar({ currentPage, onNavigate, onLogout }: SidebarProps) {
  const { theme, toggleTheme } = useTheme();

  return (
    <aside className="w-64 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-700 flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-gray-200 dark:border-gray-700">
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="flex items-center gap-3 cursor-pointer"
          onClick={() => onNavigate("feed")}
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-lg bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
              ImpactLink
            </h1>
            <p className="text-xs text-gray-500 dark:text-gray-400">Eco Platform</p>
          </div>
        </motion.div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
        {navItems.map((item) => (
          <motion.button
            key={item.id}
            onClick={() => onNavigate(item.id)}
            whileHover={{ x: 4 }}
            whileTap={{ scale: 0.98 }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all relative ${
              currentPage === item.id
                ? "bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-lg"
                : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
            }`}
          >
            <item.icon className="w-5 h-5" />
            <span className="flex-1 text-left">{item.label}</span>
            {item.badge && currentPage !== item.id && (
              <span className="w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                {item.badge}
              </span>
            )}
          </motion.button>
        ))}
      </nav>

      {/* Profile and logout */}
      <div className="p-4 border-t border-gray-200 dark:border-gray-700 space-y-2">
        <motion.button
          onClick={() => onNavigate("profile")}
          whileHover={{ x: 4 }}
          whileTap={{ scale: 0.98 }}
          className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
            currentPage === "profile"
              ? "bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-lg"
              : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
          }`}
        >
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white text-sm">
            JD
          </div>
          <div className="flex-1 text-left">
            <p className="text-sm">Arav Kumar</p>
            <p
              className={`text-xs ${
                currentPage === "profile" ? "text-gray-100" : "text-gray-500 dark:text-gray-400"
              }`}
            >
              View Profile
            </p>
          </div>
        </motion.button>

        <motion.button
          onClick={toggleTheme}
          whileHover={{ x: 4 }}
          whileTap={{ scale: 0.98 }}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all"
        >
          {theme === "dark" ? (
            <Sun className="w-5 h-5" />
          ) : (
            <Moon className="w-5 h-5" />
          )}
          <span>{theme === "dark" ? "Light Mode" : "Dark Mode"}</span>
        </motion.button>

        <motion.button
          onClick={onLogout}
          whileHover={{ x: 4 }}
          whileTap={{ scale: 0.98 }}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 transition-all"
        >
          <LogOut className="w-5 h-5" />
          <span>Logout</span>
        </motion.button>
      </div>
    </aside>
  );
}