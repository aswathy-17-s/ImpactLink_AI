import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef, useState } from "react";
import { Calendar, MapPin, Clock, Users, Sparkles } from "lucide-react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";

const events = [
  {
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

export function EventsPreview() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredEvents = events.filter(
    (event) => selectedCategory === "All" || event.category === selectedCategory
  );

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl sm:text-5xl mb-4 bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
            Upcoming Events
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
            Join sustainability events and connect with change-makers
          </p>

          {/* Category filters */}
          <div className="flex flex-wrap justify-center gap-3">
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
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredEvents.map((event, index) => (
            <EventCard
              key={event.title}
              event={event}
              index={index}
              isInView={isInView}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function EventCard({
  event,
  index,
  isInView,
}: {
  event: typeof events[0];
  index: number;
  isInView: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ scale: 1.02, y: -5 }}
      className="group cursor-pointer"
    >
      <div className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 h-full">
        {/* Gradient header */}
        <div className={`relative h-32 bg-gradient-to-br ${event.gradient} overflow-hidden`}>
          <motion.div
            className="absolute inset-0"
            animate={{
              background: [
                "radial-gradient(circle at 20% 50%, rgba(255,255,255,0.3) 0%, transparent 50%)",
                "radial-gradient(circle at 80% 50%, rgba(255,255,255,0.3) 0%, transparent 50%)",
                "radial-gradient(circle at 20% 50%, rgba(255,255,255,0.3) 0%, transparent 50%)",
              ],
            }}
            transition={{ duration: 5, repeat: Infinity }}
          />
          {event.trending && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.3, delay: 0.5 }}
              className="absolute top-4 right-4"
            >
              <Badge className="bg-white/90 text-orange-600 backdrop-blur-sm flex items-center gap-1">
                <Sparkles className="w-3 h-3" />
                Trending
              </Badge>
            </motion.div>
          )}
          <div className="absolute bottom-4 left-6">
            <Badge className="bg-white/90 backdrop-blur-sm text-gray-700">
              {event.category}
            </Badge>
          </div>
        </div>

        <div className="p-6">
          <h3 className="text-2xl mb-4">{event.title}</h3>

          <div className="space-y-3 mb-6">
            <div className="flex items-center gap-3 text-gray-600">
              <Calendar className="w-5 h-5 text-blue-500" />
              <span>{event.date}</span>
            </div>
            <div className="flex items-center gap-3 text-gray-600">
              <Clock className="w-5 h-5 text-green-500" />
              <span>{event.time}</span>
            </div>
            <div className="flex items-center gap-3 text-gray-600">
              <MapPin className="w-5 h-5 text-red-500" />
              <span>{event.location}</span>
            </div>
            <div className="flex items-center gap-3 text-gray-600">
              <Users className="w-5 h-5 text-purple-500" />
              <span>{event.attendees} attendees</span>
            </div>
          </div>

          <Button className="w-full rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600">
            Register Now
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
