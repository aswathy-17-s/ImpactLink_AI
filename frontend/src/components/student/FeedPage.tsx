import { motion } from "motion/react";
import { Heart, MessageCircle, Share2, Bookmark, Target, ArrowLeftRight, Calendar } from "lucide-react";
import { useState } from "react";

const feedPosts = [
  {
    id: 1,
    type: "exchange",
    user: "Sarah Chen",
    userAvatar: "SC",
    time: "2 hours ago",
    title: "Exchanging Graphic Design Services for Web Development",
    description: "I'm a graphic designer looking to collaborate with a web developer for a sustainability project. Let's trade skills!",
    ecoPoints: 500,
    likes: 24,
    comments: 8,
    image: "design exchange",
  },
  {
    id: 2,
    type: "project",
    user: "Michael Torres",
    userAvatar: "MT",
    time: "5 hours ago",
    title: "Urban Garden Initiative - New Volunteers Needed",
    description: "Join us in transforming city spaces into green oases. We're planting 1000+ trees across urban areas this month!",
    ecoPoints: 2500,
    likes: 89,
    comments: 23,
    image: "urban garden",
  },
  {
    id: 3,
    type: "event",
    user: "Emma Johnson",
    userAvatar: "EJ",
    time: "1 day ago",
    title: "Climate Action Summit 2025",
    description: "Join us for a day of impactful discussions on climate change. Featuring speakers from leading environmental organizations.",
    date: "Nov 20, 2025",
    location: "Green Convention Center",
    ecoPoints: 300,
    likes: 156,
    comments: 45,
    image: "climate summit",
  },
  {
    id: 4,
    type: "exchange",
    user: "David Kim",
    userAvatar: "DK",
    time: "1 day ago",
    title: "Trading Photography Skills for Content Writing",
    description: "Professional photographer offering services in exchange for quality content writing. Perfect for sustainability blogs!",
    ecoPoints: 450,
    likes: 34,
    comments: 12,
    image: "photography",
  },
];

export function FeedPage() {
  return (
    <div className="max-w-2xl mx-auto py-8 px-4">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl mb-2">Your Feed</h1>
        <p className="text-gray-600">Stay updated with the latest eco-initiatives</p>
      </div>

      {/* Feed posts */}
      <div className="space-y-6">
        {feedPosts.map((post, index) => (
          <FeedCard key={post.id} post={post} index={index} />
        ))}
      </div>
    </div>
  );
}

function FeedCard({ post, index }: { post: typeof feedPosts[0]; index: number }) {
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);

  const getTypeIcon = () => {
    switch (post.type) {
      case "exchange":
        return <ArrowLeftRight className="w-4 h-4" />;
      case "project":
        return <Target className="w-4 h-4" />;
      case "event":
        return <Calendar className="w-4 h-4" />;
    }
  };

  const getTypeColor = () => {
    switch (post.type) {
      case "exchange":
        return "from-orange-500 to-pink-500";
      case "project":
        return "from-green-500 to-emerald-500";
      case "event":
        return "from-blue-500 to-cyan-500";
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-lg transition-shadow"
    >
      {/* Post header */}
      <div className="p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${getTypeColor()} flex items-center justify-center text-white text-sm`}>
            {post.userAvatar}
          </div>
          <div>
            <p className="font-medium">{post.user}</p>
            <p className="text-sm text-gray-500">{post.time}</p>
          </div>
        </div>
        <div className={`flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r ${getTypeColor()} text-white text-sm`}>
          {getTypeIcon()}
          <span className="capitalize">{post.type}</span>
        </div>
      </div>

      {/* Post content */}
      <div className="px-4 pb-3">
        <h3 className="text-lg mb-2">{post.title}</h3>
        <p className="text-gray-600 text-sm mb-3">{post.description}</p>
        {post.date && (
          <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
            <span>📅 {post.date}</span>
            <span>📍 {post.location}</span>
          </div>
        )}
      </div>

      {/* Post image placeholder */}
      <div className={`h-64 bg-gradient-to-br ${getTypeColor()} relative`}>
        <div className="absolute inset-0 bg-black/20 flex items-center justify-center text-white text-lg">
          {getTypeIcon()}
        </div>
      </div>

      {/* Actions */}
      <div className="p-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-4">
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setLiked(!liked)}
              className="flex items-center gap-2 text-gray-700 hover:text-red-500 transition-colors"
            >
              <Heart className={`w-6 h-6 ${liked ? "fill-red-500 text-red-500" : ""}`} />
              <span className="text-sm">{liked ? post.likes + 1 : post.likes}</span>
            </motion.button>
            <button className="flex items-center gap-2 text-gray-700 hover:text-blue-500 transition-colors">
              <MessageCircle className="w-6 h-6" />
              <span className="text-sm">{post.comments}</span>
            </button>
            <button className="flex items-center gap-2 text-gray-700 hover:text-green-500 transition-colors">
              <Share2 className="w-6 h-6" />
            </button>
          </div>
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setSaved(!saved)}
            className="text-gray-700 hover:text-yellow-500 transition-colors"
          >
            <Bookmark className={`w-6 h-6 ${saved ? "fill-yellow-500 text-yellow-500" : ""}`} />
          </motion.button>
        </div>

        {/* Eco points */}
        <div className="flex items-center gap-2 text-green-600 bg-green-50 px-4 py-2 rounded-xl">
          <Target className="w-5 h-5" />
          <span className="font-medium">+{post.ecoPoints} Eco Points</span>
        </div>
      </div>
    </motion.div>
  );
}
