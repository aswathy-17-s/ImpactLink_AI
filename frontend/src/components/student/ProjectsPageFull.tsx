import { motion } from "motion/react";
import { useState } from "react";
import { Search, Filter, Plus, Users, Target } from "lucide-react";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";

const projects = [
  {
    id: 1,
    title: "Urban Garden Initiative",
    leader: "Sarah Chen",
    description: "Transform city spaces into green oases. Help us plant 1000+ trees across urban areas.",
    ecoPoints: 2500,
    participants: 45,
    category: "Environment",
    progress: 75,
    gradient: "from-green-500 to-emerald-500",
  },
  {
    id: 2,
    title: "Clean Ocean Project",
    leader: "Michael Torres",
    description: "Join our mission to remove plastic waste from coastal areas and protect marine life.",
    ecoPoints: 3200,
    participants: 89,
    category: "Conservation",
    progress: 60,
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    id: 3,
    title: "Solar Panel Workshop",
    leader: "Emma Johnson",
    description: "Learn to install and maintain renewable energy systems in local communities.",
    ecoPoints: 1800,
    participants: 32,
    category: "Energy",
    progress: 40,
    gradient: "from-yellow-500 to-orange-500",
  },
  {
    id: 4,
    title: "Zero Waste Campus",
    leader: "David Kim",
    description: "Implement comprehensive recycling and composting programs across educational institutions.",
    ecoPoints: 2100,
    participants: 56,
    category: "Waste Management",
    progress: 85,
    gradient: "from-purple-500 to-pink-500",
  },
];

const categories = ["All", "Environment", "Conservation", "Energy", "Waste Management"];

export function ProjectsPageFull() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl mb-2">Projects</h1>
        <p className="text-gray-600">Join impactful sustainability initiatives</p>
      </div>

      {/* Search and filters */}
      <div className="flex flex-col sm:flex-row gap-4 mb-8">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search projects..."
            className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>
        <Button className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 rounded-xl">
          <Plus className="w-5 h-5 mr-2" />
          Create Project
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
                ? "bg-gradient-to-r from-green-500 to-emerald-500 text-white"
                : ""
            }`}
          >
            {category}
          </Button>
        ))}
      </div>

      {/* Projects grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            whileHover={{ y: -5 }}
            className="cursor-pointer"
          >
            <div className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all h-full">
              <div className={`h-40 bg-gradient-to-br ${project.gradient} flex items-center justify-center`}>
                <Target className="w-16 h-16 text-white/40" />
                <Badge className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm text-gray-700">
                  {project.category}
                </Badge>
              </div>
              <div className="p-6">
                <h3 className="text-lg mb-2">{project.title}</h3>
                <p className="text-sm text-gray-500 mb-3">Led by {project.leader}</p>
                <p className="text-gray-600 text-sm mb-4">{project.description}</p>
                
                <div className="mb-4">
                  <div className="flex justify-between text-xs text-gray-500 mb-1">
                    <span>Progress</span>
                    <span>{project.progress}%</span>
                  </div>
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className={`h-full bg-gradient-to-r ${project.gradient}`}
                      style={{ width: `${project.progress}%` }}
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-1 text-green-600">
                    <Target className="w-4 h-4" />
                    <span>{project.ecoPoints} pts</span>
                  </div>
                  <div className="flex items-center gap-1 text-gray-600">
                    <Users className="w-4 h-4" />
                    <span>{project.participants}</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
