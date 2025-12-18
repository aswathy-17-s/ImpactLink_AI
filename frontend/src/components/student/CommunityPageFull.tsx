import { motion } from "motion/react";
import { useState } from "react";
import { Search, Plus, ThumbsUp, MessageCircle } from "lucide-react";
import { Button } from "../ui/button";

const discussions = [
  {
    id: 1,
    user: "Sarah Chen",
    userAvatar: "SC",
    time: "2 hours ago",
    title: "Best practices for community composting?",
    content: "I'm starting a composting initiative in my neighborhood and would love to hear your experiences and tips!",
    upvotes: 24,
    comments: 12,
    tags: ["Composting", "Community"],
  },
  {
    id: 2,
    user: "Michael Torres",
    userAvatar: "MT",
    time: "5 hours ago",
    title: "Looking for volunteers for beach cleanup",
    content: "Organizing a coastal cleanup event next weekend. Who wants to join?",
    upvotes: 45,
    comments: 18,
    tags: ["Events", "Ocean"],
  },
  {
    id: 3,
    user: "Emma Johnson",
    userAvatar: "EJ",
    time: "1 day ago",
    title: "Solar panel installation guide",
    content: "I just completed installing solar panels on my campus. Happy to answer questions!",
    upvotes: 67,
    comments: 31,
    tags: ["Energy", "Solar"],
  },
];

export function CommunityPageFull() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl mb-2">Community</h1>
        <p className="text-gray-600">Connect and discuss with fellow eco-warriors</p>
      </div>

      {/* Search and create */}
      <div className="flex flex-col sm:flex-row gap-4 mb-8">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search discussions..."
            className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        </div>
        <Button className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 rounded-xl">
          <Plus className="w-5 h-5 mr-2" />
          New Discussion
        </Button>
      </div>

      {/* Discussions */}
      <div className="space-y-4">
        {discussions.map((discussion, index) => (
          <motion.div
            key={discussion.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition-all cursor-pointer"
          >
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white flex-shrink-0">
                {discussion.userAvatar}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-2">
                  <p className="font-medium">{discussion.user}</p>
                  <span className="text-sm text-gray-500">• {discussion.time}</span>
                </div>
                <h3 className="text-lg mb-2">{discussion.title}</h3>
                <p className="text-gray-600 mb-3">{discussion.content}</p>
                <div className="flex flex-wrap gap-2 mb-3">
                  {discussion.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex items-center gap-6 text-gray-600">
                  <button className="flex items-center gap-2 hover:text-purple-600 transition-colors">
                    <ThumbsUp className="w-5 h-5" />
                    <span>{discussion.upvotes}</span>
                  </button>
                  <button className="flex items-center gap-2 hover:text-purple-600 transition-colors">
                    <MessageCircle className="w-5 h-5" />
                    <span>{discussion.comments}</span>
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
