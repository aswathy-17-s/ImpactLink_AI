import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import { ArrowLeftRight, CheckCircle, Star, TrendingUp } from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";

const exchanges = [
  {
    offerer: "Alex Martinez",
    offering: "Web Development Skills",
    seeking: "Graphic Design Help",
    ecoPoints: 500,
    status: "completed",
    rating: 5,
  },
  {
    offerer: "Priya Patel",
    offering: "Photography Services",
    seeking: "Content Writing",
    ecoPoints: 350,
    status: "completed",
    rating: 5,
  },
  {
    offerer: "Jordan Lee",
    offering: "Marketing Consultation",
    seeking: "Video Editing",
    ecoPoints: 450,
    status: "active",
    rating: 0,
  },
  {
    offerer: "Sofia Rodriguez",
    offering: "Data Analysis",
    seeking: "UI/UX Design",
    ecoPoints: 600,
    status: "active",
    rating: 0,
  },
];

export function ExchangePreview() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-orange-50 to-pink-50" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl sm:text-5xl mb-4 bg-gradient-to-r from-orange-600 to-pink-600 bg-clip-text text-transparent">
            Skill Exchange Network
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Trade skills and resources with the community, earn eco-points for every exchange
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {exchanges.map((exchange, index) => (
            <ExchangeCard
              key={`${exchange.offerer}-${index}`}
              exchange={exchange}
              index={index}
              isInView={isInView}
            />
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="bg-white rounded-3xl p-8 md:p-12 shadow-xl relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-orange-400 to-pink-400 opacity-10 rounded-full blur-3xl" />
          <div className="relative z-10 text-center">
            <h3 className="text-3xl mb-4">Start Your First Exchange</h3>
            <p className="text-gray-600 text-lg mb-6 max-w-2xl mx-auto">
              Share your skills, help others grow, and earn eco-points while building meaningful connections.
            </p>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                size="lg"
                className="bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 text-white rounded-full px-8 text-lg"
              >
                Request Exchange
                <ArrowLeftRight className="ml-2 w-5 h-5" />
              </Button>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function ExchangeCard({
  exchange,
  index,
  isInView,
}: {
  exchange: typeof exchanges[0];
  index: number;
  isInView: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={isInView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ scale: 1.02, y: -5 }}
      className="group cursor-pointer"
    >
      <div className="bg-white rounded-3xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-orange-400 to-pink-400 opacity-5 rounded-full blur-2xl" />

        <div className="relative z-10">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-orange-400 to-pink-400 flex items-center justify-center text-white">
                {exchange.offerer.split(" ").map(n => n[0]).join("")}
              </div>
              <div>
                <h4 className="font-medium">{exchange.offerer}</h4>
                {exchange.status === "completed" && (
                  <div className="flex items-center gap-1 text-green-600 text-sm">
                    <CheckCircle className="w-4 h-4" />
                    <span>Completed</span>
                  </div>
                )}
                {exchange.status === "active" && (
                  <Badge className="bg-blue-100 text-blue-700">Active</Badge>
                )}
              </div>
            </div>
            {exchange.status === "completed" && exchange.rating > 0 && (
              <div className="flex items-center gap-1 bg-yellow-50 px-2 py-1 rounded-full">
                <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                <span className="text-sm">{exchange.rating}.0</span>
              </div>
            )}
          </div>

          <div className="space-y-3 mb-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center">
                <TrendingUp className="w-4 h-4 text-green-600" />
              </div>
              <div>
                <div className="text-xs text-gray-500">Offering</div>
                <div className="font-medium">{exchange.offering}</div>
              </div>
            </div>

            <div className="flex items-center justify-center">
              <motion.div
                animate={{ rotate: 180 }}
                transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
              >
                <ArrowLeftRight className="w-5 h-5 text-gray-400" />
              </motion.div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center">
                <Star className="w-4 h-4 text-purple-600" />
              </div>
              <div>
                <div className="text-xs text-gray-500">Seeking</div>
                <div className="font-medium">{exchange.seeking}</div>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-gradient-to-br from-green-400 to-emerald-400 flex items-center justify-center">
                <span className="text-white text-xs">🌿</span>
              </div>
              <span className="text-green-600">+{exchange.ecoPoints} eco-points</span>
            </div>
            {exchange.status === "active" && (
              <Button size="sm" variant="outline" className="rounded-full">
                Connect
              </Button>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
