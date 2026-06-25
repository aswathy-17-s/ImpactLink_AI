import { useState } from "react";
import { Sidebar } from "./Sidebar";
import { FeedPage } from "./FeedPage";
import { ChatPage } from "./ChatPage";
import { ProjectsPageFull } from "./ProjectsPageFull";
import { ExchangesPageFull } from "./ExchangesPageFull";
import { EventsPageFull } from "./EventsPageFull";
import { AIMentorPageFull } from "./AIMentorPageFull";
import { CommunityPageFull } from "./CommunityPageFull";
import { LeaderboardPageFull } from "./LeaderboardPageFull";
import { ProfilePage } from "./ProfilePage";

export type StudentPage = 
  | "feed" 
  | "chat" 
  | "projects" 
  | "exchanges" 
  | "events" 
  | "mentor" 
  | "community" 
  | "leaderboard"
  | "profile";

interface StudentDashboardProps {
  onLogout: () => void;
}

export function StudentDashboard({ onLogout }: StudentDashboardProps) {
  const [currentPage, setCurrentPage] = useState<StudentPage>("feed");

  const renderPage = () => {
    switch (currentPage) {
      case "feed":
        return <FeedPage />;
      case "chat":
        return <ChatPage />;
      case "projects":
        return <ProjectsPageFull />;
      case "exchanges":
        return <ExchangesPageFull />;
      case "events":
        return <EventsPageFull />;
      case "mentor":
        return <AIMentorPageFull />;
      case "community":
        return <CommunityPageFull />;
      case "leaderboard":
        return <LeaderboardPageFull />;
      case "profile":
        return <ProfilePage />;
      default:
        return <FeedPage />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
      <Sidebar 
        currentPage={currentPage} 
        onNavigate={setCurrentPage}
        onLogout={onLogout}
      />
      <main className="flex-1 overflow-y-auto">
        {renderPage()}
      </main>
    </div>
  );
}