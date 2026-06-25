// Sample users with Indian names
export const sampleUsers = [
  {
    id: 1,
    name: "Hana",
    email: "hana@impactlink.ai",
    avatar: "H",
    points: 12840,
    projects: 15,
    exchanges: 12,
    gradient: "from-pink-500 to-rose-500"
  },
  {
    id: 2,
    name: "Aswathy",
    email: "aswathy@impactlink.ai",
    avatar: "A",
    points: 11250,
    projects: 12,
    exchanges: 10,
    gradient: "from-purple-500 to-indigo-500"
  },
  {
    id: 3,
    name: "Heera",
    email: "heera@impactlink.ai",
    avatar: "H",
    points: 10890,
    projects: 14,
    exchanges: 9,
    gradient: "from-green-500 to-emerald-500"
  },
  {
    id: 4,
    name: "Dhanalakshmi",
    email: "dhanalakshmi@impactlink.ai",
    avatar: "D",
    points: 9750,
    projects: 11,
    exchanges: 8,
    gradient: "from-orange-500 to-pink-500"
  },
  {
    id: 5,
    name: "Arav",
    email: "arav@impactlink.ai",
    avatar: "A",
    points: 8920,
    projects: 10,
    exchanges: 7,
    gradient: "from-blue-500 to-cyan-500"
  },
  {
    id: 6,
    name: "Arjun",
    email: "arjun@impactlink.ai",
    avatar: "A",
    points: 8340,
    projects: 9,
    exchanges: 6,
    gradient: "from-teal-500 to-green-500"
  },
  {
    id: 7,
    name: "Krish",
    email: "krish@impactlink.ai",
    avatar: "K",
    points: 7890,
    projects: 8,
    exchanges: 5,
    gradient: "from-violet-500 to-purple-500"
  }
];

// Projects data
export const projects = [
  {
    id: 1,
    title: "Urban Garden Initiative",
    leader: "Hana",
    leaderId: 1,
    description: "Transform city spaces into green oases. Help us plant 1000+ trees across urban areas.",
    ecoPoints: 2500,
    participants: 45,
    progress: 75,
    status: "Active",
    category: "Environment",
    gradient: "from-green-500 to-emerald-500"
  },
  {
    id: 2,
    title: "Clean Ocean Project",
    leader: "Arjun",
    leaderId: 6,
    description: "Join our mission to remove plastic waste from coastal areas and protect marine life.",
    ecoPoints: 3200,
    participants: 89,
    progress: 60,
    status: "Active",
    category: "Ocean",
    gradient: "from-blue-500 to-cyan-500"
  },
  {
    id: 3,
    title: "Solar Panel Workshop",
    leader: "Dhanalakshmi",
    leaderId: 4,
    description: "Learn to install and maintain renewable energy systems in local communities.",
    ecoPoints: 1800,
    participants: 32,
    progress: 45,
    status: "Active",
    category: "Energy",
    gradient: "from-yellow-500 to-orange-500"
  }
];

// Exchanges data
export const exchanges = [
  {
    id: 1,
    user: "Aswathy",
    userId: 2,
    userAvatar: "A",
    offering: "Web Development",
    seeking: "Graphic Design",
    description: "I can build responsive websites and need help with logo design",
    location: "Mumbai, India",
    ecoPoints: 500,
    condition: "Active",
    rating: 5,
  },
  {
    id: 2,
    user: "Heera",
    userId: 3,
    userAvatar: "H",
    offering: "Photography",
    seeking: "Content Writing",
    description: "Professional photography services for blog content writing",
    location: "Bangalore, India",
    ecoPoints: 350,
    condition: "Active",
    rating: 5,
  },
  {
    id: 3,
    user: "Arav",
    userId: 5,
    userAvatar: "A",
    offering: "Marketing",
    seeking: "Video Editing",
    description: "Digital marketing expertise in exchange for video editing skills",
    location: "Delhi, India",
    ecoPoints: 450,
    condition: "Active",
    rating: 4,
  },
  {
    id: 4,
    user: "Krish",
    userId: 7,
    userAvatar: "K",
    offering: "Data Analysis",
    seeking: "UI/UX Design",
    description: "Data analysis and visualization for UI/UX design work",
    location: "Hyderabad, India",
    ecoPoints: 600,
    condition: "Active",
    rating: 5,
  },
];

