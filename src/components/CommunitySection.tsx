import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef, useState } from "react";
import { Users, MapPin, Activity } from "lucide-react";

const communities = [
  {
    id: 1,
    name: "Green Campus Leaders",
    members: 234,
    category: "Education",
    color: "from-green-500 to-emerald-500",
    position: { x: 20, y: 30 },
  },
  {
    id: 2,
    name: "Ocean Protectors",
    members: 189,
    category: "Conservation",
    color: "from-blue-500 to-cyan-500",
    position: { x: 70, y: 20 },
  },
  {
    id: 3,
    name: "Solar Innovators",
    members: 156,
    category: "Energy",
    color: "from-yellow-500 to-orange-500",
    position: { x: 50, y: 70 },
  },
  {
    id: 4,
    name: "Zero Waste Warriors",
    members: 312,
    category: "Waste Management",
    color: "from-purple-500 to-pink-500",
    position: { x: 15, y: 70 },
  },
  {
    id: 5,
    name: "Urban Gardeners",
    members: 267,
    category: "Agriculture",
    color: "from-green-600 to-teal-500",
    position: { x: 80, y: 60 },
  },
  {
    id: 6,
    name: "Climate Action Network",
    members: 445,
    category: "Advocacy",
    color: "from-red-500 to-orange-500",
    position: { x: 45, y: 40 },
  },
];

export function CommunitySection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [hoveredCommunity, setHoveredCommunity] = useState<number | null>(null);

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 to-indigo-50" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl sm:text-5xl mb-4 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            Community Clusters
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Join vibrant communities of eco-warriors working towards a sustainable future
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Interactive cluster visualization */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative aspect-square bg-white rounded-3xl shadow-2xl overflow-hidden"
          >
            {/* Background grid */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-indigo-50" />
            
            {/* Connection lines */}
            <svg className="absolute inset-0 w-full h-full">
              {communities.map((comm1, i) =>
                communities.slice(i + 1).map((comm2, j) => (
                  <motion.line
                    key={`${comm1.id}-${comm2.id}`}
                    x1={`${comm1.position.x}%`}
                    y1={`${comm1.position.y}%`}
                    x2={`${comm2.position.x}%`}
                    y2={`${comm2.position.y}%`}
                    stroke="rgba(99, 102, 241, 0.1)"
                    strokeWidth="2"
                    initial={{ pathLength: 0 }}
                    animate={isInView ? { pathLength: 1 } : {}}
                    transition={{ duration: 1.5, delay: i * 0.1 }}
                  />
                ))
              )}
            </svg>

            {/* Community nodes */}
            {communities.map((community, index) => (
              <motion.div
                key={community.id}
                className="absolute"
                style={{
                  left: `${community.position.x}%`,
                  top: `${community.position.y}%`,
                  transform: 'translate(-50%, -50%)',
                }}
                initial={{ scale: 0, opacity: 0 }}
                animate={isInView ? { scale: 1, opacity: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                onMouseEnter={() => setHoveredCommunity(community.id)}
                onMouseLeave={() => setHoveredCommunity(null)}
              >
                <motion.div
                  className={`relative cursor-pointer`}
                  whileHover={{ scale: 1.2 }}
                  animate={
                    hoveredCommunity === community.id
                      ? { scale: 1.2 }
                      : { scale: 1 }
                  }
                >
                  {/* Glow effect */}
                  <motion.div
                    className={`absolute inset-0 rounded-full bg-gradient-to-br ${community.color} blur-xl opacity-40`}
                    animate={{
                      scale: [1, 1.5, 1],
                      opacity: [0.4, 0.6, 0.4],
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                  
                  {/* Node */}
                  <div
                    className={`relative w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-br ${community.color} flex items-center justify-center text-white shadow-lg`}
                  >
                    <Users className="w-6 h-6 sm:w-8 sm:h-8" />
                  </div>

                  {/* Tooltip */}
                  {hoveredCommunity === community.id && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="absolute top-full mt-2 left-1/2 transform -translate-x-1/2 bg-white rounded-2xl shadow-xl p-4 whitespace-nowrap z-10 border border-gray-100"
                    >
                      <h4 className="font-medium mb-2">{community.name}</h4>
                      <div className="flex items-center gap-4 text-sm text-gray-600">
                        <div className="flex items-center gap-1">
                          <Users className="w-4 h-4" />
                          <span>{community.members}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Activity className="w-4 h-4" />
                          <span>{community.category}</span>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </motion.div>
              </motion.div>
            ))}
          </motion.div>

          {/* Community list */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-4"
          >
            <h3 className="text-3xl mb-6">Explore Communities</h3>
            {communities.map((community, index) => (
              <motion.div
                key={community.id}
                initial={{ opacity: 0, x: 20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.6 + index * 0.1 }}
                whileHover={{ scale: 1.02, x: 5 }}
                onMouseEnter={() => setHoveredCommunity(community.id)}
                onMouseLeave={() => setHoveredCommunity(null)}
                className={`cursor-pointer p-4 rounded-2xl border-2 transition-all ${
                  hoveredCommunity === community.id
                    ? "border-indigo-500 bg-indigo-50 shadow-lg"
                    : "border-gray-200 bg-white hover:border-indigo-300"
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-12 h-12 rounded-full bg-gradient-to-br ${community.color} flex items-center justify-center text-white`}
                    >
                      <Users className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-medium">{community.name}</h4>
                      <div className="flex items-center gap-3 text-sm text-gray-600">
                        <span className="flex items-center gap-1">
                          <Users className="w-3 h-3" />
                          {community.members} members
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          {community.category}
                        </span>
                      </div>
                    </div>
                  </div>
                  <motion.div
                    animate={
                      hoveredCommunity === community.id
                        ? { x: 5 }
                        : { x: 0 }
                    }
                    className="text-indigo-500"
                  >
                    →
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
