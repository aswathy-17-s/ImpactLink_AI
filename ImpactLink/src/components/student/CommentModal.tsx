import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Send, Heart } from "lucide-react";
import { Button } from "../ui/button";

interface Comment {
  id: number;
  user: string;
  userAvatar: string;
  text: string;
  time: string;
  likes: number;
}

interface CommentModalProps {
  isOpen: boolean;
  onClose: () => void;
  postUser: string;
  postContent: string;
  comments: Comment[];
  onAddComment: (text: string) => void;
}

export function CommentModal({
  isOpen,
  onClose,
  postUser,
  postContent,
  comments,
  onAddComment,
}: CommentModalProps) {
  const [commentText, setCommentText] = useState("");
  const [localComments, setLocalComments] = useState<Comment[]>(comments);

  const handleSubmit = () => {
    if (commentText.trim()) {
      onAddComment(commentText);
      const newComment: Comment = {
        id: localComments.length + 1,
        user: "aswathy",
        userAvatar: "AS",
        text: commentText,
        time: "Just now",
        likes: 0,
      };
      setLocalComments([...localComments, newComment]);
      setCommentText("");
    }
  };

  const handleLikeComment = (commentId: number) => {
    setLocalComments(
      localComments.map((comment) =>
        comment.id === commentId
          ? { ...comment, likes: comment.likes + 1 }
          : comment
      )
    );
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden flex flex-col">
              {/* Header */}
              <div className="p-6 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
                <h2 className="text-2xl dark:text-white">Comments</h2>
                <button
                  onClick={onClose}
                  className="w-10 h-10 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center justify-center transition-colors"
                >
                  <X className="w-5 h-5 dark:text-gray-300" />
                </button>
              </div>

              {/* Original Post */}
              <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center text-white text-sm">
                    {postUser.substring(0, 2).toUpperCase()}
                  </div>
                  <p className="font-medium dark:text-white">{postUser}</p>
                </div>
                <p className="text-gray-700 dark:text-gray-300">{postContent}</p>
              </div>

              {/* Comments List */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {localComments.length === 0 ? (
                  <div className="text-center py-8">
                    <p className="text-gray-500 dark:text-gray-400">
                      No comments yet. Be the first to comment!
                    </p>
                  </div>
                ) : (
                  localComments.map((comment) => (
                    <motion.div
                      key={comment.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex gap-3"
                    >
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white text-sm flex-shrink-0">
                        {comment.userAvatar}
                      </div>
                      <div className="flex-1">
                        <div className="bg-gray-100 dark:bg-gray-700 rounded-2xl p-4">
                          <p className="font-medium text-sm mb-1 dark:text-white">
                            {comment.user}
                          </p>
                          <p className="text-gray-700 dark:text-gray-300">
                            {comment.text}
                          </p>
                        </div>
                        <div className="flex items-center gap-4 mt-2 px-2">
                          <button
                            onClick={() => handleLikeComment(comment.id)}
                            className="text-sm text-gray-500 dark:text-gray-400 hover:text-red-500 dark:hover:text-red-400 flex items-center gap-1"
                          >
                            <Heart className="w-4 h-4" />
                            {comment.likes > 0 && <span>{comment.likes}</span>}
                          </button>
                          <span className="text-sm text-gray-500 dark:text-gray-400">
                            {comment.time}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  ))
                )}
              </div>

              {/* Comment Input */}
              <div className="p-6 border-t border-gray-200 dark:border-gray-700">
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center text-white text-sm flex-shrink-0">
                      AS
                    </div>
                    <input
                      type="text"
                      value={commentText}
                      onChange={(e) => setCommentText(e.target.value)}
                      onKeyPress={(e) => e.key === "Enter" && handleSubmit()}
                      placeholder="Write a comment..."
                      className="flex-1 px-4 py-3 rounded-full border border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  </div>
                  <Button
                    onClick={handleSubmit}
                    disabled={!commentText.trim()}
                    className="rounded-full bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600"
                  >
                    <Send className="w-5 h-5" />
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}