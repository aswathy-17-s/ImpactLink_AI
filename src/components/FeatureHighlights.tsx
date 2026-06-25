import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import {
  MessageCircle,
  Trophy,
  Search,
  Calendar,
  ArrowLeftRight,
  Users,
} from "lucide-react";

const features = [
  {
    icon: MessageCircle,
    title: "AI Mentor",
    description: "Get personalized guidance for your sustainability journey",
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    icon: Trophy,
    title: "Eco Points & Leaderboard",
    description: "Earn rewards and compete with fellow change-makers",
    gradient: "from-yellow-500 to-orange-500",
  },
  {
    icon: Search,
    title: "Semantic Search",
    description: "Find projects and opportunities that match your passion",
    gradient: "from-purple-500 to-pink-500",
  },
  {
    icon: Calendar,
    title: "Projects & Events",
    description: "Join impactful initiatives and sustainability events",
    gradient: "from-green-500 to-emerald-500",
  },
  {
    icon: ArrowLeftRight,
    title: "Exchange",
    description: "Trade skills and resources with the community",
    gradient: "from-red-500 to-rose-500",
  },
  {
    icon: Users,
    title: "Community Clusters",
    description: "Connect with like-minded eco-warriors",
    gradient: "from-indigo-500 to-blue-500",
  },
];

export function FeatureHighlights() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl mb-4 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            Powerful Features
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Everything you need to make a positive impact on our planet
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <FeatureCard
              key={feature.title}
              feature={feature}
              index={index}
              isInView={isInView}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function FeatureCard({
  feature,
  index,
  isInView,
}: {
  feature: typeof features[0];
  index: number;
  isInView: boolean;
}) {
  const Icon = feature.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 50, rotateX: -15 }}
      animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
      transition={{
        duration: 0.6,
        delay: index * 0.1,
      }}
      whileHover={{
        y: -10,
        transition: { duration: 0.3 },
      }}
      className="group relative"
    >
      <div className="relative h-full bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-shadow duration-300 overflow-hidden">
        {/* Gradient background on hover */}
        <motion.div
          className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}
        />

        {/* Icon container */}
        <motion.div
          className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-6 relative`}
          whileHover={{ rotate: 360 }}
          transition={{ duration: 0.6 }}
        >
          <Icon className="w-8 h-8 text-white" />
        </motion.div>

        <h3 className="text-2xl mb-3">{feature.title}</h3>
        <p className="text-gray-600">{feature.description}</p>

        {/* Decorative corner */}
        <motion.div
          className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-br ${feature.gradient} opacity-10 rounded-bl-full`}
          initial={{ scale: 0 }}
          animate={isInView ? { scale: 1 } : {}}
          transition={{ duration: 0.6, delay: index * 0.1 + 0.3 }}
        />
      </div>
    </motion.div>
  );
}
