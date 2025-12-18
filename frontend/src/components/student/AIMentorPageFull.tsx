import { motion } from "motion/react";
import { useState } from "react";
import { Send, Sparkles, Lightbulb, Target, TrendingUp } from "lucide-react";
import { Button } from "../ui/button";

const suggestions = [
  { icon: Target, text: "Help me find eco-projects", gradient: "from-green-500 to-emerald-500" },
  { icon: Lightbulb, text: "Career advice for sustainability", gradient: "from-purple-500 to-pink-500" },
  { icon: TrendingUp, text: "How to increase my eco-points?", gradient: "from-blue-500 to-cyan-500" },
];

const chatHistory = [
  {
    id: 1,
    sender: "ai",
    message: "Hello! I'm your AI Mentor. How can I help you today with your sustainability journey?",
  },
  {
    id: 2,
    sender: "user",
    message: "I want to start a community recycling project. Where should I begin?",
  },
  {
    id: 3,
    sender: "ai",
    message: "That's a wonderful initiative! Here's a step-by-step guide to get started:\n\n1. Research local recycling needs\n2. Gather a team of volunteers\n3. Create a collection plan\n4. Partner with local recycling centers\n5. Launch an awareness campaign\n\nWould you like more details on any of these steps?",
  },
];

export function AIMentorPageFull() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState(chatHistory);

  const handleSend = () => {
    if (message.trim()) {
      setMessages([...messages, { id: messages.length + 1, sender: "user", message }]);
      setMessage("");
      
      // Simulate AI response
      setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          {
            id: prev.length + 1,
            sender: "ai",
            message: "I'm here to help! Let me provide you with personalized guidance based on your question.",
          },
        ]);
      }, 1000);
    }
  };

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl mb-2">AI Mentor</h1>
        <p className="text-gray-600">Get personalized guidance for your sustainability journey</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Suggestions panel */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-2xl p-6 shadow-md sticky top-8">
            <h3 className="text-lg mb-4">Quick Suggestions</h3>
            <div className="space-y-3">
              {suggestions.map((suggestion, index) => (
                <motion.button
                  key={index}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setMessage(suggestion.text)}
                  className={`w-full p-4 rounded-xl bg-gradient-to-r ${suggestion.gradient} text-white text-left flex items-start gap-3`}
                >
                  <suggestion.icon className="w-5 h-5 flex-shrink-0 mt-0.5" />
                  <span className="text-sm">{suggestion.text}</span>
                </motion.button>
              ))}
            </div>

            <div className="mt-6 p-4 bg-purple-50 rounded-xl">
              <div className="flex items-center gap-2 mb-2">
                <Sparkles className="w-5 h-5 text-purple-600" />
                <span className="font-medium text-purple-900">AI Powered</span>
              </div>
              <p className="text-sm text-purple-700">
                Get instant advice on projects, career paths, and eco-initiatives
              </p>
            </div>
          </div>
        </div>

        {/* Chat area */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-2xl shadow-md flex flex-col h-[calc(100vh-250px)]">
            {/* Chat header */}
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg">AI Mentor</h3>
                  <p className="text-sm text-gray-500">Always here to help</p>
                </div>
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
                  className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div className="max-w-[80%]">
                    {msg.sender === "ai" && (
                      <div className="flex items-start gap-2 mb-2">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center flex-shrink-0">
                          <Sparkles className="w-4 h-4 text-white" />
                        </div>
                        <div
                          className="bg-white rounded-2xl rounded-tl-sm px-4 py-3 shadow-sm"
                        >
                          <p className="text-sm whitespace-pre-line">{msg.message}</p>
                        </div>
                      </div>
                    )}
                    {msg.sender === "user" && (
                      <div
                        className="bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-2xl rounded-tr-sm px-4 py-3"
                      >
                        <p className="text-sm">{msg.message}</p>
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Input */}
            <div className="p-4 border-t border-gray-200">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleSend()}
                  placeholder="Ask me anything about sustainability..."
                  className="flex-1 px-4 py-3 rounded-full bg-gray-100 focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
                <Button
                  onClick={handleSend}
                  disabled={!message.trim()}
                  className={`rounded-full px-6 ${
                    message.trim()
                      ? "bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
                      : "bg-gray-300"
                  }`}
                >
                  <Send className="w-5 h-5" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
