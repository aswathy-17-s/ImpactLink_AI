import { motion } from "motion/react";
import { ArrowRight, Sparkles, Target, Zap, Globe } from "lucide-react";
import { Button } from "../ui/button";
import { FeatureHighlights } from "../FeatureHighlights";
import { Footer } from "../Footer";
import { PageType } from "../../App";

interface HomePageProps {
  onNavigate: (page: PageType) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Animated gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-600 via-pink-500 to-orange-500 opacity-90" />
        
        {/* Animated particles */}
        <div className="absolute inset-0">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-white rounded-full opacity-30"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -30, 0],
                opacity: [0.3, 0.6, 0.3],
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-white"
            >
              <Sparkles className="w-4 h-4" />
              <span>Powered by AI for Sustainability</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-5xl sm:text-6xl lg:text-7xl text-white"
            >
              Connect, Collaborate & Contribute to a{" "}
              <span className="relative inline-block">
                <span className="relative z-10">Greener Future</span>
                <motion.span
                  className="absolute bottom-2 left-0 w-full h-3 bg-green-400 opacity-50"
                  initial={{ width: 0 }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 0.8, delay: 1 }}
                />
              </span>{" "}
              🌱
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="text-xl sm:text-2xl text-white/90 max-w-3xl mx-auto"
            >
              Join the community of change-makers. Work on impactful projects, earn eco-points, and make a real difference.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  size="lg"
                  onClick={() => onNavigate("projects")}
                  className="bg-white text-purple-600 hover:bg-white/90 shadow-2xl text-lg px-8 py-6 rounded-full"
                >
                  Explore Projects
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </motion.div>
              
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  size="lg"
                  variant="outline"
                  onClick={() => onNavigate("exchange")}
                  className="border-2 border-white text-white hover:bg-white hover:text-purple-600 text-lg px-8 py-6 rounded-full bg-transparent"
                >
                  Start Exchange
                </Button>
              </motion.div>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1 }}
              className="grid grid-cols-3 gap-8 max-w-2xl mx-auto pt-12"
            >
              {[
                { value: "500+", label: "Active Projects", icon: Target },
                { value: "10k+", label: "Community Members", icon: Globe },
                { value: "1M+", label: "Eco Points Earned", icon: Zap },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.5, delay: 1.2 + i * 0.1 }}
                  className="text-white"
                >
                  <div className="flex justify-center mb-2">
                    <stat.icon className="w-8 h-8" />
                  </div>
                  <div className="text-3xl sm:text-4xl">{stat.value}</div>
                  <div className="text-sm sm:text-base text-white/80">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-6 h-10 border-2 border-white rounded-full flex items-start justify-center p-2">
            <motion.div
              className="w-1.5 h-1.5 bg-white rounded-full"
              animate={{ y: [0, 16, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>
        </motion.div>
      </section>

      {/* Feature Highlights */}
      <FeatureHighlights />

      {/* Quick Links Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl sm:text-5xl mb-4 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Explore Our Platform
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Discover all the tools and features to amplify your impact
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { 
                page: "projects" as PageType, 
                title: "Browse Projects", 
                description: "Join impactful sustainability initiatives",
                gradient: "from-green-500 to-emerald-500" 
              },
              { 
                page: "events" as PageType, 
                title: "Upcoming Events", 
                description: "Connect at sustainability conferences",
                gradient: "from-blue-500 to-cyan-500" 
              },
              { 
                page: "exchange" as PageType, 
                title: "Skill Exchange", 
                description: "Trade skills and earn eco-points",
                gradient: "from-orange-500 to-pink-500" 
              },
              { 
                page: "mentor" as PageType, 
                title: "AI Mentor", 
                description: "Get personalized sustainability guidance",
                gradient: "from-indigo-500 to-purple-500" 
              },
              { 
                page: "community" as PageType, 
                title: "Communities", 
                description: "Join eco-warrior clusters",
                gradient: "from-purple-500 to-pink-500" 
              },
              { 
                page: "leaderboard" as PageType, 
                title: "Leaderboard", 
                description: "See top sustainability champions",
                gradient: "from-yellow-500 to-orange-500" 
              },
            ].map((item, index) => (
              <motion.div
                key={item.page}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10, scale: 1.02 }}
                onClick={() => onNavigate(item.page)}
                className="cursor-pointer"
              >
                <div className={`bg-gradient-to-br ${item.gradient} rounded-3xl p-8 text-white shadow-xl hover:shadow-2xl transition-all h-full`}>
                  <h3 className="text-2xl mb-3">{item.title}</h3>
                  <p className="text-white/90 mb-4">{item.description}</p>
                  <div className="flex items-center gap-2 text-white/80">
                    <span>Explore</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
