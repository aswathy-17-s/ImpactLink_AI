import { motion } from "motion/react";
import { useState } from "react";
import { Search, Calendar, MapPin, Clock, Users, Plus, Sparkles } from "lucide-react";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";

const events = [
  {
    id: 1,
    title: "Climate Action Summit 2025",
    date: "Nov 20, 2025",
    time: "10:00 AM - 4:00 PM",
    location: "Green Convention Center",
    attendees: 250,
    category: "Conference",
    trending: true,
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    id: 2,
    title: "Community Tree Planting Day",
    date: "Nov 18, 2025",
    time: "8:00 AM - 12:00 PM",
    location: "Central Park",
    attendees: 120,
    category: "Workshop",
    trending: true,
    gradient: "from-green-500 to-emerald-500",
  },
  {
    id: 3,
    title: "Renewable Energy Expo",
    date: "Nov 25, 2025",
    time: "9:00 AM - 6:00 PM",
    location: "Tech Innovation Hub",
    attendees: 180,
    category: "Expo",
    trending: false,
    gradient: "from-yellow-500 to-orange-500",
  },
  {
    id: 4,
    title: "Zero Waste Workshop",
    date: "Nov 22, 2025",
    time: "2:00 PM - 5:00 PM",
    location: "Community Center",
    attendees: 75,
    category: "Workshop",
    trending: false,
    gradient: "from-purple-500 to-pink-500",
  },
];

const categories = ["All", "Conference", "Workshop", "Expo"];

export function EventsPageFull() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredEvents = events.filter(
    (event) => selectedCategory === "All" || event.category === selectedCategory
  );

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl mb-2">Events</h1>
        <p className="text-gray-600">Join sustainability events and connect with change-makers</p>
      </div>

      {/* Search and create */}
      <div className="flex flex-col sm:flex-row gap-4 mb-8">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search events..."
            className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <Button className="bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 rounded-xl">
          <Plus className="w-5 h-5 mr-2" />
          Create Event
        </Button>
      </div>

      {/* Categories */}
      <div className="flex flex-wrap gap-2 mb-8">
        {categories.map((category) => (
          <Button
            key={category}
            onClick={() => setSelectedCategory(category)}
            variant={selectedCategory === category ? "default" : "outline"}
            className={`rounded-full ${
              selectedCategory === category
                ? "bg-gradient-to-r from-blue-500 to-cyan-500 text-white"
                : ""
            }`}
          >
            {category}
          </Button>
        ))}
      </div>

      {/* Events grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredEvents.map((event, index) => (
          <motion.div
            key={event.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            whileHover={{ y: -5 }}
            className="cursor-pointer"
          >
            <div className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all h-full">
              <div className={`relative h-32 bg-gradient-to-br ${event.gradient}`}>
                {event.trending && (
                  <Badge className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm text-orange-600 flex items-center gap-1">
                    <Sparkles className="w-3 h-3" />
                    Trending
                  </Badge>
                )}
                <Badge className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm text-gray-700">
                  {event.category}
                </Badge>
              </div>

              <div className="p-6">
                <h3 className="text-xl mb-4">{event.title}</h3>

                <div className="space-y-3 mb-6">
                  <div className="flex items-center gap-3 text-gray-600 text-sm">
                    <Calendar className="w-4 h-4 text-blue-500" />
                    <span>{event.date}</span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-600 text-sm">
                    <Clock className="w-4 h-4 text-green-500" />
                    <span>{event.time}</span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-600 text-sm">
                    <MapPin className="w-4 h-4 text-red-500" />
                    <span>{event.location}</span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-600 text-sm">
                    <Users className="w-4 h-4 text-purple-500" />
                    <span>{event.attendees} attendees</span>
                  </div>
                </div>

                <Button className="w-full rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600">
                  Register Now
                </Button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}