import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import { 
  Search, 
  Calendar, 
  MapPin, 
  Clock, 
  Users, 
  Plus, 
  Sparkles, 
  UserPlus, 
  CheckCircle2, 
  X,
  MessageSquare,
  ChevronRight
} from "lucide-react";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { events } from "../../data/sampleData";
import { toast } from "sonner@2.0.3";

const categories = ["All", "Conference", "Workshop", "Expo", "Hackathon"];

interface GroupMember {
  id: string;
  name: string;
  avatar: string;
  role: string;
}

interface EventGroup {
  id: string;
  eventId: number;
  members: GroupMember[];
  maxMembers: number;
  status: "open" | "full";
}

const initialGroups: EventGroup[] = [
  {
    id: "g1",
    eventId: 1,
    members: [
      { id: "u1", name: "Aswathy", avatar: "A", role: "Organizer" },
      { id: "u2", name: "Hana", avatar: "H", role: "Contributor" },
    ],
    maxMembers: 4,
    status: "open",
  },
  {
    id: "g2",
    eventId: 2,
    members: [
      { id: "u3", name: "Dhanalakshmi", avatar: "D", role: "Leader" },
    ],
    maxMembers: 3,
    status: "open",
  },
];

export function EventsPageFull() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [showGroupModal, setShowGroupModal] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<any>(null);
  const [groups, setGroups] = useState<EventGroup[]>(initialGroups);

  const filteredEvents = events.filter(
    (event) => {
      const matchesCategory = selectedCategory === "All" || event.category === selectedCategory;
      const matchesSearch = event.title.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    }
  );

  const handleRegister = (eventName: string) => {
    toast.success(`Registered successfully for ${eventName}!`);
  };

  const openGroupForm = (event: any) => {
    setSelectedEvent(event);
    setShowGroupModal(true);
  };

  const joinGroup = (groupId: string) => {
    setGroups(prev => prev.map(g => {
      if (g.id === groupId && g.members.length < g.maxMembers) {
        toast.success("Successfully joined the group!");
        return {
          ...g,
          members: [...g.members, { id: "u-current", name: "aswathy", avatar: "AS", role: "Member" }],
          status: g.members.length + 1 >= g.maxMembers ? "full" : "open"
        };
      }
      return g;
    }));
  };

  const createNewGroup = () => {
    const newGroup: EventGroup = {
      id: `g${Date.now()}`,
      eventId: selectedEvent.id,
      members: [{ id: "u-current", name: "aswathy", avatar: "AS", role: "Organizer" }],
      maxMembers: 4,
      status: "open"
    };
    setGroups([...groups, newGroup]);
    toast.success("Group created! Other students can now join you.");
  };

  return (
    <div className="p-8 dark:bg-gray-900 min-h-screen">
      {/* Header */}
      <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl font-bold mb-2 dark:text-white bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
            Eco-Events Hub
          </h1>
          <p className="text-gray-600 dark:text-gray-400">Join global sustainability events and form collaborative groups</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="rounded-xl dark:border-gray-700">
            My Bookings
          </Button>
          <Button className="bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 rounded-xl shadow-lg">
            <Plus className="w-5 h-5 mr-2" />
            Create Event
          </Button>
        </div>
      </div>

      {/* Search and Categories */}
      <div className="space-y-6 mb-8">
        <div className="relative max-w-2xl">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search events by title, location or topic..."
            className="w-full pl-12 pr-4 py-4 rounded-2xl border border-gray-200 dark:border-gray-700 dark:bg-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm transition-all"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                selectedCategory === category
                  ? "bg-blue-500 text-white shadow-md scale-105"
                  : "bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-700 hover:border-blue-500"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Events grid */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        {filteredEvents.map((event, index) => (
          <motion.div
            key={event.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            className="group"
          >
            <div className="bg-white dark:bg-gray-800 rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all border border-gray-100 dark:border-gray-700 flex flex-col md:flex-row h-full">
              {/* Event Image/Gradient */}
              <div className={`w-full md:w-48 h-48 md:h-auto bg-gradient-to-br ${event.gradient} relative flex-shrink-0`}>
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-all"></div>
                {event.trending && (
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-white/95 text-blue-600 flex items-center gap-1 shadow-lg border-none">
                      <Sparkles className="w-3 h-3" />
                      Hot
                    </Badge>
                  </div>
                )}
                <div className="absolute bottom-4 left-4 md:hidden">
                  <Badge className="bg-white/95 text-gray-800 border-none shadow-md">
                    {event.category}
                  </Badge>
                </div>
              </div>

              {/* Event Details */}
              <div className="p-6 flex-1 flex flex-col">
                <div className="hidden md:block mb-2">
                  <Badge className="bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-300 border-none">
                    {event.category}
                  </Badge>
                </div>
                <h3 className="text-xl font-bold mb-4 dark:text-white group-hover:text-blue-500 transition-colors">
                  {event.title}
                </h3>

                <div className="grid grid-cols-2 gap-y-3 gap-x-4 mb-6">
                  <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 text-sm">
                    <Calendar className="w-4 h-4 text-blue-500" />
                    <span>{event.date}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 text-sm">
                    <Clock className="w-4 h-4 text-cyan-500" />
                    <span>{event.time}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 text-sm">
                    <MapPin className="w-4 h-4 text-red-500" />
                    <span className="truncate">{event.location}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 text-sm">
                    <Users className="w-4 h-4 text-purple-500" />
                    <span>{event.attendees} going</span>
                  </div>
                </div>

                <div className="mt-auto flex gap-3">
                  <Button 
                    onClick={() => handleRegister(event.title)}
                    className="flex-1 rounded-xl bg-blue-500 hover:bg-blue-600 text-white shadow-lg transition-transform active:scale-95"
                  >
                    Register
                  </Button>
                  <Button 
                    onClick={() => openGroupForm(event)}
                    variant="outline" 
                    className="flex-1 rounded-xl border-blue-200 dark:border-gray-600 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20"
                  >
                    <UserPlus className="w-4 h-4 mr-2" />
                    Form Group
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Group Formation Modal */}
      <AnimatePresence>
        {showGroupModal && selectedEvent && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowGroupModal(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative w-full max-w-2xl bg-white dark:bg-gray-800 rounded-3xl shadow-2xl overflow-hidden border border-gray-100 dark:border-gray-700"
            >
              <div className="p-6 border-b border-gray-100 dark:border-gray-700 flex justify-between items-center bg-gray-50/50 dark:bg-gray-800/50">
                <div>
                  <h2 className="text-2xl font-bold dark:text-white">Groups for {selectedEvent.title}</h2>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Collaborate with fellow attendees</p>
                </div>
                <button 
                  onClick={() => setShowGroupModal(false)}
                  className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors"
                >
                  <X className="w-6 h-6 text-gray-400" />
                </button>
              </div>

              <div className="p-6 max-h-[60vh] overflow-y-auto space-y-4">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="font-semibold text-lg dark:text-white">Active Groups</h3>
                  <Button 
                    size="sm"
                    onClick={createNewGroup}
                    className="bg-green-500 hover:bg-green-600 text-white rounded-xl"
                  >
                    <Plus className="w-4 h-4 mr-1" /> Start New Group
                  </Button>
                </div>

                {groups.filter(g => g.eventId === selectedEvent.id).length === 0 ? (
                  <div className="text-center py-12 border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-3xl">
                    <Users className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                    <p className="text-gray-500 dark:text-gray-400">No groups formed yet. Be the first to start one!</p>
                  </div>
                ) : (
                  groups
                    .filter(g => g.eventId === selectedEvent.id)
                    .map((group) => (
                      <div 
                        key={group.id} 
                        className="p-5 rounded-2xl border border-gray-100 dark:border-gray-700 bg-gray-50 dark:bg-gray-900/40 flex items-center justify-between group hover:border-blue-300 dark:hover:border-blue-700 transition-all"
                      >
                        <div className="flex items-center gap-4">
                          <div className="flex -space-x-2">
                            {group.members.map((member) => (
                              <div 
                                key={member.id}
                                className="w-10 h-10 rounded-full border-2 border-white dark:border-gray-800 bg-gradient-to-br from-blue-400 to-indigo-500 flex items-center justify-center text-white text-xs font-bold"
                                title={`${member.name} (${member.role})`}
                              >
                                {member.avatar}
                              </div>
                            ))}
                            {[...Array(group.maxMembers - group.members.length)].map((_, i) => (
                              <div 
                                key={i}
                                className="w-10 h-10 rounded-full border-2 border-white dark:border-gray-800 bg-gray-200 dark:bg-gray-700 flex items-center justify-center text-gray-400 text-xs"
                              >
                                <Plus className="w-3 h-3" />
                              </div>
                            ))}
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-bold dark:text-white">
                                {group.members[0].name}'s Team
                              </span>
                              {group.status === "full" && (
                                <Badge className="bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400 text-[10px] h-4">Full</Badge>
                              )}
                            </div>
                            <p className="text-xs text-gray-500 dark:text-gray-400">
                              {group.members.length} / {group.maxMembers} members • {group.maxMembers - group.members.length} spots left
                            </p>
                          </div>
                        </div>
                        <Button
                          disabled={group.status === "full" || group.members.some(m => m.id === "u-current")}
                          onClick={() => joinGroup(group.id)}
                          size="sm"
                          className={`${
                            group.members.some(m => m.id === "u-current")
                              ? "bg-gray-100 text-green-600 cursor-default"
                              : "bg-blue-500 hover:bg-blue-600 text-white"
                          } rounded-xl px-6`}
                        >
                          {group.members.some(m => m.id === "u-current") ? (
                            <div className="flex items-center gap-1">
                              <CheckCircle2 className="w-4 h-4" /> Joined
                            </div>
                          ) : (
                            "Join Group"
                          )}
                        </Button>
                      </div>
                    ))
                )}
              </div>

              <div className="p-6 bg-gray-50 dark:bg-gray-800/80 border-t border-gray-100 dark:border-gray-700">
                <div className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-400">
                  <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                    <MessageSquare className="w-4 h-4 text-blue-600" />
                  </div>
                  <p>A group chat will be created automatically once you join a team.</p>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}