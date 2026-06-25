import { motion } from "motion/react";
import { useState } from "react";
import { Heart, MessageCircle, Share2, Bookmark, MoreVertical, ArrowLeftRight, Calendar, Trophy } from "lucide-react";
import { Button } from "../ui/button";
import { feedPosts } from "../../data/sampleData";
import { CreatePostModal } from "./CreatePostModal";
import { CommentModal } from "./CommentModal";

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
  commentsList?: any[];
}

export function FeedPage() {
  const [posts, setPosts] = useState<Post[]>(feedPosts.map(post => ({
    ...post,
    liked: false,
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
    }
  };

  const handleCreatePost = (postData: any) => {
    const newPost: Post = {
      id: posts.length + 1,
      type: postData.type,
      user: "Arav Kumar",
      userId: 0,
      userAvatar: "AK",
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
      commentsList: []
    };
    setPosts([newPost, ...posts]);
  };

  return (
    <div className="p-8 dark:bg-gray-900 min-h-screen">
      <div className="max-w-2xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl mb-2 dark:text-white">Feed</h1>
          <p className="text-gray-600 dark:text-gray-400">See what's happening in your community</p>
        </div>

        {/* Create post */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-md mb-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center text-white">
              AK
            </div>
            <button
              onClick={() => setIsCreatePostOpen(true)}
              className="flex-1 px-4 py-3 rounded-full border border-gray-200 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-left text-gray-500 dark:text-gray-400 transition-colors"
            >
              What's on your mind?
            </button>
          </div>
          <div className="flex items-center gap-2">
            <Button
              onClick={() => setIsCreatePostOpen(true)}
              variant="outline"
              className="rounded-full dark:border-gray-600 dark:text-gray-300"
            >
              <ArrowLeftRight className="w-4 h-4 mr-2" />
              Exchange
            </Button>
            <Button
              onClick={() => setIsCreatePostOpen(true)}
              variant="outline"
              className="rounded-full dark:border-gray-600 dark:text-gray-300"
            >
              <Calendar className="w-4 h-4 mr-2" />
              Event
            </Button>
            <Button
              onClick={() => setIsCreatePostOpen(true)}
              variant="outline"
              className="rounded-full dark:border-gray-600 dark:text-gray-300"
            >
              <Trophy className="w-4 h-4 mr-2" />
              Project
            </Button>
          </div>
        </div>

        {/* Feed Posts */}
        <div className="space-y-6">
          {posts.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-md"
            >
              {/* Post Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center text-white">
                    {post.userAvatar}
                  </div>
                  <div>
                    <p className="font-medium">{post.user}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{post.time}</p>
                  </div>
                </div>
                <Button variant="ghost" size="sm" className="rounded-full">
                  <MoreVertical className="w-5 h-5" />
                </Button>
              </div>

              {/* Content */}
              <p className="text-gray-800 dark:text-gray-200 mb-4">{post.content}</p>

              {/* Image */}
              {post.image && (
                <div className="mb-4 rounded-2xl overflow-hidden">
                  <img
                    src={post.image}
                    alt="Post content"
                    className="w-full h-auto object-cover"
                  />
                </div>
              )}

              {/* Exchange details */}
              {post.type === "exchange" && (
                <div className="bg-gradient-to-br from-orange-50 to-pink-50 rounded-xl p-4 mb-4">
                  <div className="flex items-center gap-4">
                    <div className="flex-1">
                      <p className="text-xs text-gray-500 mb-1">Offering</p>
                      <p className="font-medium text-orange-600">{post.offering}</p>
                    </div>
                    <ArrowLeftRight className="w-5 h-5 text-gray-400" />
                    <div className="flex-1">
                      <p className="text-xs text-gray-500 mb-1">Seeking</p>
                      <p className="font-medium text-purple-600">{post.seeking}</p>
                    </div>
                  </div>
                </div>
              )}

              {post.type === "project" && (
                <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-4 mb-4">
                  <div className="flex items-center gap-2">
                    <Trophy className="w-5 h-5 text-green-600" />
                    <p className="font-medium text-green-700">{post.projectTitle}</p>
                  </div>
                </div>
              )}

              {post.type === "event" && (
                <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-4 mb-4">
                  <div className="flex items-center gap-3">
                    <Calendar className="w-5 h-5 text-blue-600" />
                    <div>
                      <p className="font-medium text-blue-700">{post.eventTitle}</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{post.eventDate}</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Post Actions */}
              <div className="flex items-center gap-6 pt-4 border-t border-gray-100 dark:border-gray-700">
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={() => handleLike(post.id)}
                  className="flex items-center gap-2 text-gray-600 hover:text-red-500 transition-colors"
                >
                  <Heart className="w-5 h-5" />
                  <span>{post.likes}</span>
                </motion.button>
                <button
                  onClick={() => handleOpenComments(post)}
                  className="flex items-center gap-2 text-gray-600 hover:text-blue-500 transition-colors"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>{post.comments}</span>
                </button>
                <button className="flex items-center gap-2 text-gray-600 hover:text-green-500 transition-colors">
                  <Share2 className="w-5 h-5" />
                  <span>Share</span>
                </button>
                <button className="ml-auto text-gray-600 hover:text-yellow-500 transition-colors">
                  <Bookmark className="w-5 h-5" />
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