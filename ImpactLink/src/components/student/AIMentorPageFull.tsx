import { motion } from "motion/react";
import { useState, useRef, useEffect } from "react";
import { Send, Sparkles, Lightbulb, Target, TrendingUp, Info } from "lucide-react";
import { Button } from "../ui/button";
import { moderateContent, reportToxicContent } from "../../services/contentModeration";
import { toast } from "sonner@2.0.3";

const suggestions = [
  { icon: Target, text: "Help me find eco-projects", gradient: "from-green-500 to-emerald-500" },
  { icon: Lightbulb, text: "Career advice for sustainability", gradient: "from-purple-500 to-pink-500" },
  { icon: TrendingUp, text: "How to increase my eco-points?", gradient: "from-blue-500 to-cyan-500" },
];

const INITIAL_MESSAGE = {
  id: 1,
  sender: "ai",
  message: "Namaste! I'm your ImpactLink AI Mentor. I'm here to guide you on your sustainability journey. Whether you want to start a project, find collaborators, or understand environmental impact, I've got you covered. How can I assist you today?",
};

// Advanced Mock Response System
const getMockResponse = (input: string): string => {
  const query = input.toLowerCase();
  
  if (query.includes("hello") || query.includes("hi") || query.includes("hey")) {
    return "Hello there! Ready to make some positive impact today? What's on your mind?";
  }
  
  if (query.includes("project") || query.includes("start")) {
    return "Starting an eco-project is a great step! I recommend checking out our 'Water Conservation' or 'Urban Gardening' templates in the Projects section. Do you have a specific area of interest, like renewable energy or waste management?";
  }
  
  if (query.includes("points") || query.includes("score") || query.includes("leaderboard")) {
    return "You can earn eco-points by completing projects, attending events, and being an active community member. Currently, Hana is leading the leaderboard! Want me to suggest some quick tasks to boost your score?";
  }

  if (query.includes("career") || query.includes("job") || query.includes("work")) {
    return "Sustainability careers are booming! In India, companies like Tata Power and ReNew are always looking for environmental engineers and sustainability consultants. I can help you tailor your profile to stand out.";
  }

  if (query.includes("exchange") || query.includes("buy") || query.includes("sell")) {
    return "Our Academic Marketplace is the best place for that. You can find used textbooks from seniors like Aswathy or lab equipment at great prices. It reduces waste and saves money!";
  }

  if (query.includes("group") || query.includes("event") || query.includes("team")) {
    return "Great timing! We just added a new 'Group Formation' feature in the Events section. You can now form teams for upcoming eco-summits or hackathons directly from the event details.";
  }

  return "That's an interesting point! As your AI Mentor, I suggest focusing on small, consistent actions. For example, have you checked out the local clean-up event happening this weekend? It's a great way to meet like-minded change-makers like Arjun and Krish.";
};

