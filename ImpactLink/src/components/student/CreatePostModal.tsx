import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Image as ImageIcon, ArrowLeftRight, Calendar, Trophy, Upload } from "lucide-react";
import { Button } from "../ui/button";

interface CreatePostModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (postData: any) => void;
}

type PostType = "general" | "exchange" | "event" | "project";

export function CreatePostModal({ isOpen, onClose, onSubmit }: CreatePostModalProps) {
  const [postType, setPostType] = useState<PostType>("general");
  const [content, setContent] = useState("");
  const [title, setTitle] = useState("");
  const [image, setImage] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  
  // Exchange fields
  const [offering, setOffering] = useState("");
  const [seeking, setSeeking] = useState("");
  
  // Event fields
  const [eventDate, setEventDate] = useState("");
  const [eventTime, setEventTime] = useState("");
  const [eventLocation, setEventLocation] = useState("");
  
  // Project fields
  const [projectCategory, setProjectCategory] = useState("");
  const [ecoPoints, setEcoPoints] = useState("");

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = () => {
    const postData: any = {
      type: postType,
      content,
      title,
      image,
      timestamp: new Date().toISOString(),
    };

    if (postType === "exchange") {
      postData.offering = offering;
      postData.seeking = seeking;
    } else if (postType === "event") {
      postData.eventTitle = title;
      postData.eventDate = eventDate;
      postData.eventTime = eventTime;
      postData.location = eventLocation;
    } else if (postType === "project") {
      postData.projectTitle = title;
      postData.category = projectCategory;
      postData.ecoPoints = parseInt(ecoPoints);
    }

    onSubmit(postData);
    handleReset();
    onClose();
  };

  const handleReset = () => {
    setContent("");
    setTitle("");
    setImage(null);
    setImageFile(null);
    setOffering("");
    setSeeking("");
    setEventDate("");
    setEventTime("");
    setEventLocation("");
    setProjectCategory("");
    setEcoPoints("");
    setPostType("general");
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
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden">
              {/* Header */}
              <div className="p-6 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
                <h2 className="text-2xl dark:text-white">Create Post</h2>
                <button
                  onClick={onClose}
                  className="w-10 h-10 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 flex items-center justify-center transition-colors"
                >
                  <X className="w-5 h-5 dark:text-gray-300" />
                </button>
              </div>

              {/* Content */}
              <div className="p-6 overflow-y-auto max-h-[calc(90vh-180px)]">
                {/* Post Type Selector */}
                <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
                  <Button
                    onClick={() => setPostType("general")}
                    variant={postType === "general" ? "default" : "outline"}
                    className={`rounded-full ${
                      postType === "general"
                        ? "bg-gradient-to-r from-green-500 to-emerald-500 text-white"
                        : ""
                    }`}
                  >
                    General
                  </Button>
                  <Button
                    onClick={() => setPostType("exchange")}
                    variant={postType === "exchange" ? "default" : "outline"}
                    className={`rounded-full ${
                      postType === "exchange"
                        ? "bg-gradient-to-r from-orange-500 to-pink-500 text-white"
                        : ""
                    }`}
                  >
                    <ArrowLeftRight className="w-4 h-4 mr-2" />
                    Exchange
                  </Button>
                  <Button
                    onClick={() => setPostType("event")}
                    variant={postType === "event" ? "default" : "outline"}
                    className={`rounded-full ${
                      postType === "event"
                        ? "bg-gradient-to-r from-blue-500 to-cyan-500 text-white"
                        : ""
                    }`}
                  >
                    <Calendar className="w-4 h-4 mr-2" />
                    Event
                  </Button>
                  <Button
                    onClick={() => setPostType("project")}
                    variant={postType === "project" ? "default" : "outline"}
                    className={`rounded-full ${
                      postType === "project"
                        ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white"
                        : ""
                    }`}
                  >
                    <Trophy className="w-4 h-4 mr-2" />
                    Project
                  </Button>
                </div>

                {/* Title for events and projects */}
                {(postType === "event" || postType === "project") && (
                  <div className="mb-4">
                    <label className="block text-sm mb-2 dark:text-gray-300">
                      {postType === "event" ? "Event" : "Project"} Title
                    </label>
                    <input
                      type="text"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      placeholder={`Enter ${postType} title...`}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  </div>
                )}

                {/* Content/Description */}
                <div className="mb-4">
                  <label className="block text-sm mb-2 dark:text-gray-300">
                    {postType === "general" ? "What's on your mind?" : "Description"}
                  </label>
                  <textarea
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder="Write something..."
                    rows={4}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-green-500 resize-none"
                  />
                </div>

                {/* Exchange-specific fields */}
                {postType === "exchange" && (
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div>
                      <label className="block text-sm mb-2 dark:text-gray-300">Offering</label>
                      <input
                        type="text"
                        value={offering}
                        onChange={(e) => setOffering(e.target.value)}
                        placeholder="What can you offer?"
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-orange-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm mb-2 dark:text-gray-300">Seeking</label>
                      <input
                        type="text"
                        value={seeking}
                        onChange={(e) => setSeeking(e.target.value)}
                        placeholder="What do you need?"
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                      />
                    </div>
                  </div>
                )}

                {/* Event-specific fields */}
                {postType === "event" && (
                  <div className="space-y-4 mb-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm mb-2 dark:text-gray-300">Date</label>
                        <input
                          type="date"
                          value={eventDate}
                          onChange={(e) => setEventDate(e.target.value)}
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm mb-2 dark:text-gray-300">Time</label>
                        <input
                          type="time"
                          value={eventTime}
                          onChange={(e) => setEventTime(e.target.value)}
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm mb-2 dark:text-gray-300">Location</label>
                      <input
                        type="text"
                        value={eventLocation}
                        onChange={(e) => setEventLocation(e.target.value)}
                        placeholder="Event location"
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>
                )}

                {/* Project-specific fields */}
                {postType === "project" && (
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div>
                      <label className="block text-sm mb-2 dark:text-gray-300">Category</label>
                      <select
                        value={projectCategory}
                        onChange={(e) => setProjectCategory(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                      >
                        <option value="">Select category</option>
                        <option value="Environment">Environment</option>
                        <option value="Ocean">Ocean</option>
                        <option value="Energy">Energy</option>
                        <option value="Community">Community</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm mb-2 dark:text-gray-300">Eco Points</label>
                      <input
                        type="number"
                        value={ecoPoints}
                        onChange={(e) => setEcoPoints(e.target.value)}
                        placeholder="Points to earn"
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-green-500"
                      />
                    </div>
                  </div>
                )}

                {/* Image Upload */}
                <div className="mb-4">
                  <label className="block text-sm mb-2 dark:text-gray-300">Upload Image</label>
                  <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-xl p-6 text-center hover:border-green-500 dark:hover:border-green-500 transition-colors cursor-pointer">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                      id="image-upload"
                    />
                    <label htmlFor="image-upload" className="cursor-pointer">
                      {image ? (
                        <div className="relative">
                          <img
                            src={image}
                            alt="Upload preview"
                            className="max-h-64 mx-auto rounded-lg"
                          />
                          <button
                            onClick={(e) => {
                              e.preventDefault();
                              setImage(null);
                              setImageFile(null);
                            }}
                            className="absolute top-2 right-2 w-8 h-8 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      ) : (
                        <div>
                          <Upload className="w-12 h-12 mx-auto text-gray-400 mb-2" />
                          <p className="text-gray-600 dark:text-gray-400">
                            Click to upload an image
                          </p>
                          <p className="text-sm text-gray-500 mt-1">
                            PNG, JPG, GIF up to 10MB
                          </p>
                        </div>
                      )}
                    </label>
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="p-6 border-t border-gray-200 dark:border-gray-700 flex items-center justify-end gap-3">
                <Button
                  onClick={onClose}
                  variant="outline"
                  className="rounded-xl"
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleSubmit}
                  disabled={!content.trim()}
                  className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 rounded-xl text-white"
                >
                  Post
                </Button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
