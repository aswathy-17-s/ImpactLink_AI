import { AIMentorPage } from "../pages/AIMentorPage";

export function AIMentorPageFull() {
  return <AIMentorPage />;
}
import { moderateContent, reportToxicContent } from "../../services/contentModeration";
import { ApiKeySettings } from "./ApiKeySettings";

const suggestions = [
  { icon: Target, text: "Help me find eco-projects", gradient: "from-green-500 to-emerald-500" },
  { icon: Lightbulb, text: "Career advice for sustainability", gradient: "from-purple-500 to-pink-500" },
  { icon: TrendingUp, text: "How to increase my eco-points?", gradient: "from-blue-500 to-cyan-500" },
];

const chatHistory = [
  {
    id: 1,
    sender: "ai",
    message: "Hello! I'm your AI Mentor powered by Google Gemini. How can I help you today with your sustainability journey?",
  },
];

export function AIMentorPageFull() {
  const [messages, setMessages] = useState(chatHistory);
  const [inputMessage, setInputMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  const handleSendMessage = async () => {
    if (inputMessage.trim()) {
      // Check for toxic content
      const moderation = moderateContent(inputMessage);
      
      if (moderation.isToxic) {
        // Report toxic content
        reportToxicContent(
          "current-user-id",
          "Arav Kumar",
          inputMessage,
          moderation.detectedWords,
          "ai-mentor"
        );
        
        // Show alert
        alert(`🚨 ${moderation.message}\n\nYour message has been blocked and reported to administrators.`);
        setInputMessage("");
        return;
      }

      const userMessage = {
        id: messages.length + 1,
        sender: "user",
        message: inputMessage,
      };
      
      setMessages((prev) => [...prev, userMessage]);
      setInputMessage("");
      setIsLoading(true);

      try {
        // Get AI response from Gemini
        const aiResponseText = await getAIMentorResponse(inputMessage);
        
        const aiResponse = {
          id: messages.length + 2,
          sender: "ai",
          message: aiResponseText,
        };
        
        setMessages((prev) => [...prev, aiResponse]);
      } catch (error: any) {
        const errorResponse = {
          id: messages.length + 2,
          sender: "ai",
          message: error.message || "Sorry, I'm having trouble connecting right now. Please try again.",
        };
        setMessages((prev) => [...prev, errorResponse]);
      } finally {
        setIsLoading(false);
      }
    }
  };

  const handleSuggestionClick = (text: string) => {
    setInputMessage(text);
  };

  return (
    <div className="p-8 h-[calc(100vh-80px)] flex flex-col dark:bg-gray-900">
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-3xl mb-2 flex items-center gap-2 dark:text-white">
            <Sparkles className="w-8 h-8 text-purple-500" />
            AI Mentor
          </h1>
          <p className="text-gray-600 dark:text-gray-400">Powered by Google Gemini - Get personalized guidance for your sustainability journey</p>
        </div>
        <Button
          onClick={() => setIsSettingsOpen(true)}
          variant="outline"
          className="rounded-xl dark:border-gray-600 dark:text-gray-300"
        >
          <Settings className="w-5 h-5 mr-2" />
          API Settings
        </Button>
      </div>

      {/* Suggestions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {suggestions.map((suggestion, index) => (
          <motion.button
            key={index}
            onClick={() => handleSuggestionClick(suggestion.text)}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={`p-4 rounded-2xl bg-gradient-to-br ${suggestion.gradient} text-white shadow-md hover:shadow-xl transition-all text-left`}
          >
            <suggestion.icon className="w-6 h-6 mb-2" />
            <p className="text-sm">{suggestion.text}</p>
          </motion.button>
        ))}
      </div>

      {/* Chat Container */}
      <div className="flex-1 bg-white dark:bg-gray-800 rounded-2xl shadow-md flex flex-col overflow-hidden">
        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
            >
              <div className="flex items-start gap-3 max-w-[80%]">
                {msg.sender === "ai" && (
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center flex-shrink-0">
                    <Sparkles className="w-5 h-5 text-white" />
                  </div>
                )}
                <div
                  className={`rounded-2xl p-4 ${
                    msg.sender === "user"
                      ? "bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-tr-sm"
                      : "bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-tl-sm"
                  }`}
                >
                  <p className="whitespace-pre-line">{msg.message}</p>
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
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-white animate-pulse" />
                </div>
                <div className="bg-gray-100 dark:bg-gray-700 rounded-2xl p-4 rounded-tl-sm">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-gray-400 dark:bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: "0ms" }}></div>
                    <div className="w-2 h-2 bg-gray-400 dark:bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: "150ms" }}></div>
                    <div className="w-2 h-2 bg-gray-400 dark:bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: "300ms" }}></div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </div>

        {/* Input */}
        <div className="p-6 border-t border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-3">
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && !isLoading && handleSendMessage()}
              placeholder="Ask me anything about sustainability..."
              disabled={isLoading}
              className="flex-1 px-4 py-3 rounded-full border border-gray-200 dark:border-gray-600 dark:bg-gray-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-500 disabled:opacity-50"
            />
            <Button
              onClick={handleSendMessage}
              disabled={!inputMessage.trim() || isLoading}
              className="rounded-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 disabled:opacity-50"
            >
              <Send className="w-5 h-5" />
            </Button>
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-2 text-center">
            💡 Tip: Configure your Gemini API key in settings to enable AI responses
          </p>
        </div>
      </div>

      <ApiKeySettings
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
      />
    </div>
  );
}
