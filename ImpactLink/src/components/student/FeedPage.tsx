import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import { Heart, MessageCircle, Share2, Bookmark, MoreVertical, ArrowLeftRight, Calendar, Trophy, Send, Sparkles } from "lucide-react";
import { Button } from "../ui/button";
import { feedPosts } from "../../data/sampleData";
import { CreatePostModal } from "./CreatePostModal";
import { CommentModal } from "./CommentModal";
import { toast } from "sonner@2.0.3";

interface Post {
  id: number;
  type: string;
  user: string;
  userId: number;
  userAvatar: string;
  time: string;
  content: string;
  offering?: string;
  seeking?: string;
  projectTitle?: string;
  eventTitle?: string;
  eventDate?: string;
  likes: number;
  comments: number;
  image?: any;
  liked?: boolean;
  saved?: boolean;
  commentsList?: any[];
}

export function FeedPage() {
  const [posts, setPosts] = useState<Post[]>(feedPosts.map(post => ({
    ...post,
    liked: false,
    saved: false,
    commentsList: []
  })));
  const [isCreatePostOpen, setIsCreatePostOpen] = useState(false);
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  const [isCommentModalOpen, setIsCommentModalOpen] = useState(false);

  const handleLike = (postId: number) => {
    setPosts(posts.map(post => 
      post.id === postId 
        ? { 
            ...post, 
            likes: post.liked ? post.likes - 1 : post.likes + 1,
            liked: !post.liked
          }
        : post
    ));
    const post = posts.find(p => p.id === postId);
    if (post && !post.liked) {
      toast.success("Post liked!", { icon: "❤️" });
    }
  };

  const handleSave = (postId: number) => {
    setPosts(posts.map(post => 
      post.id === postId ? { ...post, saved: !post.saved } : post
    ));
    const post = posts.find(p => p.id === postId);
    if (post && !post.saved) {
      toast.success("Saved to your collection!");
    }
  };

  const handleShare = (postTitle: string) => {
    toast.info("Share link copied to clipboard!");
  };

  const handleOpenComments = (post: Post) => {
    setSelectedPost(post);
    setIsCommentModalOpen(true);
  };

  const handleAddComment = (text: string) => {
    if (selectedPost) {
      setPosts(posts.map(post =>
        post.id === selectedPost.id
          ? { ...post, comments: post.comments + 1 }
          : post
      ));
      toast.success("Comment posted!");
    }
  };

  const handleCreatePost = (postData: any) => {
    const newPost: Post = {
      id: Date.now(),
      type: postData.type,
      user: "aswathy",
      userId: 0,
      userAvatar: "AS",
      time: "Just now",
      content: postData.content,
      offering: postData.offering,
      seeking: postData.seeking,
      projectTitle: postData.projectTitle,
      eventTitle: postData.eventTitle,
      eventDate: postData.eventDate,
      likes: 0,
      comments: 0,
      image: postData.image,
      liked: false,
      saved: false,
      commentsList: []
    };
    setPosts([newPost, ...posts]);
    toast.success("Posted successfully! Keep going, change-maker!");
  };

  return (
    <div className="p-8 dark:bg-gray-900 min-h-screen">
      <div className="max-w-2xl mx-auto">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold mb-2 dark:text-white bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
              Campus Feed
            </h1>
            <p className="text-gray-600 dark:text-gray-400">Real-time updates from your eco-community</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center text-blue-600">
            <Sparkles className="w-5 h-5 animate-pulse" />
          </div>
        </div>

        {/* Create post */}
        <div className="bg-white dark:bg-gray-800 rounded-3xl p-6 shadow-sm border border-gray-100 dark:border-gray-700 mb-8">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center text-white font-bold text-xl shadow-lg">
              AS
            </div>
            <button
              onClick={() => setIsCreatePostOpen(true)}
              className="flex-1 px-6 py-4 rounded-2xl bg-gray-50 dark:bg-gray-900/50 hover:bg-gray-100 dark:hover:bg-gray-700 text-left text-gray-500 dark:text-gray-400 transition-all border border-gray-50 dark:border-gray-700 shadow-inner font-medium"
            >
              Share your eco-impact...
            </button>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Button
              onClick={() => setIsCreatePostOpen(true)}
              variant="outline"
              className="rounded-xl border-orange-200 text-orange-600 hover:bg-orange-50 dark:border-orange-900/30 dark:text-orange-400"
            >
              <ArrowLeftRight className="w-4 h-4 mr-2" />
              Exchange
            </Button>
            <Button
              onClick={() => setIsCreatePostOpen(true)}
              variant="outline"
              className="rounded-xl border-blue-200 text-blue-600 hover:bg-blue-50 dark:border-blue-900/30 dark:text-blue-400"
            >
              <Calendar className="w-4 h-4 mr-2" />
              Event
            </Button>
            <Button
              onClick={() => setIsCreatePostOpen(true)}
              variant="outline"
              className="rounded-xl border-emerald-200 text-emerald-600 hover:bg-emerald-50 dark:border-emerald-900/30 dark:text-emerald-400"
            >
              <Trophy className="w-4 h-4 mr-2" />
              Project
            </Button>
          </div>
        </div>

        {/* Feed Posts */}
        <div className="space-y-8">
          {posts.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white dark:bg-gray-800 rounded-3xl overflow-hidden shadow-sm border border-gray-100 dark:border-gray-700 group hover:shadow-xl transition-all"
            >
              {/* Post Header */}
              <div className="p-6 flex items-start justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center text-white font-bold shadow-md">
                    {post.userAvatar}
                  </div>
                  <div>
                    <h3 className="font-bold dark:text-white group-hover:text-green-600 transition-colors">{post.user}</h3>
                    <p className="text-xs text-gray-400 flex items-center gap-1 font-medium">
                       {post.time} • <span className="uppercase tracking-wider font-bold text-[10px] text-green-500">{post.type}</span>
                    </p>
                  </div>
                </div>
                <Button variant="ghost" size="sm" className="rounded-xl text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700">
                  <MoreVertical className="w-5 h-5" />
                </Button>
              </div>

              {/* Content */}
              <div className="px-6 pb-4">
                <p className="text-gray-700 dark:text-gray-200 leading-relaxed mb-4">{post.content}</p>

                {/* Special Content Blocks */}
                {post.type === "exchange" && (
                  <div className="bg-gradient-to-br from-orange-50 to-pink-50 dark:from-orange-950/20 dark:to-pink-950/20 rounded-2xl p-4 mb-4 border border-orange-100 dark:border-orange-900/30">
                    <div className="flex items-center gap-4">
                      <div className="flex-1">
                        <p className="text-[10px] uppercase font-bold text-orange-400 mb-1">Offering</p>
                        <p className="font-bold text-orange-700 dark:text-orange-400">{post.offering}</p>
                      </div>
                      <div className="p-2 bg-white dark:bg-gray-800 rounded-xl shadow-sm">
                        <ArrowLeftRight className="w-4 h-4 text-orange-400" />
                      </div>
                      <div className="flex-1 text-right">
                        <p className="text-[10px] uppercase font-bold text-purple-400 mb-1">Seeking</p>
                        <p className="font-bold text-purple-700 dark:text-purple-400">{post.seeking}</p>
                      </div>
                    </div>
                  </div>
                )}

                {post.type === "project" && (
                  <div className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950/20 dark:to-emerald-950/20 rounded-2xl p-4 mb-4 border border-green-100 dark:border-green-900/30">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-white dark:bg-gray-800 rounded-xl shadow-sm">
                        <Trophy className="w-4 h-4 text-green-600" />
                      </div>
                      <div>
                        <p className="text-[10px] uppercase font-bold text-green-400 mb-0.5">Project Highlight</p>
                        <p className="font-bold text-green-800 dark:text-green-300">{post.projectTitle}</p>
                      </div>
                    </div>
                  </div>
                )}

                {post.type === "event" && (
                  <div className="bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-950/20 dark:to-cyan-950/20 rounded-2xl p-4 mb-4 border border-blue-100 dark:border-blue-900/30">
                    <div className="flex items-center gap-4">
                      <div className="p-2 bg-white dark:bg-gray-800 rounded-xl shadow-sm">
                        <Calendar className="w-4 h-4 text-blue-600" />
                      </div>
                      <div>
                        <p className="font-bold text-blue-800 dark:text-blue-300">{post.eventTitle}</p>
                        <p className="text-xs text-blue-600/70 dark:text-blue-400 font-medium">{post.eventDate}</p>
                      </div>
                      <Button size="sm" className="ml-auto bg-blue-500 hover:bg-blue-600 text-white rounded-lg h-8 px-4 text-xs font-bold">
                        Interested
                      </Button>
                    </div>
                  </div>
                )}
              </div>

              {/* Image */}
              {post.image && (
                <div className="px-6 mb-4">
                   <div className="rounded-2xl overflow-hidden shadow-inner bg-gray-100 dark:bg-gray-900 aspect-video">
                    <img
                      src={post.image}
                      alt="Post content"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                </div>
              )}

              {/* Post Actions */}
              <div className="px-6 py-4 flex items-center justify-between border-t border-gray-50 dark:border-gray-700 bg-gray-50/30 dark:bg-gray-800/30">
                <div className="flex items-center gap-4 md:gap-8">
                  <motion.button
                    whileTap={{ scale: 0.8 }}
                    onClick={() => handleLike(post.id)}
                    className={`flex items-center gap-2 font-bold text-sm transition-colors ${
                      post.liked ? "text-red-500" : "text-gray-500 hover:text-red-500"
                    }`}
                  >
                    <Heart className={`w-5 h-5 ${post.liked ? "fill-red-500" : ""}`} />
                    <span>{post.likes}</span>
                  </motion.button>
                  <button
                    onClick={() => handleOpenComments(post)}
                    className="flex items-center gap-2 font-bold text-sm text-gray-500 hover:text-blue-500 transition-colors"
                  >
                    <MessageCircle className="w-5 h-5" />
                    <span>{post.comments}</span>
                  </button>
                  <button 
                    onClick={() => handleShare(post.content)}
                    className="flex items-center gap-2 font-bold text-sm text-gray-500 hover:text-green-500 transition-colors"
                  >
                    <Share2 className="w-5 h-5" />
                    <span className="hidden sm:inline">Share</span>
                  </button>
                </div>
                <button 
                  onClick={() => handleSave(post.id)}
                  className={`transition-colors ${
                    post.saved ? "text-yellow-500" : "text-gray-400 hover:text-yellow-500"
                  }`}
                >
                  <Bookmark className={`w-5 h-5 ${post.saved ? "fill-yellow-500" : ""}`} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      <CreatePostModal
        isOpen={isCreatePostOpen}
        onClose={() => setIsCreatePostOpen(false)}
        onSubmit={handleCreatePost}
      />
      <CommentModal
        isOpen={isCommentModalOpen}
        onClose={() => setIsCommentModalOpen(false)}
        postUser={selectedPost?.user || ""}
        postContent={selectedPost?.content || ""}
        comments={selectedPost?.commentsList || []}
        onAddComment={handleAddComment}
      />
    </div>
  );
}