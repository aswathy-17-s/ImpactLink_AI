import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import { Trophy, Medal, Award, TrendingUp, Zap } from "lucide-react";

const topContributors = [
  {
    rank: 1,
    name: "Emma Thompson",
    ecoPoints: 15420,
    projects: 23,
    avatar: "ET",
    trend: "+245",
    badge: "Eco Champion",
  },
  {
    rank: 2,
    name: "Marcus Chen",
    ecoPoints: 14890,
    projects: 19,
    avatar: "MC",
    trend: "+198",
    badge: "Green Leader",
  },
  {
    rank: 3,
    name: "Sofia Rodriguez",
    ecoPoints: 13750,
    projects: 21,
    avatar: "SR",
    trend: "+167",
    badge: "Planet Hero",
  },
  {
    rank: 4,
    name: "Alex Kumar",
    ecoPoints: 12980,
    projects: 17,
    avatar: "AK",
    trend: "+134",
    badge: "Sustainability Star",
  },
  {
    rank: 5,
    name: "Lisa Wang",
    ecoPoints: 12340,
    projects: 15,
    avatar: "LW",
    trend: "+120",
    badge: "Climate Warrior",
  },
];

export function LeaderboardSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl sm:text-5xl mb-4 bg-gradient-to-r from-yellow-600 to-orange-600 bg-clip-text text-transparent">
            Top Contributors
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Celebrating our eco-champions making the biggest impact
          </p>
        </motion.div>

        {/* Top 3 podium */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 max-w-5xl mx-auto">
          {topContributors.slice(0, 3).map((contributor, index) => (
            <PodiumCard
              key={contributor.rank}
              contributor={contributor}
              index={index}
              isInView={isInView}
            />
          ))}
        </div>

        {/* Rest of the leaderboard */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="bg-white rounded-3xl shadow-xl overflow-hidden max-w-4xl mx-auto"
        >
          {topContributors.map((contributor, index) => (
            <LeaderboardRow
              key={contributor.rank}
              contributor={contributor}
              index={index}
              isInView={isInView}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function PodiumCard({
  contributor,
  index,
  isInView,
}: {
  contributor: typeof topContributors[0];
  index: number;
  isInView: boolean;
}) {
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
        return <Trophy className="w-8 h-8" />;
      case 2:
        return <Medal className="w-8 h-8" />;
      case 3:
        return <Award className="w-8 h-8" />;
      default:
        return <Trophy className="w-8 h-8" />;
    }
  };

  const order = index === 0 ? 1 : index === 1 ? 2 : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 50, scale: 0.9 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.6, delay: order * 0.1 }}
      className={`order-${order} md:order-${index}`}
      style={{ order: order }}
    >
      <motion.div
        whileHover={{ y: -10, scale: 1.05 }}
        className={`relative bg-white rounded-3xl p-6 shadow-xl ${
          contributor.rank === 1 ? "md:-mt-8" : ""
        }`}
      >
        {/* Glow effect */}
        <motion.div
          className={`absolute -inset-1 bg-gradient-to-br ${getRankColor(
            contributor.rank
          )} rounded-3xl blur-lg opacity-30`}
          animate={{
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 2, repeat: Infinity }}
        />

        <div className="relative">
          {/* Rank badge */}
          <motion.div
            className={`absolute -top-10 left-1/2 transform -translate-x-1/2 w-16 h-16 rounded-full bg-gradient-to-br ${getRankColor(
              contributor.rank
            )} flex items-center justify-center text-white shadow-lg`}
            animate={{
              rotate: [0, 360],
            }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          >
            <motion.div
              animate={{
                rotate: [0, -360],
              }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            >
              {getRankIcon(contributor.rank)}
            </motion.div>
          </motion.div>

          <div className="mt-8 text-center">
            <div
              className={`w-20 h-20 mx-auto rounded-full bg-gradient-to-br ${getRankColor(
                contributor.rank
              )} flex items-center justify-center text-white text-2xl mb-4`}
            >
              {contributor.avatar}
            </div>
            <h3 className="text-xl mb-2">{contributor.name}</h3>
            <div className={`text-sm text-gray-500 mb-4`}>{contributor.badge}</div>

            <div className="space-y-2 mb-4">
              <div className="flex items-center justify-center gap-2">
                <Zap className="w-5 h-5 text-green-500" />
                <span className="text-2xl">{contributor.ecoPoints.toLocaleString()}</span>
              </div>
              <div className="text-sm text-gray-500">{contributor.projects} projects completed</div>
            </div>

            <div className="flex items-center justify-center gap-1 text-sm text-green-600">
              <TrendingUp className="w-4 h-4" />
              <span>{contributor.trend} this week</span>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function LeaderboardRow({
  contributor,
  index,
  isInView,
}: {
  contributor: typeof topContributors[0];
  index: number;
  isInView: boolean;
}) {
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

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
      whileHover={{ backgroundColor: "rgba(99, 102, 241, 0.05)", x: 5 }}
      className={`p-4 sm:p-6 flex items-center justify-between ${
        index !== topContributors.length - 1 ? "border-b border-gray-100" : ""
      }`}
    >
      <div className="flex items-center gap-4 flex-1">
        <div
          className={`w-10 h-10 rounded-full bg-gradient-to-br ${getRankColor(
            contributor.rank
          )} flex items-center justify-center text-white flex-shrink-0`}
        >
          #{contributor.rank}
        </div>
        <div
          className={`w-12 h-12 rounded-full bg-gradient-to-br ${getRankColor(
            contributor.rank
          )} flex items-center justify-center text-white flex-shrink-0`}
        >
          {contributor.avatar}
        </div>
        <div className="min-w-0 flex-1">
          <h4 className="font-medium truncate">{contributor.name}</h4>
          <p className="text-sm text-gray-500 truncate">{contributor.badge}</p>
        </div>
      </div>

      <div className="flex items-center gap-4 sm:gap-8">
        <div className="text-right hidden sm:block">
          <div className="flex items-center gap-1 text-green-600">
            <TrendingUp className="w-4 h-4" />
            <span className="text-sm">{contributor.trend}</span>
          </div>
          <div className="text-xs text-gray-500">{contributor.projects} projects</div>
        </div>
        <div className="text-right">
          <div className="flex items-center gap-1">
            <Zap className="w-4 h-4 text-green-500" />
            <span className="font-medium">{contributor.ecoPoints.toLocaleString()}</span>
          </div>
          <div className="text-xs text-gray-500">eco-points</div>
        </div>
      </div>
    </motion.div>
  );
}
