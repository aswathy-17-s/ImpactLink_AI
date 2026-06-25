import { motion } from "motion/react";
import { useState } from "react";
import { Search, Send, Phone, Video, MoreVertical, Smile, Settings } from "lucide-react";
import { Button } from "../ui/button";
import { chatConversations, generateMessages } from "../../data/sampleData";
import { moderateContent, reportToxicContent } from "../../services/contentModeration";

interface Message {
  id: number;
  sender: string;
  message: string;
  isSelf: boolean;
  time: string;
}

export function ChatPage() {
  const [selectedChat, setSelectedChat] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [messageText, setMessageText] = useState("");
  const [messages, setMessages] = useState(generateMessages(selectedChat));

  const handleSendMessage = () => {
    if (messageText.trim()) {
      // Check for toxic content
      const moderation = moderateContent(messageText);
      
      if (moderation.isToxic) {
        // Report toxic content
        reportToxicContent(
          "current-user-id",
          "Arav Kumar",
          messageText,
          moderation.detectedWords,
          "chat"
        );
        
        // Show alert
        alert(`🚨 ${moderation.message}\n\nYour message has been blocked and reported to administrators.`);
        setMessageText("");
        return;
      }

      const newMessage: Message = {
        id: messages.length + 1,
        sender: "You",
        isSelf: true,
        message: messageText,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages([...messages, newMessage]);
      setMessageText("");
    }
  };

  const handleChatSelect = (chatId: number) => {
    setSelectedChat(chatId);
    setMessages(generateMessages(chatId));
  };

  const filteredConversations = chatConversations.filter((conv) =>
    conv.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const currentConversation = chatConversations.find(c => c.id === selectedChat);

  return (
    <div className="p-8 h-[calc(100vh-80px)] dark:bg-gray-900">
      <div className="grid grid-cols-12 gap-6 h-full">
        {/* Conversations List */}
        <div className="col-span-4 bg-white dark:bg-gray-800 rounded-2xl shadow-md flex flex-col h-full">
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <h2 className="text-2xl mb-4 dark:text-white">Messages</h2>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search conversations..."
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto">
            {filteredConversations.map((conversation) => (
              <motion.div
                key={conversation.id}
                whileHover={{ backgroundColor: "#f9fafb" }}
                onClick={() => handleChatSelect(conversation.id)}
                className={`p-4 cursor-pointer border-b border-gray-100 dark:border-gray-700 transition-colors ${
                  selectedChat === conversation.id ? "bg-green-50 dark:bg-gray-700" : "dark:hover:bg-gray-700"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center text-white">
                      {conversation.avatar}
                    </div>
                    {conversation.online && (
                      <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white dark:border-gray-800" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <p className="font-medium truncate dark:text-white">{conversation.name}</p>
                      <span className="text-xs text-gray-500 dark:text-gray-400">{conversation.time}</span>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 truncate">{conversation.lastMessage}</p>
                  </div>
                  {conversation.unread > 0 && (
                    <div className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center">
                      <span className="text-xs text-white">{conversation.unread}</span>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Chat Window */}
        <div className="col-span-8 bg-white dark:bg-gray-800 rounded-2xl shadow-md flex flex-col h-full">
          {/* Chat Header */}
          <div className="p-6 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center text-white">
                  {currentConversation?.avatar}
                </div>
                {currentConversation?.online && (
                  <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white dark:border-gray-800" />
                )}
              </div>
              <div>
                <p className="font-medium dark:text-white">{currentConversation?.name}</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {currentConversation?.online ? "Online" : "Offline"}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm" className="rounded-full dark:hover:bg-gray-700">
                <Phone className="w-5 h-5 dark:text-gray-300" />
              </Button>
              <Button variant="ghost" size="sm" className="rounded-full dark:hover:bg-gray-700">
                <Video className="w-5 h-5 dark:text-gray-300" />
              </Button>
              <Button variant="ghost" size="sm" className="rounded-full dark:hover:bg-gray-700">
                <MoreVertical className="w-5 h-5 dark:text-gray-300" />
              </Button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {messages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex ${msg.isSelf ? "justify-end" : "justify-start"}`}
              >
                <div className="flex items-start gap-2 max-w-[70%]">
                  {!msg.isSelf && (
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center text-white text-sm flex-shrink-0">
                      {currentConversation?.avatar}
                    </div>
                  )}
                  <div>
                    <div
                      className={`rounded-2xl p-4 ${
                        msg.isSelf
                          ? "bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-tr-sm"
                          : "bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-tl-sm"
                      }`}
                    >
                      <p>{msg.message}</p>
                    </div>
                    <p className={`text-xs text-gray-500 dark:text-gray-400 mt-1 ${msg.isSelf ? "text-right" : ""}`}>
                      {msg.time}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Message Input */}
          <div className="p-6 border-t border-gray-200 dark:border-gray-700">
            <div className="flex items-center gap-3">
              <Button variant="ghost" size="sm" className="rounded-full dark:hover:bg-gray-700">
                <Smile className="w-5 h-5 text-gray-400" />
              </Button>
              <input
                type="text"
                value={messageText}
                onChange={(e) => setMessageText(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                placeholder="Type a message..."
                className="flex-1 px-4 py-3 rounded-full border border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-green-500"
              />
              <Button
                onClick={handleSendMessage}
                disabled={!messageText.trim()}
                className="rounded-full bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600"
              >
                <Send className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}