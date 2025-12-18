import { motion } from "motion/react";
import { useState } from "react";
import { Search, Send, Phone, Video, MoreVertical, Smile, Paperclip } from "lucide-react";
import { Button } from "../ui/button";

const conversations = [
  {
    id: 1,
    name: "Sarah Chen",
    avatar: "SC",
    lastMessage: "That sounds great! Let's collaborate",
    time: "2m",
    unread: 2,
    online: true,
  },
  {
    id: 2,
    name: "Green Campus Team",
    avatar: "GC",
    lastMessage: "Meeting tomorrow at 3pm",
    time: "1h",
    unread: 0,
    online: false,
    isGroup: true,
  },
  {
    id: 3,
    name: "Michael Torres",
    avatar: "MT",
    lastMessage: "Thanks for joining the project!",
    time: "3h",
    unread: 0,
    online: true,
  },
  {
    id: 4,
    name: "Emma Johnson",
    avatar: "EJ",
    lastMessage: "See you at the event",
    time: "1d",
    unread: 1,
    online: false,
  },
];

const messages = [
  {
    id: 1,
    sender: "Sarah Chen",
    isSelf: false,
    message: "Hi! I saw your exchange post. I'd love to collaborate!",
    time: "10:30 AM",
  },
  {
    id: 2,
    sender: "You",
    isSelf: true,
    message: "That's awesome! What kind of project do you have in mind?",
    time: "10:32 AM",
  },
  {
    id: 3,
    sender: "Sarah Chen",
    isSelf: false,
    message: "I'm working on a sustainability website and need some help with the design. I can help with your web development needs in return!",
    time: "10:33 AM",
  },
  {
    id: 4,
    sender: "You",
    isSelf: true,
    message: "Perfect! I actually need a logo designed for my eco-app. This could work out great!",
    time: "10:35 AM",
  },
  {
    id: 5,
    sender: "Sarah Chen",
    isSelf: false,
    message: "That sounds great! Let's collaborate. When are you free to discuss details?",
    time: "10:37 AM",
  },
];

export function ChatPage() {
  const [selectedChat, setSelectedChat] = useState(conversations[0]);
  const [messageInput, setMessageInput] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (messageInput.trim()) {
      // Handle sending message
      setMessageInput("");
    }
  };

  return (
    <div className="h-screen flex bg-white">
      {/* Conversations list */}
      <div className="w-96 border-r border-gray-200 flex flex-col">
        {/* Search */}
        <div className="p-4 border-b border-gray-200">
          <h2 className="text-2xl mb-4">Messages</h2>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search conversations..."
              className="w-full pl-10 pr-4 py-2 rounded-xl bg-gray-100 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>
        </div>

        {/* Conversation list */}
        <div className="flex-1 overflow-y-auto">
          {conversations.map((conv) => (
            <motion.div
              key={conv.id}
              whileHover={{ backgroundColor: "rgba(0,0,0,0.02)" }}
              onClick={() => setSelectedChat(conv)}
              className={`p-4 cursor-pointer border-b border-gray-100 ${
                selectedChat.id === conv.id ? "bg-green-50" : ""
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center text-white">
                    {conv.avatar}
                  </div>
                  {conv.online && (
                    <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <p className="font-medium truncate">{conv.name}</p>
                    <span className="text-xs text-gray-500">{conv.time}</span>
                  </div>
                  <p className="text-sm text-gray-600 truncate">{conv.lastMessage}</p>
                </div>
                {conv.unread > 0 && (
                  <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center text-white text-xs">
                    {conv.unread}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Chat area */}
      <div className="flex-1 flex flex-col">
        {/* Chat header */}
        <div className="p-4 border-b border-gray-200 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center text-white">
                {selectedChat.avatar}
              </div>
              {selectedChat.online && (
                <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white" />
              )}
            </div>
            <div>
              <p className="font-medium">{selectedChat.name}</p>
              <p className="text-sm text-gray-500">
                {selectedChat.online ? "Active now" : "Offline"}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="p-2 hover:bg-gray-100 rounded-full"
            >
              <Phone className="w-5 h-5 text-gray-600" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="p-2 hover:bg-gray-100 rounded-full"
            >
              <Video className="w-5 h-5 text-gray-600" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="p-2 hover:bg-gray-100 rounded-full"
            >
              <MoreVertical className="w-5 h-5 text-gray-600" />
            </motion.button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-gray-50">
          {messages.map((msg, index) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className={`flex ${msg.isSelf ? "justify-end" : "justify-start"}`}
            >
              <div className={`max-w-md ${msg.isSelf ? "order-2" : ""}`}>
                <div
                  className={`px-4 py-2 rounded-2xl ${
                    msg.isSelf
                      ? "bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-br-sm"
                      : "bg-white text-gray-900 rounded-bl-sm shadow-sm"
                  }`}
                >
                  <p className="text-sm">{msg.message}</p>
                </div>
                <p className={`text-xs text-gray-500 mt-1 ${msg.isSelf ? "text-right" : ""}`}>
                  {msg.time}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Message input */}
        <div className="p-4 border-t border-gray-200 bg-white">
          <form onSubmit={handleSendMessage} className="flex items-center gap-2">
            <motion.button
              type="button"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="p-2 hover:bg-gray-100 rounded-full"
            >
              <Paperclip className="w-5 h-5 text-gray-600" />
            </motion.button>
            <div className="flex-1 relative">
              <input
                type="text"
                value={messageInput}
                onChange={(e) => setMessageInput(e.target.value)}
                placeholder="Type a message..."
                className="w-full px-4 py-3 rounded-full bg-gray-100 focus:outline-none focus:ring-2 focus:ring-green-500 pr-12"
              />
              <motion.button
                type="button"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 p-1 hover:bg-gray-200 rounded-full"
              >
                <Smile className="w-5 h-5 text-gray-600" />
              </motion.button>
            </div>
            <motion.button
              type="submit"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              disabled={!messageInput.trim()}
              className={`p-3 rounded-full ${
                messageInput.trim()
                  ? "bg-gradient-to-r from-green-500 to-emerald-500 text-white"
                  : "bg-gray-200 text-gray-400"
              }`}
            >
              <Send className="w-5 h-5" />
            </motion.button>
          </form>
        </div>
      </div>
    </div>
  );
}