export function AIMentorPageFull() {
  const [messages, setMessages] = useState([INITIAL_MESSAGE]);
  const [inputMessage, setInputMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSendMessage = async (textOverride?: string) => {
    const messageToSend = textOverride || inputMessage;
    if (!messageToSend.trim()) return;

    // Check for toxic content
    const moderation = moderateContent(messageToSend);
    
    if (moderation.isToxic) {
      reportToxicContent(
        "current-user-id",
        "aswathy",
        messageToSend,
        moderation.detectedWords,
        "ai-mentor"
      );
      toast.error("Message blocked due to community guidelines.");
      setInputMessage("");
      return;
    }

    const userMessage = {
      id: Date.now(),
      sender: "user",
      message: messageToSend,
    };
    
    setMessages((prev) => [...prev, userMessage]);
    setInputMessage("");
    setIsLoading(true);

    // Simulate AI thinking time
    setTimeout(() => {
      const response = getMockResponse(messageToSend);
      const aiResponse = {
        id: Date.now() + 1,
        sender: "ai",
        message: response,
      };
      setMessages((prev) => [...prev, aiResponse]);
      setIsLoading(false);
    }, 1200);
  };

  const handleSuggestionClick = (text: string) => {
    handleSendMessage(text);
  };

  return (
    <div className="p-8 h-[calc(100vh-20px)] flex flex-col dark:bg-gray-900">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-3xl mb-2 flex items-center gap-2 dark:text-white font-bold">
            <Sparkles className="w-8 h-8 text-purple-500" />
            Impact AI Mentor
          </h1>
          <p className="text-gray-600 dark:text-gray-400">Personalized guidance for your eco-journey • 24/7 Available</p>
        </div>
        <div className="flex items-center gap-2 text-sm text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/20 px-4 py-2 rounded-full">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
          AI System Ready
        </div>
      </div>

      {/* Suggestions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {suggestions.map((suggestion, index) => (
          <motion.button
            key={index}
            onClick={() => handleSuggestionClick(suggestion.text)}
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            className={`p-4 rounded-2xl bg-gradient-to-br ${suggestion.gradient} text-white shadow-lg hover:shadow-xl transition-all text-left group`}
          >
            <suggestion.icon className="w-6 h-6 mb-2 group-hover:scale-110 transition-transform" />
            <p className="font-medium">{suggestion.text}</p>
          </motion.button>
        ))}
      </div>

      {/* Chat Container */}
      <div className="flex-1 bg-white dark:bg-gray-800 rounded-3xl shadow-xl flex flex-col overflow-hidden border border-gray-100 dark:border-gray-700">
        {/* Messages */}
        <div 
          ref={scrollRef}
          className="flex-1 overflow-y-auto p-6 space-y-6 scroll-smooth"
        >
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
            >
              <div className={`flex items-start gap-3 max-w-[80%] ${msg.sender === "user" ? "flex-row-reverse" : "flex-row"}`}>
                <div className={`w-10 h-10 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-md ${
                  msg.sender === "ai" 
                    ? "bg-gradient-to-br from-purple-500 to-pink-500" 
                    : "bg-gradient-to-br from-green-500 to-emerald-500"
                }`}>
                  {msg.sender === "ai" ? (
                    <Sparkles className="w-5 h-5 text-white" />
                  ) : (
                    <span className="text-white text-xs font-bold">AS</span>
                  )}
                </div>
                <div
                  className={`rounded-2xl p-4 shadow-sm ${
                    msg.sender === "user"
                      ? "bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-tr-none"
                      : "bg-gray-50 dark:bg-gray-700/50 text-gray-800 dark:text-gray-200 rounded-tl-none border border-gray-100 dark:border-gray-600"
                  }`}
                >
                  <p className="whitespace-pre-line leading-relaxed">{msg.message}</p>
                </div>
              </div>
            </motion.div>
          ))}
          
          {/* Loading indicator */}
          {isLoading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex justify-start"
            >
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center shadow-md">
                  <Sparkles className="w-5 h-5 text-white animate-spin" />
                </div>
                <div className="bg-gray-50 dark:bg-gray-700/50 rounded-2xl p-4 rounded-tl-none border border-gray-100 dark:border-gray-600">
                  <div className="flex gap-1.5">
                    <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }}></div>
                    <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }}></div>
                    <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }}></div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </div>

        {/* Input */}
        <div className="p-6 bg-gray-50/50 dark:bg-gray-800/50 border-t border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-3 relative">
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && !isLoading && handleSendMessage()}
              placeholder="Ask me about water conservation, eco-points, or group formation..."
              disabled={isLoading}
              className="flex-1 pl-6 pr-14 py-4 rounded-2xl border border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all disabled:opacity-50 shadow-inner"
            />
            <Button
              onClick={() => handleSendMessage()}
              disabled={!inputMessage.trim() || isLoading}
              className="absolute right-2 p-3 h-auto rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 disabled:opacity-50 transition-all shadow-lg"
            >
              <Send className="w-5 h-5" />
            </Button>
          </div>
          <div className="flex items-center justify-center gap-4 mt-4">
            <p className="text-[10px] text-gray-400 flex items-center gap-1 uppercase tracking-widest font-bold">
              <Info className="w-3 h-3" />
              ImpactLink AI • Version 2.0
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}