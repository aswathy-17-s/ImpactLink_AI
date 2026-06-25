import { useState, useEffect } from "react";
import { Users, MessageCircle, Heart, Share2, Search, Plus, Bookmark, Flag } from "lucide-react";
import { motion } from "motion/react";

interface Discussion {
  _id: string;
  community_id: string;
  author_id: string;
  title: string;
  content: string;
  category: string;
  likes_count: number;
  replies_count: number;
  views: number;
  created_at: string;
}

interface Community {
  _id: string;
  name: string;
  description: string;
  category: string;
  members_count: number;
  icon: string;
  banner_url?: string;
}

export function CommunityPage() {
  const [communities, setCommunities] = useState<Community[]>([]);
  const [selectedCommunity, setSelectedCommunity] = useState<Community | null>(null);
  const [discussions, setDiscussions] = useState<Discussion[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [showCreateDiscussion, setShowCreateDiscussion] = useState(false);

  useEffect(() => {
    fetchCommunities();
  }, []);

  useEffect(() => {
    if (selectedCommunity) {
      fetchDiscussions(selectedCommunity._id);
    }
  }, [selectedCommunity]);

  const fetchCommunities = async () => {
    try {
      const response = await fetch("/api/community/communities?limit=20");
      const data = await response.json();
      setCommunities(data.communities);
      if (data.communities.length > 0) {
        setSelectedCommunity(data.communities[0]);
      }
      setLoading(false);
    } catch (error) {
      console.error("Error fetching communities:", error);
      setLoading(false);
    }
  };

  const fetchDiscussions = async (communityId: string) => {
    try {
      const response = await fetch(`/api/community/discussions?community_id=${communityId}&limit=50`);
      const data = await response.json();
      setDiscussions(data.discussions);
    } catch (error) {
      console.error("Error fetching discussions:", error);
    }
  };

  const handleLikeDiscussion = async (discussionId: string) => {
    const userId = localStorage.getItem("user_id");
    if (!userId) return;

    try {
      await fetch(`/api/community/discussions/${discussionId}/like`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ user_id: userId }),
      });
      // Refresh discussions
      if (selectedCommunity) {
        fetchDiscussions(selectedCommunity._id);
      }
    } catch (error) {
      console.error("Error liking discussion:", error);
    }
  };

  const handleJoinCommunity = async () => {
    if (!selectedCommunity) return;
    const userId = localStorage.getItem("user_id");
    if (!userId) return;

    try {
      await fetch(`/api/community/communities/${selectedCommunity._id}/join`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ user_id: userId }),
      });
      fetchCommunities();
    } catch (error) {
      console.error("Error joining community:", error);
    }
  };

  const filteredDiscussions = discussions.filter(d =>
    d.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    d.content.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            🌍 Community
          </h1>
          <p className="text-xl text-gray-600">Connect with eco-warriors worldwide</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Communities Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-1"
          >
            <div className="bg-white rounded-xl shadow-lg p-6 sticky top-24">
              <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                <Users className="w-5 h-5 text-blue-600" />
                Communities
              </h2>

              <div className="space-y-3 max-h-96 overflow-y-auto">
                {communities.map(comm => (
                  <motion.div
                    key={comm._id}
                    whileHover={{ scale: 1.02 }}
                    onClick={() => setSelectedCommunity(comm)}
                    className={`p-3 rounded-lg cursor-pointer transition-all ${
                      selectedCommunity?._id === comm._id
                        ? "bg-blue-100 border-2 border-blue-600"
                        : "bg-gray-50 border border-gray-200 hover:bg-gray-100"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <span className="text-2xl">{comm.icon}</span>
                      <div className="min-w-0">
                        <p className="font-semibold text-sm truncate">{comm.name}</p>
                        <p className="text-xs text-gray-600">{comm.members_count} members</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Main Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-3"
          >
            {selectedCommunity && (
              <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                {/* Community Header */}
                <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-8 text-white">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-4">
                      <span className="text-5xl">{selectedCommunity.icon}</span>
                      <div>
                        <h1 className="text-3xl font-bold">{selectedCommunity.name}</h1>
                        <p className="text-blue-100 mt-1">{selectedCommunity.description}</p>
                      </div>
                    </div>
                    <button
                      onClick={handleJoinCommunity}
                      className="bg-white text-blue-600 font-bold py-2 px-6 rounded-lg hover:bg-blue-50 transition-colors flex items-center gap-2"
                    >
                      <Plus className="w-5 h-5" />
                      Join
                    </button>
                  </div>
                  <div className="flex items-center gap-4 text-blue-100">
                    <span className="flex items-center gap-1">
                      <Users className="w-5 h-5" />
                      {selectedCommunity.members_count} members
                    </span>
                    <span className="text-blue-200">•</span>
                    <span>{selectedCommunity.category}</span>
                  </div>
                </div>

                {/* Discussions Section */}
                <div className="p-8">
                  <div className="flex items-center justify-between mb-8">
                    <h2 className="text-2xl font-bold flex items-center gap-2">
                      <MessageCircle className="w-6 h-6 text-blue-600" />
                      Discussions
                    </h2>
                    <button
                      onClick={() => setShowCreateDiscussion(true)}
                      className="bg-blue-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
                    >
                      <Plus className="w-5 h-5" />
                      New Discussion
                    </button>
                  </div>

                  {/* Search Discussions */}
                  <div className="mb-6">
                    <div className="relative">
                      <Search className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
                      <input
                        type="text"
                        placeholder="Search discussions..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>

                  {/* Discussions List */}
                  <div className="space-y-4">
                    {filteredDiscussions.length === 0 ? (
                      <div className="text-center py-12">
                        <MessageCircle className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                        <p className="text-gray-500 text-lg">No discussions yet</p>
                        <p className="text-gray-400 text-sm">Be the first to start a discussion!</p>
                      </div>
                    ) : (
                      filteredDiscussions.map((discussion, idx) => (
                        <motion.div
                          key={discussion._id}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.3, delay: idx * 0.05 }}
                          whileHover={{ scale: 1.01 }}
                          className="p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow cursor-pointer"
                        >
                          <div className="flex items-start gap-4">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-indigo-400 flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                              {discussion.author_id.charAt(0).toUpperCase()}
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-start justify-between mb-2">
                                <div>
                                  <h3 className="font-bold text-gray-900 truncate">{discussion.title}</h3>
                                  <p className="text-sm text-gray-500">
                                    Posted by {discussion.author_id}
                                  </p>
                                </div>
                              </div>
                              <p className="text-gray-700 mb-3 line-clamp-2">{discussion.content}</p>
                              <div className="flex items-center justify-between text-sm text-gray-600">
                                <div className="flex gap-6">
                                  <button
                                    onClick={() => handleLikeDiscussion(discussion._id)}
                                    className="flex items-center gap-1 hover:text-red-600 transition-colors"
                                  >
                                    <Heart className="w-4 h-4" />
                                    {discussion.likes_count}
                                  </button>
                                  <span className="flex items-center gap-1">
                                    <MessageCircle className="w-4 h-4" />
                                    {discussion.replies_count}
                                  </span>
                                  <span className="flex items-center gap-1">
                                    <Eye className="w-4 h-4" />
                                    {discussion.views}
                                  </span>
                                </div>
                                <button className="text-gray-400 hover:text-red-600 transition-colors">
                                  <Flag className="w-4 h-4" />
                                </button>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      ))
                    )}
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}

// Eye icon import
import { Eye } from "lucide-react";
