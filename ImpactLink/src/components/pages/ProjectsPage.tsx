import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef, useState } from "react";
import { Users, Target, Search, Filter, Plus } from "lucide-react";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";

const projects = [
  {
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
    title: "Zero Waste Campus",
    leader: "David Kim",
    description: "Implement comprehensive recycling and composting programs across educational institutions.",
    ecoPoints: 2100,
    participants: 56,
    category: "Waste Management",
    progress: 85,
    gradient: "from-purple-500 to-pink-500",
  },
  {
    title: "Community Composting Hub",
    leader: "Maria Garcia",
    description: "Build neighborhood composting centers to reduce food waste and create nutrient-rich soil.",
    ecoPoints: 1950,
    participants: 38,
    category: "Waste Management",
    progress: 55,
    gradient: "from-green-600 to-teal-500",
  },
  {
    title: "Green Transportation Network",
    leader: "James Wilson",
    description: "Promote cycling and electric vehicle adoption through infrastructure development.",
    ecoPoints: 2800,
    participants: 67,
    category: "Transport",
    progress: 70,
    gradient: "from-indigo-500 to-blue-500",
  },
];

const categories = ["All", "Environment", "Conservation", "Energy", "Waste Management", "Transport"];

export function ProjectsPage() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProjects = projects.filter((project) => {
    const matchesCategory = selectedCategory === "All" || project.category === selectedCategory;
    const matchesSearch = project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         project.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen" ref={ref}>
      {/* Header */}
      <section className="bg-gradient-to-br from-green-500 via-emerald-500 to-teal-500 py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center text-white"
          >
            <h1 className="text-5xl sm:text-6xl mb-6">Sustainability Projects</h1>
            <p className="text-xl sm:text-2xl text-white/90 max-w-3xl mx-auto mb-8">
              Join impactful initiatives and earn eco-points while making a difference
            </p>

            {/* Search bar */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="max-w-2xl mx-auto"
            >
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search projects..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 rounded-full bg-white/90 backdrop-blur-sm text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white"
                />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Filters and content */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Category filters */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="flex flex-wrap justify-center gap-3 mb-12"
          >
            <Filter className="w-5 h-5 text-gray-600 mt-2" />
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
          </motion.div>

          {/* Create project button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex justify-end mb-8"
          >
            <Button className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 rounded-full">
              <Plus className="w-5 h-5 mr-2" />
              Create Project
            </Button>
          </motion.div>

          {/* Projects grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project, index) => (
              <ProjectCard
                key={project.title}
                project={project}
                index={index}
                isInView={isInView}
              />
            ))}
          </div>

          {/* Empty state */}
          {filteredProjects.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <p className="text-xl text-gray-600">No projects found matching your criteria</p>
            </motion.div>
          )}
        </div>
      </section>
    </div>
  );
}

function ProjectCard({
  project,
  index,
  isInView,
}: {
  project: typeof projects[0];
  index: number;
  isInView: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ y: -10, scale: 1.02 }}
      className="group cursor-pointer"
    >
      <div className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 h-full">
        {/* Gradient header */}
        <div className={`relative h-48 bg-gradient-to-br ${project.gradient} overflow-hidden`}>
          <motion.div
            className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-300"
          />
          <div className="absolute top-4 left-4">
            <Badge className="bg-white/90 backdrop-blur-sm text-gray-700">
              {project.category}
            </Badge>
          </div>
          <div className="absolute inset-0 flex items-center justify-center">
            <Target className="w-16 h-16 text-white/40" />
          </div>
        </div>

        <div className="p-6">
          <h3 className="text-xl mb-2">{project.title}</h3>
          <p className="text-sm text-gray-500 mb-3">Led by {project.leader}</p>
          <p className="text-gray-600 text-sm mb-4 line-clamp-2">
            {project.description}
          </p>

          {/* Progress bar */}
          <div className="mb-4">
            <div className="flex justify-between text-xs text-gray-500 mb-1">
              <span>Progress</span>
              <span>{project.progress}%</span>
            </div>
            <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
              <motion.div
                className={`h-full bg-gradient-to-r ${project.gradient}`}
                initial={{ width: 0 }}
                animate={isInView ? { width: `${project.progress}%` } : {}}
                transition={{ duration: 1, delay: index * 0.1 + 0.3 }}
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
  );
}
