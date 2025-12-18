import { motion } from "motion/react";
import { Trophy, Target, TrendingUp, Award } from "lucide-react";

const leaderboard = [
  { rank: 1, name: "Emma Chen", points: 12840, projects: 15, badge: "🏆", gradient: "from-yellow-400 to-orange-400" },
  { rank: 2, name: "Alex Kumar", points: 11250, projects: 12, badge: "🥈", gradient: "from-gray-300 to-gray-400" },
  { rank: 3, name: "Sarah Lopez", points: 10890, projects: 14, badge: "🥉", gradient: "from-orange-400 to-orange-500" },
  { rank: 4, name: "Michael Chen", points: 9750, projects: 11, badge: "⭐", gradient: "from-blue-400 to-blue-500" },
  { rank: 5, name: "Priya Patel", points: 8920, projects: 10, badge: "⭐", gradient: "from-green-400 to-green-500" },
  { rank: 6, name: "Jordan Lee", points: 8340, projects: 9, badge: "⭐", gradient: "from-purple-400 to-purple-500" },
  { rank: 7, name: "Sofia Martinez", points: 7650, projects: 8, badge: "⭐", gradient: "from-pink-400 to-pink-500" },
  { rank: 8, name: "David Kim", points: 7120, projects: 7, badge: "⭐", gradient: "from-indigo-400 to-indigo-500" },
];

const stats = [
  { label: "Your Rank", value: "#12", icon: Trophy, gradient: "from-yellow-500 to-orange-500" },
  { label: "Eco Points", value: "6,840", icon: Target, gradient: "from-green-500 to-emerald-500" },
  { label: "This Week", value: "+450", icon: TrendingUp, gradient: "from-blue-500 to-cyan-500" },
];

export function LeaderboardPageFull() {
  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl mb-2">Leaderboard</h1>
        <p className="text-gray-600">Top contributors making a difference</p>
      </div>

      {/* User stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white rounded-2xl p-6 shadow-md"
          >
            <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.gradient} flex items-center justify-center mb-4`}>
              <stat.icon className="w-6 h-6 text-white" />
            </div>
            <p className="text-3xl mb-1">{stat.value}</p>
            <p className="text-gray-600">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Leaderboard */}
      <div className="bg-white rounded-2xl shadow-md overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-2xl flex items-center gap-2">
            <Trophy className="w-6 h-6 text-yellow-500" />
            Top Contributors
          </h2>
        </div>

        <div className="divide-y divide-gray-100">
          {leaderboard.map((user, index) => (
            <motion.div
              key={user.rank}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ backgroundColor: "rgba(0,0,0,0.02)" }}
              className="p-6 cursor-pointer"
            >
              <div className="flex items-center gap-4">
                {/* Rank */}
                <div className="w-16 text-center">
                  {user.rank <= 3 ? (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.3 + index * 0.05, type: "spring" }}
                      className={`w-12 h-12 rounded-full bg-gradient-to-br ${user.gradient} flex items-center justify-center text-2xl shadow-lg mx-auto`}
                    >
                      {user.badge}
                    </motion.div>
                  ) : (
                    <div className="text-2xl text-gray-500">#{user.rank}</div>
                  )}
                </div>

                {/* Avatar */}
                <div className={`w-14 h-14 rounded-full bg-gradient-to-br ${user.gradient} flex items-center justify-center text-white text-lg shadow-md`}>
                  {user.name.split(" ").map((n) => n[0]).join("")}
                </div>

                {/* Info */}
                <div className="flex-1">
                  <h3 className="text-lg mb-1">{user.name}</h3>
                  <div className="flex items-center gap-4 text-sm text-gray-600">
                    <div className="flex items-center gap-1">
                      <Target className="w-4 h-4 text-green-500" />
                      <span>{user.points.toLocaleString()} points</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Award className="w-4 h-4 text-purple-500" />
                      <span>{user.projects} projects</span>
                    </div>
                  </div>
                </div>

                {/* Badge for top 3 */}
                {user.rank <= 3 && (
                  <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ delay: 0.4 + index * 0.05, type: "spring" }}
                    className={`px-4 py-2 rounded-full bg-gradient-to-r ${user.gradient} text-white shadow-lg`}
                  >
                    Top {user.rank}
                  </motion.div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Bottom CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="mt-8 bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl p-8 text-white text-center"
      >
        <Trophy className="w-12 h-12 mx-auto mb-4" />
        <h3 className="text-2xl mb-2">Keep Going!</h3>
        <p className="mb-4">Complete more projects and earn eco-points to climb the leaderboard</p>
        <div className="flex items-center justify-center gap-4 text-sm">
          <span>🎯 Complete projects</span>
          <span>•</span>
          <span>🔄 Make exchanges</span>
          <span>•</span>
          <span>📅 Join events</span>
        </div>
      </motion.div>
    </div>
  );
}
