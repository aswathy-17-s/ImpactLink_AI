import { useState } from "react";
import { LandingPage } from "./components/landing/LandingPage";
import { LoginPage } from "./components/auth/LoginPage";
import { RegisterPage } from "./components/auth/RegisterPage";
import { StudentDashboard } from "./components/student/StudentDashboard";
import { AdminDashboard } from "./components/admin/AdminDashboard";

type AppView = "landing" | "login" | "register" | "dashboard";
type UserRole = "student" | "admin" | null;

export default function App() {
  const [currentView, setCurrentView] = useState<AppView>("landing");
  const [userRole, setUserRole] = useState<UserRole>(null);

  const handleLogin = (role: "student" | "admin") => {
    setUserRole(role);
    setCurrentView("dashboard");
  };

  const handleLogout = () => {
    setUserRole(null);
    setCurrentView("landing");
  };

  if (currentView === "landing") {
    return (
      <LandingPage
        onGetStarted={() => setCurrentView("register")}
        onLogin={() => setCurrentView("login")}
      />
    );
  }

  if (currentView === "login") {
    return (
      <LoginPage
        onLogin={handleLogin}
        onSwitchToRegister={() => setCurrentView("register")}
      />
    );
  }

  if (currentView === "register") {
    return (
      <RegisterPage
        onRegister={handleLogin}
        onSwitchToLogin={() => setCurrentView("login")}
      />
    );
  }

  if (userRole === "admin") {
    return <AdminDashboard onLogout={handleLogout} />;
  }

  return <StudentDashboard onLogout={handleLogout} />;
}