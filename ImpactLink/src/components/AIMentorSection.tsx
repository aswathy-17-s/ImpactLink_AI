import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef, useState } from "react";
import { MessageCircle, Send, Sparkles } from "lucide-react";
import { Button } from "./ui/button";

const chatMessages = [
  {
    type: "user",
    text: "Give me project ideas",
    delay: 0,
  },
  {
    type: "ai",
    text: "I'd love to help! Based on your interests, here are some impactful sustainability projects: 🌱 Urban composting program, 💧 Water conservation initiative, or 🌞 Community solar panel installation. Which interests you most?",
    delay: 0.5,
  },
  {
    type: "user",
    text: "Find internships",
    delay: 1.5,
  },
  {
    type: "ai",
    text: "Great! I found 12 sustainability internships matching your profile: Environmental Research at GreenTech Labs, Climate Policy at EcoAction, and Renewable Energy Engineering at SolarFuture. Want details on any?",
    delay: 2,
  },
];

const suggestedPrompts = [
  "Give me project ideas",
  "Find internships",
  "How can I earn more eco-points?",
  "Connect me with mentors",
];

export function AIMentorSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [selectedPrompt, setSelectedPrompt] = useState<string | null>(null);

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white/50 backdrop-blur-sm" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl sm:text-5xl mb-4 bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            AI Mentor
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Your personal sustainability guide powered by artificial intelligence
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Chat mockup */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100">
              {/* Chat header */}
              <div className="bg-gradient-to-r from-indigo-500 to-purple-500 px-6 py-4 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-white">AI Mentor</h3>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                    <span className="text-white/80 text-sm">Online</span>
                  </div>
                </div>
              </div>

              {/* Chat messages */}
              <div className="p-6 space-y-4 min-h-[400px] bg-gradient-to-br from-indigo-50/50 to-purple-50/50">
                {chatMessages.map((message, index) => (
                  <ChatBubble
                    key={index}
                    message={message}
                    isInView={isInView}
                  />
                ))}
              </div>

              {/* Chat input */}
              <div className="p-4 bg-white border-t border-gray-100">
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Ask me anything about sustainability..."
                    className="flex-1 px-4 py-3 rounded-full border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  />
                  <Button
                    size="icon"
                    className="rounded-full w-12 h-12 bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600"
                  >
                    <Send className="w-5 h-5" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Floating decoration */}
            <motion.div
              className="absolute -top-6 -right-6 w-24 h-24 bg-gradient-to-br from-indigo-400 to-purple-400 rounded-full blur-2xl opacity-50"
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.5, 0.7, 0.5],
              }}
              transition={{ duration: 3, repeat: Infinity }}
            />
          </motion.div>

          {/* Features */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-6"
          >
            <div>
              <h3 className="text-3xl mb-4">What can AI Mentor help you with?</h3>
              <p className="text-gray-600 text-lg mb-6">
                Get personalized recommendations, find opportunities, and receive guidance on your sustainability journey.
              </p>
            </div>

            <div className="space-y-3">
              <h4 className="font-medium text-gray-700">Try asking:</h4>
              {suggestedPrompts.map((prompt, index) => (
                <motion.div
                  key={prompt}
                  initial={{ opacity: 0, x: 20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.6 + index * 0.1 }}
                  whileHover={{ scale: 1.02, x: 5 }}
                  onClick={() => setSelectedPrompt(prompt)}
                  className={`cursor-pointer p-4 rounded-2xl border-2 transition-all ${
                    selectedPrompt === prompt
                      ? "border-indigo-500 bg-indigo-50"
                      : "border-gray-200 hover:border-indigo-300 bg-white"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <MessageCircle className="w-5 h-5 text-indigo-500" />
                    <span>{prompt}</span>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: 1 }}
            >
              <Button
                size="lg"
                className="bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 text-white rounded-full px-8 w-full sm:w-auto"
              >
                Start Chatting
                <Sparkles className="ml-2 w-5 h-5" />
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ChatBubble({
  message,
  isInView,
}: {
  message: typeof chatMessages[0];
  isInView: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.8 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.4, delay: message.delay }}
      className={`flex ${message.type === "user" ? "justify-end" : "justify-start"}`}
    >
      <div
        className={`max-w-[80%] px-4 py-3 rounded-2xl ${
          message.type === "user"
            ? "bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-br-sm"
            : "bg-white text-gray-800 rounded-bl-sm shadow-md"
        }`}
      >
        {message.type === "ai" && (
          <div className="flex items-center gap-2 mb-1">
            <Sparkles className="w-4 h-4 text-indigo-500" />
            <span className="text-xs text-gray-500">AI Mentor</span>
          </div>
        )}
        <p className="text-sm sm:text-base">{message.text}</p>
      </div>
    </motion.div>
  );
}
