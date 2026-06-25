import { useState, useEffect } from "react";
import { Trophy, Medal, Award, Zap, TrendingUp, Search, Filter, Flame } from "lucide-react";
import { motion } from "motion/react";

interface LeaderboardEntry {
  _id: string;
  user_id: string;
  rank: number;
  eco_points: number;
  projects_count: number;
  username: string;
  avatar?: string;
}

export function LeaderboardPage() {
  const [rankings, setRankings] = useState<LeaderboardEntry[]>([]);
  const [userRank, setUserRank] = useState<any>(null);
  const [stats, setStats] = useState<any>(null);
  const [filter, setFilter] = useState<"all" | "week" | "month">("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRankings();
    fetchStats();
    fetchUserRank();
  }, [filter]);

  const fetchRankings = async () => {
    try {
      const response = await fetch(`/api/leaderboard/rankings?filter=${filter}&limit=100`);
      const data = await response.json();
      setRankings(data.rankings);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching rankings:", error);
      setLoading(false);
    }
  };

  const fetchStats = async () => {
    try {
      const response = await fetch("/api/leaderboard/stats");
      const data = await response.json();
      setStats(data);
    } catch (error) {
      console.error("Error fetching stats:", error);
    }
  };

  const fetchUserRank = async () => {
    const currentUser = localStorage.getItem("username");
    if (currentUser) {
      try {
        const response = await fetch(`/api/leaderboard/user/${currentUser}/rank`);
        const data = await response.json();
        setUserRank(data);
      } catch (error) {
        console.error("Error fetching user rank:", error);
      }
    }
  };

  const filteredRankings = rankings.filter(entry =>
    entry.username?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getRankColor = (rank: number) => {
    switch (rank) {
      case 1:
        return "from-yellow-400 to-orange-400";
      case 2:
        return "from-gray-300 to-gray-400";
      case 3:
        return "from-orange-400 to-amber-600";
      default:
        return "from-blue-400 to-indigo-400";
    }
  };

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Trophy className="w-6 h-6" />;
      case 2:
        return <Medal className="w-6 h-6" />;
      case 3:
        return <Award className="w-6 h-6" />;
      default:
        return <Flame className="w-6 h-6" />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-yellow-600 to-orange-600 bg-clip-text text-transparent">
            🏆 Leaderboard
          </h1>
          <p className="text-xl text-gray-600">Top contributors making a difference</p>
        </motion.div>

        {/* Stats Cards */}
        {stats && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12"
          >
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 mb-2">Total Users</p>
                  <p className="text-3xl font-bold text-blue-600">{stats.total_users}</p>
                </div>
                <Trophy className="w-12 h-12 text-blue-400 opacity-50" />
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 mb-2">Total Eco Points</p>
                  <p className="text-3xl font-bold text-green-600">{stats.total_eco_points.toLocaleString()}</p>
                </div>
                <Zap className="w-12 h-12 text-green-400 opacity-50" />
              </div>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 mb-2">Avg Eco Points</p>
                  <p className="text-3xl font-bold text-purple-600">{stats.average_eco_points}</p>
                </div>
                <TrendingUp className="w-12 h-12 text-purple-400 opacity-50" />
              </div>
            </div>
          </motion.div>
        )}

        {/* User's Rank Card */}
        {userRank && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl shadow-xl p-8 mb-12 text-white"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-indigo-200 mb-2">Your Rank</p>
                <p className="text-5xl font-bold">#{userRank.rank}</p>
              </div>
              <div className="text-right">
                <p className="text-indigo-200 mb-2">Eco Points</p>
                <p className="text-4xl font-bold">{userRank.eco_points?.toLocaleString() || 0}</p>
              </div>
              <div className="text-right">
                <p className="text-indigo-200 mb-2">Projects</p>
                <p className="text-4xl font-bold">{userRank.projects_count || 0}</p>
              </div>
            </div>
          </motion.div>
        )}

        {/* Filter and Search */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mb-8 flex flex-col md:flex-row gap-4 items-center justify-between"
        >
          <div className="relative flex-1">
            <Search className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search by username..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div className="flex gap-2">
            {(["all", "week", "month"] as const).map(period => (
              <button
                key={period}
                onClick={() => setFilter(period)}
                className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                  filter === period
                    ? "bg-indigo-600 text-white shadow-lg"
                    : "bg-white text-gray-700 border border-gray-300 hover:bg-gray-50"
                }`}
              >
                {period === "all" ? "All Time" : period === "week" ? "This Week" : "This Month"}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Podium (Top 3) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12"
        >
          {filteredRankings.slice(0, 3).map((entry, idx) => (
            <motion.div
              key={entry._id}
              whileHover={{ y: -10 }}
              className={`bg-white rounded-xl shadow-xl p-6 border-t-4 ${
                idx === 0
                  ? "border-yellow-400 md:scale-105"
                  : idx === 1
                  ? "border-gray-400"
                  : "border-orange-400"
              }`}
            >
              <div className="text-center">
                <div className="flex justify-center mb-4">
                  <div
                    className={`w-16 h-16 rounded-full bg-gradient-to-br ${getRankColor(entry.rank)} flex items-center justify-center text-white`}
                  >
                    {getRankIcon(entry.rank)}
                  </div>
                </div>
                <h3 className="text-2xl font-bold mb-2">#{entry.rank}</h3>
                <p className="text-xl font-semibold text-gray-800 mb-4">{entry.username}</p>
                <div className="space-y-2">
                  <div className="flex items-center justify-center gap-2 text-green-600 font-bold">
                    <Zap className="w-5 h-5" />
                    <span>{entry.eco_points?.toLocaleString() || 0}</span>
                  </div>
                  <p className="text-sm text-gray-600">{entry.projects_count || 0} projects</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Full Rankings Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="bg-white rounded-xl shadow-xl overflow-hidden"
        >
          <div className="px-6 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <Trophy className="w-6 h-6" />
              All Rankings
            </h2>
          </div>

          {loading ? (
            <div className="p-12 text-center">
              <p className="text-gray-500">Loading rankings...</p>
            </div>
          ) : filteredRankings.length === 0 ? (
            <div className="p-12 text-center">
              <p className="text-gray-500">No rankings found</p>
            </div>
          ) : (
            <div className="divide-y">
              {filteredRankings.map((entry, index) => (
                <motion.div
                  key={entry._id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  whileHover={{ backgroundColor: "rgba(99, 102, 241, 0.05)" }}
                  className="px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center gap-4 flex-1">
                    <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${getRankColor(entry.rank)} flex items-center justify-center text-white font-bold`}>
                      #{entry.rank}
                    </div>
                    <div>
                      <p className="font-semibold text-gray-800">{entry.username}</p>
                      <p className="text-sm text-gray-500">{entry.projects_count || 0} projects</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-6 text-right">
                    <div>
                      <div className="flex items-center gap-1 text-green-600 font-bold">
                        <Zap className="w-4 h-4" />
                        {entry.eco_points?.toLocaleString() || 0}
                      </div>
                      <p className="text-xs text-gray-500">eco-points</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
