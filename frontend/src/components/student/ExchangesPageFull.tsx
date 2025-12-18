import { motion } from "motion/react";
import { useState } from "react";
import { Search, Plus, ArrowLeftRight, MapPin, Star, Target } from "lucide-react";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";

const exchanges = [
  {
    id: 1,
    user: "Alex Martinez",
    userAvatar: "AM",
    offering: "Web Development",
    seeking: "Graphic Design",
    description: "I can build responsive websites and need help with logo design",
    location: "New York, NY",
    ecoPoints: 500,
    condition: "Active",
    rating: 5,
  },
  {
    id: 2,
    user: "Priya Patel",
    userAvatar: "PP",
    offering: "Photography",
    seeking: "Content Writing",
    description: "Professional photography services for blog content writing",
    location: "San Francisco, CA",
    ecoPoints: 350,
    condition: "Active",
    rating: 5,
  },
  {
    id: 3,
    user: "Jordan Lee",
    userAvatar: "JL",
    offering: "Marketing",
    seeking: "Video Editing",
    description: "Digital marketing expertise in exchange for video editing skills",
    location: "Austin, TX",
    ecoPoints: 450,
    condition: "Active",
    rating: 4,
  },
  {
    id: 4,
    user: "Sofia Rodriguez",
    userAvatar: "SR",
    offering: "Data Analysis",
    seeking: "UI/UX Design",
    description: "Data analysis and visualization for UI/UX design work",
    location: "Seattle, WA",
    ecoPoints: 600,
    condition: "Active",
    rating: 5,
  },
];

export function ExchangesPageFull() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl mb-2">Skill Exchange</h1>
        <p className="text-gray-600">Trade skills and resources with the community</p>
      </div>

      {/* Search and create */}
      <div className="flex flex-col sm:flex-row gap-4 mb-8">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search exchanges..."
            className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
        </div>
        <Button className="bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 rounded-xl">
          <Plus className="w-5 h-5 mr-2" />
          Create Exchange
        </Button>
      </div>

      {/* Exchanges grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {exchanges.map((exchange, index) => (
          <motion.div
            key={exchange.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            whileHover={{ y: -5 }}
            className="cursor-pointer"
          >
            <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all">
              {/* User info */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-orange-500 to-pink-500 flex items-center justify-center text-white">
                    {exchange.userAvatar}
                  </div>
                  <div>
                    <p className="font-medium">{exchange.user}</p>
                    <div className="flex items-center gap-1 text-sm text-gray-500">
                      <MapPin className="w-3 h-3" />
                      <span>{exchange.location}</span>
                    </div>
                  </div>
                </div>
                <Badge className="bg-green-100 text-green-700">
                  {exchange.condition}
                </Badge>
              </div>

              {/* Exchange details */}
              <div className="space-y-3 mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                    <span className="text-sm">📤</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-xs text-gray-500">Offering</p>
                    <p className="font-medium">{exchange.offering}</p>
                  </div>
                </div>

                <div className="flex items-center justify-center">
                  <ArrowLeftRight className="w-5 h-5 text-gray-400" />
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0">
                    <span className="text-sm">📥</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-xs text-gray-500">Seeking</p>
                    <p className="font-medium">{exchange.seeking}</p>
                  </div>
                </div>
              </div>

              <p className="text-gray-600 text-sm mb-4">{exchange.description}</p>

              {/* Footer */}
              <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                    <span className="text-sm">{exchange.rating}.0</span>
                  </div>
                  <div className="flex items-center gap-1 text-green-600">
                    <Target className="w-4 h-4" />
                    <span className="text-sm">+{exchange.ecoPoints} pts</span>
                  </div>
                </div>
                <Button size="sm" className="bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 rounded-full">
                  Request
                </Button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}