// Events data
export const events = [
  {
    id: 1,
    title: "Climate Action Summit 2025",
    organizer: "Hana",
    organizerId: 1,
    date: "Jan 20, 2026",
    time: "10:00 AM - 4:00 PM",
    location: "Green Convention Center, Mumbai",
    attendees: 250,
    category: "Conference",
    trending: true,
    gradient: "from-blue-500 to-cyan-500",
    description: "Join leading environmental activists and scientists for a day of discussions on climate action strategies."
  },
  {
    id: 2,
    title: "Community Tree Planting Day",
    organizer: "Arjun",
    organizerId: 6,
    date: "Jan 18, 2026",
    time: "8:00 AM - 12:00 PM",
    location: "Central Park, Bangalore",
    attendees: 120,
    category: "Workshop",
    trending: true,
    gradient: "from-green-500 to-emerald-500",
    description: "Help us plant 500 trees in our local community. Tools and refreshments provided."
  },
  {
    id: 3,
    title: "Renewable Energy Expo",
    organizer: "Dhanalakshmi",
    organizerId: 4,
    date: "Jan 25, 2026",
    time: "9:00 AM - 6:00 PM",
    location: "Tech Innovation Hub, Hyderabad",
    attendees: 180,
    category: "Expo",
    trending: false,
    gradient: "from-yellow-500 to-orange-500",
    description: "Explore the latest in renewable energy technology and sustainable solutions."
  },
  {
    id: 4,
    title: "Zero Waste Workshop",
    organizer: "Aswathy",
    organizerId: 2,
    date: "Jan 22, 2026",
    time: "2:00 PM - 5:00 PM",
    location: "Community Center, Delhi",
    attendees: 75,
    category: "Workshop",
    trending: false,
    gradient: "from-purple-500 to-pink-500",
    description: "Learn practical tips for reducing waste in your daily life and creating a sustainable lifestyle."
  },
];

// Feed posts
export const feedPosts = [
  {
    id: 1,
    type: "project",
    user: "Hana",
    userId: 1,
    userAvatar: "HN",
    time: "2 hours ago",
    content: "Excited to announce our new Urban Garden Initiative! We're transforming city spaces into green oases. Join us in planting 1000+ trees across Mumbai!",
    projectTitle: "Urban Garden Initiative",
    likes: 234,
    comments: 45,
    image: "https://images.unsplash.com/photo-1598512752423-099d75d4865c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1cmJhbiUyMGdhcmRlbiUyMHN1c3RhaW5hYmlsaXR5fGVufDF8fHx8MTc2NzYxNDk3M3ww&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: 2,
    type: "exchange",
    user: "Arjun",
    userId: 2,
    userAvatar: "AR",
    time: "5 hours ago",
    content: "Looking to exchange my graphic design skills for help with sustainable packaging ideas!",
    offering: "Graphic Design",
    seeking: "Sustainable Packaging Knowledge",
    likes: 89,
    comments: 23,
    image: "https://images.unsplash.com/photo-1637681262973-a516e647e826?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZWN5Y2xpbmclMjB3YXN0ZSUyMG1hbmFnZW1lbnR8ZW58MXx8fHwxNzY3NTQ4NzUzfDA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: 3,
    type: "event",
    user: "Dhanalakshmi",
    userId: 3,
    userAvatar: "DL",
    time: "1 day ago",
    content: "Beach cleanup this weekend! Let's remove plastic waste and protect our marine life. All volunteers welcome! 🌊",
    eventTitle: "Coastal Cleanup Drive",
    eventDate: "2026-01-10",
    likes: 456,
    comments: 78,
    image: "https://images.unsplash.com/photo-1618477461853-cf6ed80faba5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvY2VhbiUyMGNsZWFudXAlMjBiZWFjaHxlbnwxfHx8fDE3Njc2MTQ5NzR8MA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: 4,
    type: "general",
    user: "Aswathy",
    userId: 4,
    userAvatar: "AS",
    time: "2 days ago",
    content: "Just completed a solar panel installation workshop! Learned so much about renewable energy systems. The future is bright! ☀️",
    likes: 178,
    comments: 34,
    image: "https://images.unsplash.com/photo-1655300256620-680cb0f1cec3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2xhciUyMHBhbmVsJTIwcmVuZXdhYmxlJTIwZW5lcmd5fGVufDF8fHx8MTc2NzYxNDk3NHww&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: 5,
    type: "general",
    user: "Krish",
    userId: 5,
    userAvatar: "KR",
    time: "3 days ago",
    content: "Amazing community volunteering event today! Together we can make a real difference for our environment. 🌱",
    likes: 312,
    comments: 56,
    image: "https://images.unsplash.com/photo-1758599668125-e154250f24bd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbnZpcm9ubWVudGFsJTIwY29tbXVuaXR5JTIwdm9sdW50ZWVyc3xlbnwxfHx8fDE3Njc2MTQ5NzV8MA&ixlib=rb-4.1.0&q=80&w=1080",
  },
];

