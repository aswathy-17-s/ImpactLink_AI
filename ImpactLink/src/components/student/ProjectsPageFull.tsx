import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import { 
  Search, 
  Plus, 
  Target, 
  Users, 
  TrendingUp, 
  CheckCircle2, 
  Clock, 
  Globe, 
  Leaf,
  ChevronRight,
  Sparkles,
  X
} from "lucide-react";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { projects } from "../../data/sampleData";
import { toast } from "sonner@2.0.3";

const categories = ["All", "Environment", "Ocean", "Energy", "Waste Management"];

export function ProjectsPageFull() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [joinedProjects, setJoinedProjects] = useState<number[]>([]);
  const [showCreateModal, setShowCreateModal] = useState(false);

  const filteredProjects = projects.filter(
    (project) => {
      const matchesCategory = selectedCategory === "All" || project.category === selectedCategory;
      const matchesSearch = project.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           project.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    }
  );

  const handleJoin = (projectId: number, title: string) => {
    if (joinedProjects.includes(projectId)) {
      setJoinedProjects(joinedProjects.filter(id => id !== projectId));
      toast.info(`Left project: ${title}`);
    } else {
      setJoinedProjects([...joinedProjects, projectId]);
      toast.success(`Welcome to the team!`, {
        description: `You've successfully joined ${title}. Check your messages for group instructions.`
      });
    }
  };

  const handleCreateProject = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Project proposal submitted!", {
      description: "Admin team will review and publish it within 24 hours."
    });
    setShowCreateModal(false);
  };

  return (
    <div className="p-8 dark:bg-gray-900 min-h-screen">
      {/* Header */}
      <div className="mb-10 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <h1 className="text-4xl font-bold mb-2 dark:text-white bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
            Eco-Collaborations
          </h1>
          <p className="text-gray-600 dark:text-gray-400 max-w-xl">
            Find projects that match your skills. Earn eco-points and make a real-world impact together.
          </p>
        </div>
        <Button 
          onClick={() => setShowCreateModal(true)}
          className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 rounded-2xl px-8 py-6 text-lg font-bold shadow-lg shadow-green-100 dark:shadow-none transition-transform active:scale-95"
        >
          <Plus className="w-6 h-6 mr-2" />
          Propose Project
        </Button>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        {[
          { icon: Target, label: "Active Projects", value: "24", color: "text-blue-600", bg: "bg-blue-50" },
          { icon: Users, label: "Total Contributors", value: "1,240", color: "text-purple-600", bg: "bg-purple-50" },
          { icon: Sparkles, label: "Eco-Points Distributed", value: "45.2K", color: "text-amber-600", bg: "bg-amber-50" },
        ].map((stat, i) => (
          <div key={i} className={`${stat.bg} dark:bg-gray-800 p-6 rounded-3xl border border-white dark:border-gray-700 shadow-sm flex items-center gap-4`}>
            <div className={`w-12 h-12 rounded-2xl bg-white dark:bg-gray-900 flex items-center justify-center shadow-sm ${stat.color}`}>
              <stat.icon className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{stat.label}</p>
              <p className="text-2xl font-bold dark:text-white">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Search and Categories */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-700 mb-10">
        <div className="flex flex-col lg:flex-row gap-6">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by tech, topic, or leader name..."
              className="w-full pl-12 pr-4 py-4 rounded-2xl border border-gray-100 dark:border-gray-700 dark:bg-gray-900/50 dark:text-white focus:outline-none focus:ring-2 focus:ring-green-500 transition-all shadow-inner"
            />
          </div>
          
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-xl text-sm font-bold transition-all ${
                  selectedCategory === category
                    ? "bg-green-500 text-white shadow-md scale-105"
                    : "bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-green-50 dark:hover:bg-green-900/20"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Projects grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProjects.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="group"
          >
            <div className="bg-white dark:bg-gray-800 rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all border border-gray-100 dark:border-gray-700 flex flex-col h-full relative">
              {/* Card Header with Gradient */}
              <div className={`h-40 relative bg-gradient-to-br ${project.gradient} overflow-hidden`}>
                <div className="absolute inset-0 bg-black/10"></div>
                <div className="absolute top-4 left-4">
                   <Badge className="bg-white/90 text-gray-800 border-none font-bold backdrop-blur-sm">
                      {project.category}
                   </Badge>
                </div>
                <div className="absolute bottom-[-1px] left-0 right-0 h-12 bg-white dark:bg-gray-800 rounded-t-[40px]"></div>
                
                {/* Points Badge */}
                <div className="absolute bottom-4 right-6 translate-y-1/2">
                   <div className="bg-white dark:bg-gray-700 p-3 rounded-2xl shadow-xl flex flex-col items-center border border-gray-50 dark:border-gray-600">
                      <TrendingUp className="w-4 h-4 text-green-500 mb-1" />
                      <span className="text-xs font-bold text-gray-400">PTS</span>
                      <span className="text-lg font-black text-green-600">+{project.ecoPoints}</span>
                   </div>
                </div>
              </div>

              {/* Content */}
              <div className="px-8 pb-8 flex-1 flex flex-col">
                <div className="mb-6">
                  <h3 className="text-2xl font-bold mb-2 dark:text-white group-hover:text-green-600 transition-colors line-clamp-1">
                    {project.title}
                  </h3>
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-6 h-6 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center text-[10px] font-bold">
                       {project.leader.charAt(0)}
                    </div>
                    <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
                      Led by <span className="text-gray-900 dark:text-gray-200">{project.leader}</span>
                    </span>
                  </div>
                  <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed line-clamp-3">
                    {project.description}
                  </p>
                </div>

                {/* Tags and Stats */}
                <div className="flex flex-wrap gap-2 mb-6">
                  <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 text-xs font-bold">
                    <Users className="w-3.5 h-3.5" />
                    {project.participants} Members
                  </div>
                  <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400 text-xs font-bold">
                    <Clock className="w-3.5 h-3.5" />
                    3 Months
                  </div>
                </div>

                {/* Progress */}
                <div className="mb-8">
                  <div className="flex items-center justify-between text-xs font-bold mb-2 uppercase tracking-wider text-gray-400">
                    <span>Campaign Progress</span>
                    <span className="text-gray-900 dark:text-white">{project.progress}%</span>
                  </div>
                  <div className="h-2.5 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden shadow-inner">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${project.progress}%` }}
                      transition={{ duration: 1, delay: 0.5 }}
                      className={`h-full bg-gradient-to-r ${project.gradient} rounded-full`}
                    />
                  </div>
                </div>

                {/* Action */}
                <Button 
                  onClick={() => handleJoin(project.id, project.title)}
                  className={`w-full py-6 rounded-2xl font-bold text-lg shadow-lg transition-all active:scale-95 ${
                    joinedProjects.includes(project.id)
                      ? "bg-gray-100 text-green-600 hover:bg-gray-200 dark:bg-gray-700 dark:text-green-400"
                      : "bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white shadow-green-100 dark:shadow-none"
                  }`}
                >
                  {joinedProjects.includes(project.id) ? (
                    <div className="flex items-center justify-center gap-2">
                      <CheckCircle2 className="w-5 h-5" /> Already In
                    </div>
                  ) : (
                    "Join This Initiative"
                  )}
                </Button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Proposal Modal */}
      <AnimatePresence>
        {showCreateModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowCreateModal(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative w-full max-w-2xl bg-white dark:bg-gray-800 rounded-3xl shadow-2xl overflow-hidden"
            >
              <div className="p-8 border-b border-gray-100 dark:border-gray-700 flex justify-between items-center bg-gray-50/50 dark:bg-gray-800/50">
                <div>
                   <h2 className="text-3xl font-bold dark:text-white">Propose an Eco-Project</h2>
                   <p className="text-gray-500 text-sm">Every great movement starts with a single idea.</p>
                </div>
                <button onClick={() => setShowCreateModal(false)} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors">
                  <X className="w-8 h-8 text-gray-300" />
                </button>
              </div>
              
              <form onSubmit={handleCreateProject} className="p-8 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                   <div className="space-y-2">
                      <label className="text-sm font-bold text-gray-600 dark:text-gray-400 ml-1">Project Title</label>
                      <input required type="text" className="w-full px-5 py-4 rounded-2xl border border-gray-100 dark:border-gray-700 dark:bg-gray-900 dark:text-white" placeholder="e.g. Zero Waste Cafeteria" />
                   </div>
                   <div className="space-y-2">
                      <label className="text-sm font-bold text-gray-600 dark:text-gray-400 ml-1">Category</label>
                      <select className="w-full px-5 py-4 rounded-2xl border border-gray-100 dark:border-gray-700 dark:bg-gray-900 dark:text-white">
                        {categories.filter(c => c !== "All").map(c => <option key={c} value={c}>{c}</option>)}
                      </select>
                   </div>
                </div>

                <div className="space-y-2">
                   <label className="text-sm font-bold text-gray-600 dark:text-gray-400 ml-1">Impact Description</label>
                   <textarea rows={4} className="w-full px-5 py-4 rounded-2xl border border-gray-100 dark:border-gray-700 dark:bg-gray-900 dark:text-white" placeholder="What positive change will this project bring to our campus or world?"></textarea>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                   <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/20 flex items-center gap-3 border border-emerald-100 dark:border-emerald-900/30">
                      <Leaf className="w-6 h-6 text-emerald-600" />
                      <div>
                         <p className="text-xs font-bold text-emerald-800 dark:text-emerald-400">Impact Score</p>
                         <p className="text-sm text-emerald-600">Earn 500+ Eco-Points</p>
                      </div>
                   </div>
                   <div className="p-4 rounded-2xl bg-blue-50 dark:bg-blue-950/20 flex items-center gap-3 border border-blue-100 dark:border-blue-900/30">
                      <Globe className="w-6 h-6 text-blue-600" />
                      <div>
                         <p className="text-xs font-bold text-blue-800 dark:text-blue-400">Visibility</p>
                         <p className="text-sm text-blue-600">Global Community</p>
                      </div>
                   </div>
                </div>

                <Button type="submit" className="w-full bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white rounded-2xl py-8 font-bold text-xl shadow-xl shadow-green-100 dark:shadow-none">
                  Submit Proposal
                </Button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
