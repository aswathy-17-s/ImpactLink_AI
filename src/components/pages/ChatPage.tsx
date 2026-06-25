import { useState, useEffect, useRef } from "react";
import { Send, Phone, Video, MoreVertical, Search, Plus, Smile, Paperclip, Lock } from "lucide-react";
import { motion } from "motion/react";
import { io } from "socket.io-client";

interface Message {
  _id: string;
  sender: string;
  receiver: string;
  message: string;
  timestamp: string;
  read: boolean;
  delivery_status: "sent" | "delivered" | "seen";
  encrypted: boolean;
}

interface Conversation {
  partner_id: string;
  partner_name: string;
  partner_avatar?: string;
  last_message: string;
  last_timestamp: string;
  unread_count: number;
  encrypted: boolean;
}

export function ChatPage() {
  const currentUser = localStorage.getItem("username") || "Anonymous";
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [selectedConversation, setSelectedConversation] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [onlineUsers, setOnlineUsers] = useState<Record<string, boolean>>({});
  const [loading, setLoading] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const socketRef = useRef<any>(null);
  const typingTimeoutRef = useRef<NodeJS.Timeout>();

  // Initialize socket connection
  useEffect(() => {
    socketRef.current = io("http://localhost:5000", {
      reconnection: true,
      reconnectionDelay: 1000,
      reconnectionDelayMax: 5000,
      reconnectionAttempts: 5,
    });

    socketRef.current.on("connect", () => {
      console.log("✅ Connected to socket");
      socketRef.current.emit("identify", { username: currentUser });
    });

    socketRef.current.on("presence_update", (users: Record<string, string>) => {
      const onlineStatus: Record<string, boolean> = {};
      Object.keys(users).forEach(user => {
        onlineStatus[user] = true;
      });
      setOnlineUsers(onlineStatus);
    });

    socketRef.current.on("receive_message", (message: Message) => {
      setMessages(prev => [...prev, message]);
      scrollToBottom();

      // Mark as delivered
      if (message.sender === selectedConversation) {
        markMessageSeen(message._id);
      }
    });

    socketRef.current.on("user_typing", (data: { sender: string; is_typing: boolean }) => {
      if (data.is_typing && data.sender === selectedConversation) {
        setIsTyping(true);
      } else {
        setIsTyping(false);
      }
    });

    fetchConversations();

    return () => {
      socketRef.current.disconnect();
    };
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (selectedConversation) {
      fetchMessages(selectedConversation);
    }
  }, [selectedConversation]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const fetchConversations = async () => {
    try {
      const response = await fetch(`/chat/conversations?user_id=${currentUser}&limit=50`);
      const data = await response.json();
      setConversations(data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching conversations:", error);
      setLoading(false);
    }
  };

  const fetchMessages = async (partnerId: string) => {
    try {
      const response = await fetch(
        `/chat/messages/encrypted?sender=${currentUser}&receiver=${partnerId}&limit=50`
      );
      const data = await response.json();
      setMessages(data);
      scrollToBottom();
    } catch (error) {
      console.error("Error fetching messages:", error);
    }
  };

  const handleSendMessage = async () => {
    if (!newMessage.trim() || !selectedConversation) return;

    const messageData = {
      sender: currentUser,
      receiver: selectedConversation,
      message: newMessage,
      encrypted: true,
    };

    // Send via socket
    socketRef.current.emit("send_message", messageData);

    setNewMessage("");
    setIsTyping(false);
  };

  const handleTyping = () => {
    if (!selectedConversation) return;

    socketRef.current.emit("is_typing", {
      sender: currentUser,
      receiver: selectedConversation,
      is_typing: true,
    });

    clearTimeout(typingTimeoutRef.current);
    typingTimeoutRef.current = setTimeout(() => {
      socketRef.current.emit("is_typing", {
        sender: currentUser,
        receiver: selectedConversation,
        is_typing: false,
      });
    }, 3000);
  };

  const markMessageSeen = async (messageId: string) => {
    try {
      await fetch(`/chat/messages/${messageId}/mark-seen`, { method: "PUT" });
      socketRef.current.emit("message_seen", {
        sender: currentUser,
        message_id: messageId,
      });
    } catch (error) {
      console.error("Error marking message as seen:", error);
    }
  };

  const isUserOnline = (username: string) => onlineUsers[username];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex">
      {/* Sidebar - Conversations List */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full md:w-80 bg-white border-r border-gray-200 flex flex-col"
      >
        {/* Header */}
        <div className="p-4 border-b border-gray-200">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Messages</h1>
          <div className="relative">
            <Search className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search conversations..."
              className="w-full pl-10 pr-4 py-2 bg-gray-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        </div>

        {/* Conversations List */}
        <div className="flex-1 overflow-y-auto">
          {loading ? (
            <div className="p-4 text-center text-gray-500">Loading conversations...</div>
          ) : conversations.length === 0 ? (
            <div className="p-4 text-center text-gray-500">
              <Plus className="w-12 h-12 mx-auto mb-2 text-gray-300" />
              <p>No conversations yet</p>
              <p className="text-sm">Start a new conversation!</p>
            </div>
          ) : (
            conversations.map(conv => (
              <motion.div
                key={conv.partner_id}
                whileHover={{ backgroundColor: "rgba(99, 102, 241, 0.05)" }}
                onClick={() => setSelectedConversation(conv.partner_id)}
                className={`p-4 border-b border-gray-100 cursor-pointer transition-colors ${
                  selectedConversation === conv.partner_id ? "bg-indigo-50" : "hover:bg-gray-50"
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className="relative flex-shrink-0">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-400 to-purple-400 flex items-center justify-center text-white font-bold">
                      {conv.partner_name.charAt(0).toUpperCase()}
                    </div>
                    {isUserOnline(conv.partner_name) && (
                      <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <p className="font-semibold text-gray-900 truncate">{conv.partner_name}</p>
                      {conv.unread_count > 0 && (
                        <span className="bg-indigo-600 text-white text-xs font-bold px-2 py-1 rounded-full">
                          {conv.unread_count}
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-gray-600 truncate">{conv.last_message}</p>
                    {conv.encrypted && (
                      <div className="flex items-center gap-1 text-xs text-green-600 mt-1">
                        <Lock className="w-3 h-3" />
                        Encrypted
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            ))
          )}
        </div>
      </motion.div>

      {/* Main Chat Area */}
      {selectedConversation ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="flex-1 flex flex-col hidden md:flex bg-white"
        >
          {/* Chat Header */}
          <div className="p-4 border-b border-gray-200 flex items-center justify-between bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center font-bold">
                {selectedConversation.charAt(0).toUpperCase()}
              </div>
              <div>
                <p className="font-semibold">{selectedConversation}</p>
                {isUserOnline(selectedConversation) ? (
                  <p className="text-sm text-indigo-200">Online</p>
                ) : (
                  <p className="text-sm text-indigo-200">Offline</p>
                )}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button className="p-2 hover:bg-white/20 rounded-lg transition-colors">
                <Phone className="w-5 h-5" />
              </button>
              <button className="p-2 hover:bg-white/20 rounded-lg transition-colors">
                <Video className="w-5 h-5" />
              </button>
              <button className="p-2 hover:bg-white/20 rounded-lg transition-colors">
                <MoreVertical className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
            {messages.length === 0 ? (
              <div className="flex items-center justify-center h-full">
                <div className="text-center">
                  <Lock className="w-16 h-16 text-gray-300 mx-auto mb-2" />
                  <p className="text-gray-500">Messages are end-to-end encrypted</p>
                </div>
              </div>
            ) : (
              messages.map((msg, idx) => {
                const isSender = msg.sender === currentUser;
                return (
                  <motion.div
                    key={msg._id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className={`flex ${isSender ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-xs lg:max-w-md px-4 py-3 rounded-lg ${
                        isSender
                          ? "bg-indigo-600 text-white rounded-br-none"
                          : "bg-white text-gray-900 border border-gray-200 rounded-bl-none"
                      }`}
                    >
                      <p className="break-words">{msg.message}</p>
                      <div className={`text-xs mt-1 flex items-center justify-end gap-1 ${
                        isSender ? "text-indigo-200" : "text-gray-500"
                      }`}>
                        <span>{new Date(msg.timestamp).toLocaleTimeString()}</span>
                        {isSender && msg.delivery_status === "seen" && (
                          <span>✓✓</span>
                        )}
                      </div>
                    </div>
                  </motion.div>
                );
              })
            )}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white px-4 py-3 rounded-lg border border-gray-200 rounded-bl-none">
                  <div className="flex gap-2">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-100"></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-200"></div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Message Input */}
          <div className="p-4 border-t border-gray-200 bg-white">
            <div className="flex items-end gap-3">
              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <Paperclip className="w-5 h-5 text-gray-600" />
              </button>
              <div className="flex-1 relative">
                <input
                  type="text"
                  placeholder="Message..."
                  value={newMessage}
                  onChange={(e) => {
                    setNewMessage(e.target.value);
                    handleTyping();
                  }}
                  onKeyPress={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      handleSendMessage();
                    }
                  }}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
                  rows={1}
                />
              </div>
              <button
                onClick={handleSendMessage}
                disabled={!newMessage.trim()}
                className="p-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <Send className="w-5 h-5" />
              </button>
              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <Smile className="w-5 h-5 text-gray-600" />
              </button>
            </div>
            <p className="text-xs text-gray-500 mt-2 flex items-center gap-1">
              <Lock className="w-3 h-3" />
              Messages are end-to-end encrypted
            </p>
          </div>
        </motion.div>
      ) : (
        <div className="flex-1 hidden md:flex items-center justify-center bg-white">
          <div className="text-center">
            <MessageCircle className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500 text-lg">Select a conversation to start messaging</p>
          </div>
        </div>
      )}
    </div>
  );
}

import { MessageCircle } from "lucide-react";
