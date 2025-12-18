import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import { Users, Target, ArrowRight } from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";

const projects = [
  {
    title: "Urban Garden Initiative",
    leader: "Sarah Chen",
    description: "Transform city spaces into green oases. Help us plant 1000+ trees across urban areas.",
    ecoPoints: 2500,
    participants: 45,
    category: "Environment",
    progress: 75,
    image: "nature garden",
  },
  {
    title: "Clean Ocean Project",
    leader: "Michael Torres",
    description: "Join our mission to remove plastic waste from coastal areas and protect marine life.",
    ecoPoints: 3200,
    participants: 89,
    category: "Conservation",
    progress: 60,
    image: "ocean clean",
  },
  {
    title: "Solar Panel Workshop",
    leader: "Emma Johnson",
    description: "Learn to install and maintain renewable energy systems in local communities.",
    ecoPoints: 1800,
    participants: 32,
    category: "Energy",
    progress: 40,
    image: "solar energy",
  },
  {
    title: "Zero Waste Campus",
    leader: "David Kim",
    description: "Implement comprehensive recycling and composting programs across educational institutions.",
    ecoPoints: 2100,
    participants: 56,
    category: "Waste Management",
    progress: 85,
    image: "recycling waste",
  },
];

export function ProjectsPreview() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white/50 backdrop-blur-sm" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl sm:text-5xl mb-4 bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
            Featured Projects
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Join impactful sustainability initiatives and earn eco-points
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.title}
              project={project}
              index={index}
              isInView={isInView}
            />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center"
        >
          <Button
            size="lg"
            className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white rounded-full px-8"
          >
            View All Projects
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </motion.div>
      </div>
    </section>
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
        {/* Image placeholder with gradient */}
        <div className="relative h-48 bg-gradient-to-br from-green-400 via-emerald-400 to-teal-400 overflow-hidden">
          <motion.div
            className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-300"
          />
          <div className="absolute top-4 left-4">
            <Badge className="bg-white/90 text-green-700 backdrop-blur-sm">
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
                className="h-full bg-gradient-to-r from-green-500 to-emerald-500"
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