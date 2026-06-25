import { useState, useEffect } from "react";
import { Edit2, Save, X, User, Mail, MapPin, Award, Zap, Trophy, Settings, Heart, Share2, Users } from "lucide-react";
import { motion } from "motion/react";

interface UserProfile {
  _id: string;
  username: string;
  email: string;
  bio?: string;
  avatar?: string;
  eco_points?: number;
  projects_completed?: number;
  followers?: number;
  following?: number;
  interests?: string[];
  location?: string;
  joined_date?: string;
}

export function ProfilePage() {
  const currentUser = localStorage.getItem("username") || "Anonymous";
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState<UserProfile | null>(null);
  const [achievements, setAchievements] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<"overview" | "projects" | "achievements" | "settings">("overview");

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      // Fetch user profile
      const userRes = await fetch(`/api/social/user/${currentUser}`);
      const userData = await userRes.json();
      setProfile(userData);
      setEditForm(userData);

      // Fetch achievements
      const achRes = await fetch(`/api/leaderboard/achievements/${currentUser}`);
      const achData = await achRes.json();
      setAchievements(achData.achievements);

      setLoading(false);
    } catch (error) {
      console.error("Error fetching profile:", error);
      setLoading(false);
    }
  };

  const handleEditChange = (field: string, value: string) => {
    setEditForm(prev => prev ? { ...prev, [field]: value } : null);
  };

  const handleSaveProfile = async () => {
    if (!editForm) return;

    try {
      await fetch(`/api/social/user/${currentUser}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          bio: editForm.bio,
          location: editForm.location,
          interests: editForm.interests,
        }),
      });

      setProfile(editForm);
      setIsEditing(false);
    } catch (error) {
      console.error("Error updating profile:", error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center">
        <p className="text-gray-500 text-lg">Loading profile...</p>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center">
        <p className="text-gray-500 text-lg">Profile not found</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Cover & Avatar Section */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-xl shadow-lg overflow-hidden mb-8"
        >
          {/* Cover Image */}
          <div className="h-40 bg-gradient-to-r from-indigo-600 to-purple-600"></div>

          {/* Profile Info */}
          <div className="px-8 pb-8">
            <div className="flex flex-col md:flex-row md:items-end gap-6 -mt-20 mb-8">
              {/* Avatar */}
              <div className="w-32 h-32 rounded-full bg-gradient-to-br from-indigo-400 to-purple-400 flex items-center justify-center text-white text-5xl font-bold border-4 border-white shadow-lg flex-shrink-0">
                {profile.username.charAt(0).toUpperCase()}
              </div>

              {/* User Info */}
              <div className="flex-1">
                <h1 className="text-3xl font-bold text-gray-900">{profile.username}</h1>
                <p className="text-gray-600 flex items-center gap-2 mt-1">
                  <Mail className="w-4 h-4" />
                  {profile.email}
                </p>
                {profile.location && (
                  <p className="text-gray-600 flex items-center gap-2 mt-1">
                    <MapPin className="w-4 h-4" />
                    {profile.location}
                  </p>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    if (isEditing) {
                      handleSaveProfile();
                    } else {
                      setIsEditing(true);
                    }
                  }}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg font-semibold transition-colors ${
                    isEditing
                      ? "bg-green-600 text-white hover:bg-green-700"
                      : "bg-indigo-600 text-white hover:bg-indigo-700"
                  }`}
                >
                  {isEditing ? <Save className="w-5 h-5" /> : <Edit2 className="w-5 h-5" />}
                  {isEditing ? "Save" : "Edit"}
                </button>
                {isEditing && (
                  <button
                    onClick={() => {
                      setIsEditing(false);
                      setEditForm(profile);
                    }}
                    className="flex items-center gap-2 px-4 py-2 bg-gray-300 text-gray-900 rounded-lg font-semibold hover:bg-gray-400 transition-colors"
                  >
                    <X className="w-5 h-5" />
                    Cancel
                  </button>
                )}
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg p-4 border border-green-200">
                <div className="flex items-center gap-2 mb-2">
                  <Zap className="w-5 h-5 text-green-600" />
                  <span className="text-sm text-gray-600">Eco Points</span>
                </div>
                <p className="text-2xl font-bold text-green-600">{profile.eco_points || 0}</p>
              </div>
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg p-4 border border-blue-200">
                <div className="flex items-center gap-2 mb-2">
                  <Trophy className="w-5 h-5 text-blue-600" />
                  <span className="text-sm text-gray-600">Projects</span>
                </div>
                <p className="text-2xl font-bold text-blue-600">{profile.projects_completed || 0}</p>
              </div>
              <div className="bg-gradient-to-br from-pink-50 to-rose-50 rounded-lg p-4 border border-pink-200">
                <div className="flex items-center gap-2 mb-2">
                  <Heart className="w-5 h-5 text-pink-600" />
                  <span className="text-sm text-gray-600">Followers</span>
                </div>
                <p className="text-2xl font-bold text-pink-600">{profile.followers || 0}</p>
              </div>
              <div className="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-lg p-4 border border-purple-200">
                <div className="flex items-center gap-2 mb-2">
                  <Users className="w-5 h-5 text-purple-600" />
                  <span className="text-sm text-gray-600">Following</span>
                </div>
                <p className="text-2xl font-bold text-purple-600">{profile.following || 0}</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="bg-white rounded-xl shadow-lg overflow-hidden"
        >
          {/* Tab Navigation */}
          <div className="flex border-b border-gray-200 overflow-x-auto">
            {(["overview", "projects", "achievements", "settings"] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-4 font-semibold whitespace-nowrap transition-all ${
                  activeTab === tab
                    ? "bg-indigo-600 text-white border-b-4 border-indigo-700"
                    : "text-gray-700 hover:bg-gray-50"
                }`}
              >
                {tab === "overview" && "Overview"}
                {tab === "projects" && "Projects"}
                {tab === "achievements" && "Achievements"}
                {tab === "settings" && "Settings"}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="p-8">
            {activeTab === "overview" && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                {isEditing ? (
                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-900 mb-2">Bio</label>
                      <textarea
                        value={editForm?.bio || ""}
                        onChange={(e) => handleEditChange("bio", e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
                        rows={4}
                        placeholder="Tell us about yourself..."
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-900 mb-2">Location</label>
                      <input
                        type="text"
                        value={editForm?.location || ""}
                        onChange={(e) => handleEditChange("location", e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        placeholder="Your location"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-900 mb-2">Interests</label>
                      <input
                        type="text"
                        value={(editForm?.interests || []).join(", ")}
                        onChange={(e) => handleEditChange("interests", e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        placeholder="Separate with commas (e.g., recycling, solar energy, gardening)"
                      />
                    </div>
                  </div>
                ) : (
                  <div>
                    {profile.bio ? (
                      <div className="mb-6">
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">About</h3>
                        <p className="text-gray-700 leading-relaxed">{profile.bio}</p>
                      </div>
                    ) : (
                      <p className="text-gray-500 italic mb-6">No bio yet</p>
                    )}

                    {profile.interests && profile.interests.length > 0 && (
                      <div className="mb-6">
                        <h3 className="text-lg font-semibold text-gray-900 mb-3">Interests</h3>
                        <div className="flex flex-wrap gap-2">
                          {profile.interests.map((interest, idx) => (
                            <span
                              key={idx}
                              className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-sm font-semibold"
                            >
                              {interest}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {profile.joined_date && (
                      <div className="text-sm text-gray-600">
                        Joined {new Date(profile.joined_date).toLocaleDateString()}
                      </div>
                    )}
                  </div>
                )}
              </motion.div>
            )}

            {activeTab === "projects" && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
                className="text-center py-12"
              >
                <Trophy className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500 text-lg mb-2">No projects yet</p>
                <p className="text-gray-400">Start contributing to eco-friendly projects!</p>
              </motion.div>
            )}

            {activeTab === "achievements" && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              >
                {achievements.length === 0 ? (
                  <div className="text-center py-12">
                    <Award className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <p className="text-gray-500 text-lg">No achievements yet</p>
                    <p className="text-gray-400">Complete projects to earn achievements!</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {achievements.map((achievement, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.3, delay: idx * 0.1 }}
                        whileHover={{ scale: 1.05 }}
                        className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-lg p-6 border-2 border-amber-200 text-center"
                      >
                        <div className="text-5xl mb-3">{achievement.icon}</div>
                        <h4 className="font-bold text-gray-900 mb-2">{achievement.name}</h4>
                        <p className="text-sm text-gray-600 mb-3">{achievement.description}</p>
                        {achievement.unlocked_at && (
                          <p className="text-xs text-gray-500">
                            Unlocked {new Date(achievement.unlocked_at).toLocaleDateString()}
                          </p>
                        )}
                      </motion.div>
                    ))}
                  </div>
                )}
              </motion.div>
            )}

            {activeTab === "settings" && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <div className="border-b border-gray-200 pb-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                    <Settings className="w-5 h-5" />
                    Privacy
                  </h3>
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input type="checkbox" defaultChecked className="w-5 h-5 rounded" />
                    <span className="text-gray-700">Show profile to other users</span>
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer mt-3">
                    <input type="checkbox" defaultChecked className="w-5 h-5 rounded" />
                    <span className="text-gray-700">Allow others to message me</span>
                  </label>
                </div>

                <div className="border-b border-gray-200 pb-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Notifications</h3>
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input type="checkbox" defaultChecked className="w-5 h-5 rounded" />
                    <span className="text-gray-700">Email notifications for projects</span>
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer mt-3">
                    <input type="checkbox" defaultChecked className="w-5 h-5 rounded" />
                    <span className="text-gray-700">Weekly digest</span>
                  </label>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Account</h3>
                  <button className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors">
                    Logout
                  </button>
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
