import { useState, useEffect } from "react";
import { Lightbulb, BookOpen, Sparkles, Send, MessageSquare, Target, Zap, Award } from "lucide-react";
import { motion } from "motion/react";

interface Recommendation {
  name: string;
  difficulty: string;
  time_commitment: number;
  eco_points: number;
  description: string;
  benefits: string[];
}

interface FAQ {
  question: string;
  answer: string;
  tips: string[];
}

interface Tip {
  tip: string;
  difficulty: string;
  expected_impact: string;
}

export function AIMentorPage() {
  const currentUser = localStorage.getItem("username") || "Anonymous";
  const [profile, setProfile] = useState<any>(null);
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const [faq, setFaq] = useState<FAQ[]>([]);
  const [tips, setTips] = useState<Tip[]>([]);
  const [question, setQuestion] = useState("");
  const [mentorResponse, setMentorResponse] = useState("");
  const [activeTab, setActiveTab] = useState<"recommendations" | "faq" | "ask">("recommendations");
  const [loading, setLoading] = useState(true);
  const [searchFaq, setSearchFaq] = useState("");

  useEffect(() => {
    fetchMentorData();
  }, []);

  const fetchMentorData = async () => {
    try {
      const [profileRes, recsRes, faqRes, tipsRes] = await Promise.all([
        fetch(`/api/mentor/profile/${currentUser}`),
        fetch(`/api/mentor/recommendations/${currentUser}?limit=5`),
        fetch(`/api/mentor/faq/${currentUser}`),
        fetch(`/api/mentor/tips/${currentUser}`),
      ]);

      const profileData = await profileRes.json();
      const recsData = await recsRes.json();
      const faqData = await faqRes.json();
      const tipsData = await tipsRes.json();

      setProfile(profileData);
      setRecommendations(recsData.recommendations);
      setFaq(faqData.faq);
      setTips(tipsData.tips);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching mentor data:", error);
      setLoading(false);
    }
  };

  const handleAskMentor = async () => {
    if (!question.trim()) return;

    try {
      const response = await fetch("/api/mentor/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          user_id: currentUser,
          question: question,
        }),
      });

      const data = await response.json();
      setMentorResponse(data.answer);
      setQuestion("");
    } catch (error) {
      console.error("Error asking mentor:", error);
    }
  };

  const filteredFaq = faq.filter(item =>
    item.question.toLowerCase().includes(searchFaq.toLowerCase()) ||
    item.answer.toLowerCase().includes(searchFaq.toLowerCase())
  );

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty?.toLowerCase()) {
      case "easy":
        return "from-green-400 to-emerald-400";
      case "medium":
        return "from-yellow-400 to-orange-400";
      case "hard":
        return "from-red-400 to-pink-400";
      default:
        return "from-blue-400 to-indigo-400";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <Sparkles className="w-8 h-8 text-amber-500" />
            <h1 className="text-5xl font-bold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
              Eco Mentor AI
            </h1>
            <Sparkles className="w-8 h-8 text-amber-500" />
          </div>
          <p className="text-xl text-gray-600">Personalized guidance for your sustainability journey</p>
        </motion.div>

        {/* Profile Summary */}
        {profile && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="bg-white rounded-xl shadow-lg p-6 mb-8 border-l-4 border-amber-500"
          >
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="flex items-center gap-3">
                <Target className="w-8 h-8 text-amber-500" />
                <div>
                  <p className="text-sm text-gray-600">Eco Level</p>
                  <p className="text-lg font-bold text-gray-900 capitalize">{profile.eco_level}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Award className="w-8 h-8 text-green-500" />
                <div>
                  <p className="text-sm text-gray-600">Projects</p>
                  <p className="text-lg font-bold text-gray-900">{profile.completed_projects}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Zap className="w-8 h-8 text-yellow-500" />
                <div>
                  <p className="text-sm text-gray-600">Eco Points</p>
                  <p className="text-lg font-bold text-gray-900">{profile.total_eco_points}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Sparkles className="w-8 h-8 text-purple-500" />
                <div>
                  <p className="text-sm text-gray-600">Interests</p>
                  <p className="text-lg font-bold text-gray-900">{profile.interests?.length || 0}</p>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Tips of the Day */}
        {tips.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-8"
          >
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <Lightbulb className="w-6 h-6 text-amber-500" />
              Today's Tips
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {tips.map((tip, idx) => (
                <div key={idx} className="bg-white rounded-lg shadow-lg p-4 border-t-4 border-amber-400">
                  <p className="font-semibold text-gray-900 mb-2">{tip.tip}</p>
                  <div className="flex items-center justify-between text-xs text-gray-600">
                    <span className="bg-amber-100 text-amber-800 px-2 py-1 rounded">
                      {tip.difficulty}
                    </span>
                    <span className="bg-green-100 text-green-800 px-2 py-1 rounded">
                      {tip.expected_impact}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="bg-white rounded-xl shadow-lg overflow-hidden"
        >
          {/* Tab Navigation */}
          <div className="flex border-b border-gray-200">
            {(["recommendations", "faq", "ask"] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 px-6 py-4 font-semibold transition-all flex items-center justify-center gap-2 ${
                  activeTab === tab
                    ? "bg-amber-600 text-white border-b-4 border-amber-700"
                    : "text-gray-700 hover:bg-gray-50"
                }`}
              >
                {tab === "recommendations" && <Target className="w-5 h-5" />}
                {tab === "faq" && <BookOpen className="w-5 h-5" />}
                {tab === "ask" && <MessageSquare className="w-5 h-5" />}
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="p-8">
            {loading ? (
              <div className="text-center py-12">
                <p className="text-gray-500">Loading...</p>
              </div>
            ) : activeTab === "recommendations" ? (
              <div className="space-y-6">
                <h3 className="text-xl font-bold text-gray-900">Personalized Project Recommendations</h3>
                {recommendations.length === 0 ? (
                  <p className="text-gray-500">No recommendations available yet.</p>
                ) : (
                  recommendations.map((rec, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: idx * 0.1 }}
                      whileHover={{ scale: 1.02 }}
                      className="bg-gradient-to-r from-slate-50 to-slate-100 rounded-lg p-6 border-l-4 border-amber-500"
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h4 className="text-lg font-bold text-gray-900 mb-2">{rec.name}</h4>
                          <p className="text-gray-700">{rec.description}</p>
                        </div>
                        <div className={`bg-gradient-to-br ${getDifficultyColor(rec.difficulty)} text-white px-3 py-1 rounded-full text-sm font-semibold whitespace-nowrap ml-4`}>
                          {rec.difficulty}
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-4 mb-4">
                        <div className="bg-white rounded p-3 text-center">
                          <p className="text-xs text-gray-600 mb-1">Time</p>
                          <p className="font-bold text-gray-900">{rec.time_commitment}h</p>
                        </div>
                        <div className="bg-white rounded p-3 text-center">
                          <p className="text-xs text-gray-600 mb-1">Eco Points</p>
                          <p className="font-bold text-green-600">{rec.eco_points}</p>
                        </div>
                        <div className="bg-white rounded p-3 text-center">
                          <p className="text-xs text-gray-600 mb-1">Benefits</p>
                          <p className="font-bold text-purple-600">{rec.benefits?.length || 0}</p>
                        </div>
                      </div>

                      {rec.benefits && rec.benefits.length > 0 && (
                        <div>
                          <p className="text-sm font-semibold text-gray-900 mb-2">Benefits:</p>
                          <ul className="space-y-1">
                            {rec.benefits.map((benefit, bidx) => (
                              <li key={bidx} className="text-sm text-gray-700 flex items-start gap-2">
                                <span className="text-amber-500 mt-1">✓</span>
                                {benefit}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </motion.div>
                  ))
                )}
              </div>
            ) : activeTab === "faq" ? (
              <div className="space-y-6">
                <div className="mb-6">
                  <input
                    type="text"
                    placeholder="Search FAQ..."
                    value={searchFaq}
                    onChange={(e) => setSearchFaq(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>

                {filteredFaq.length === 0 ? (
                  <p className="text-gray-500">No FAQ items found.</p>
                ) : (
                  filteredFaq.map((item, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: idx * 0.05 }}
                      className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-6 border-l-4 border-indigo-500"
                    >
                      <h4 className="text-lg font-bold text-gray-900 mb-3 flex items-start gap-2">
                        <span className="text-indigo-600 mt-1">Q:</span>
                        {item.question}
                      </h4>
                      <p className="text-gray-700 mb-4 flex items-start gap-2">
                        <span className="text-green-600 mt-1">A:</span>
                        {item.answer}
                      </p>
                      {item.tips && item.tips.length > 0 && (
                        <div className="space-y-2">
                          <p className="text-sm font-semibold text-gray-900">Tips:</p>
                          <ul className="space-y-1">
                            {item.tips.map((tip, tidx) => (
                              <li key={tidx} className="text-sm text-gray-700 flex items-start gap-2">
                                <span className="text-green-500 mt-0.5">•</span>
                                {tip}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </motion.div>
                  ))
                )}
              </div>
            ) : (
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-3">
                    Ask the Eco Mentor
                  </label>
                  <div className="flex gap-3">
                    <input
                      type="text"
                      placeholder="Ask anything about sustainability..."
                      value={question}
                      onChange={(e) => setQuestion(e.target.value)}
                      onKeyPress={(e) => {
                        if (e.key === "Enter") {
                          handleAskMentor();
                        }
                      }}
                      className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                    />
                    <button
                      onClick={handleAskMentor}
                      disabled={!question.trim()}
                      className="bg-amber-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-amber-700 disabled:opacity-50 transition-colors flex items-center gap-2"
                    >
                      <Send className="w-4 h-4" />
                      Ask
                    </button>
                  </div>
                </div>

                {mentorResponse && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-6 border-l-4 border-green-500"
                  >
                    <h4 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
                      <Sparkles className="w-5 h-5 text-green-600" />
                      Mentor's Response
                    </h4>
                    <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
                      {mentorResponse}
                    </p>
                  </motion.div>
                )}
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
