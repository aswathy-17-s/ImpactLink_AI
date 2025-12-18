import { motion } from "motion/react";
import { Target, Award, Calendar, Users, Edit2 } from "lucide-react";
import { Button } from "../ui/button";

export function ProfilePage() {
  return (
    <div className="p-8">
      <div className="max-w-4xl mx-auto">
        {/* Profile header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl shadow-lg overflow-hidden mb-8"
        >
          <div className="h-32 bg-gradient-to-r from-green-500 via-emerald-500 to-teal-500" />
          <div className="px-8 pb-8">
            <div className="flex flex-col sm:flex-row items-start sm:items-end gap-6 -mt-16">
              <div className="w-32 h-32 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white text-4xl border-4 border-white shadow-lg">
                JD
              </div>
              <div className="flex-1">
                <h1 className="text-3xl mb-1">John Doe</h1>
                <p className="text-gray-600 mb-4">Eco Warrior • Student</p>
                <Button className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 rounded-xl">
                  <Edit2 className="w-4 h-4 mr-2" />
                  Edit Profile
                </Button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {[
            { icon: Target, label: "Eco Points", value: "12,840", gradient: "from-green-500 to-emerald-500" },
            { icon: Award, label: "Projects", value: "15", gradient: "from-blue-500 to-cyan-500" },
            { icon: Calendar, label: "Events", value: "8", gradient: "from-purple-500 to-pink-500" },
            { icon: Users, label: "Connections", value: "234", gradient: "from-orange-500 to-red-500" },
          ].map((stat, index) => (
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

        {/* Badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white rounded-2xl p-8 shadow-md mb-8"
        >
          <h2 className="text-2xl mb-6">Achievements</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { name: "Eco Champion", emoji: "🏆", color: "from-yellow-400 to-orange-400" },
              { name: "Green Leader", emoji: "🌱", color: "from-green-400 to-emerald-400" },
              { name: "Planet Hero", emoji: "🌍", color: "from-blue-400 to-cyan-400" },
              { name: "Sustainability Star", emoji: "⭐", color: "from-purple-400 to-pink-400" },
            ].map((badge, index) => (
              <motion.div
                key={badge.name}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.5 + index * 0.1 }}
                className={`bg-gradient-to-br ${badge.color} rounded-2xl p-6 text-center text-white`}
              >
                <div className="text-4xl mb-2">{badge.emoji}</div>
                <p className="text-sm">{badge.name}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Bio */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-white rounded-2xl p-8 shadow-md"
        >
          <h2 className="text-2xl mb-4">About</h2>
          <p className="text-gray-600 mb-4">
            Passionate about environmental sustainability and climate action. Currently working on multiple
            green initiatives and always looking to collaborate with like-minded individuals.
          </p>
          <p className="text-gray-600">
            Interested in renewable energy, urban gardening, and waste management solutions.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