// Community discussions
export const discussions = [
  {
    id: 1,
    user: "Hana",
    userId: 1,
    userAvatar: "H",
    time: "2 hours ago",
    title: "Best practices for urban composting?",
    content: "I'm setting up a composting system in my apartment. What are your tips for managing odors and pests in small spaces?",
    category: "Sustainability",
    tags: ["composting", "urban-gardening", "zero-waste"],
    replies: 12,
    upvotes: 24,
    comments: 12,
  },
  {
    id: 2,
    user: "Arjun",
    userId: 6,
    userAvatar: "A",
    time: "5 hours ago",
    title: "Success Story: Beach Cleanup Initiative",
    content: "Our team removed 2 tons of plastic waste from local beaches this month! Here's what we learned and how you can replicate this in your community.",
    category: "Environment",
    tags: ["ocean-cleanup", "community", "success-story"],
    replies: 28,
    upvotes: 95,
    comments: 28,
  },
  {
    id: 3,
    user: "Dhanalakshmi",
    userId: 4,
    userAvatar: "D",
    time: "1 day ago",
    title: "Renewable Energy Solutions for Homes",
    content: "Looking to install solar panels at home. What are the cost-effective options available in India? Would love to hear your experiences!",
    category: "Energy",
    tags: ["solar-energy", "renewable", "home-solutions"],
    replies: 18,
    upvotes: 47,
    comments: 18,
  },
];

// Chat conversations
export const chatConversations = [
  {
    id: 1,
    name: "Hana",
    userId: 1,
    avatar: "H",
    lastMessage: "That sounds great! Let's collaborate",
    time: "2m ago",
    unread: 2,
    online: true,
  },
  {
    id: 2,
    name: "Aswathy",
    userId: 2,
    avatar: "A",
    lastMessage: "I can help with the design!",
    time: "1h ago",
    unread: 0,
    online: true,
  },
  {
    id: 3,
    name: "Arjun",
    userId: 6,
    avatar: "A",
    lastMessage: "Thanks for joining the project!",
    time: "3h ago",
    unread: 1,
    online: false,
  },
  {
    id: 4,
    name: "Dhanalakshmi",
    userId: 4,
    avatar: "D",
    lastMessage: "See you at the event",
    time: "1d ago",
    unread: 0,
    online: false,
  },
];

// Dynamic message generator
export const generateMessages = (conversationId: number) => {
  const messageTemplates = {
    1: [ // Hana
      { id: 1, sender: "Hana", isSelf: false, message: "Hi! I saw your exchange post. I'd love to collaborate!", time: "10:30 AM" },
      { id: 2, sender: "You", isSelf: true, message: "Great! I'm looking for help with graphic design. What's your experience?", time: "10:32 AM" },
      { id: 3, sender: "Hana", isSelf: false, message: "I've been designing for 3 years. I specialize in eco-friendly branding and sustainable design.", time: "10:35 AM" },
      { id: 4, sender: "You", isSelf: true, message: "Perfect! I'm building a website for an environmental NGO. Can we exchange skills?", time: "10:36 AM" },
      { id: 5, sender: "Hana", isSelf: false, message: "That sounds great! Let's collaborate. When are you free to discuss details?", time: "10:38 AM" },
    ],
    2: [ // Aswathy
      { id: 1, sender: "Aswathy", isSelf: false, message: "Hey! I noticed you're working on a sustainability project.", time: "9:15 AM" },
      { id: 2, sender: "You", isSelf: true, message: "Yes! We're creating educational content about zero waste living.", time: "9:20 AM" },
      { id: 3, sender: "Aswathy", isSelf: false, message: "I can help with the design! I've worked on similar projects before.", time: "9:22 AM" },
      { id: 4, sender: "You", isSelf: true, message: "That would be amazing! What kind of design work do you do?", time: "9:25 AM" },
    ],
    3: [ // Arjun
      { id: 1, sender: "Arjun", isSelf: false, message: "Welcome to the Clean Ocean Project!", time: "Yesterday" },
      { id: 2, sender: "You", isSelf: true, message: "Thanks! Excited to contribute to ocean conservation.", time: "Yesterday" },
      { id: 3, sender: "Arjun", isSelf: false, message: "Thanks for joining the project! Our next cleanup is this Saturday at 8 AM.", time: "Yesterday" },
      { id: 4, sender: "You", isSelf: true, message: "Perfect! I'll be there. What should I bring?", time: "Yesterday" },
    ],
    4: [ // Dhanalakshmi
      { id: 1, sender: "Dhanalakshmi", isSelf: false, message: "Hi! Are you coming to the Zero Waste Workshop?", time: "2 days ago" },
      { id: 2, sender: "You", isSelf: true, message: "Yes! I registered yesterday. Looking forward to it!", time: "2 days ago" },
      { id: 3, sender: "Dhanalakshmi", isSelf: false, message: "See you at the event! Bring a reusable container for samples.", time: "2 days ago" },
    ],
  };

  return messageTemplates[conversationId as keyof typeof messageTemplates] || [];
};

// Leaderboard
export const leaderboard = sampleUsers.map((user, index) => ({
  rank: index + 1,
  name: user.name,
  points: user.points,
  projects: user.projects,
  badge: index === 0 ? "🏆" : index === 1 ? "🥈" : index === 2 ? "🥉" : "⭐",
  gradient: user.gradient
}));