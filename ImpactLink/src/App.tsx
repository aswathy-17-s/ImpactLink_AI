import { useState } from "react";
import { ThemeProvider } from "./contexts/ThemeContext";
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

  return (
    <ThemeProvider>
      {currentView === "landing" && (
        <LandingPage
          onGetStarted={() => setCurrentView("register")}
          onLogin={() => setCurrentView("login")}
        />
      )}

      {currentView === "login" && (
        <LoginPage
          onLogin={handleLogin}
          onBack={() => setCurrentView("landing")}
        />
      )}

      {currentView === "register" && (
        <RegisterPage
          onRegister={() => handleLogin("student")}
          onBack={() => setCurrentView("landing")}
        />
      )}

      {currentView === "dashboard" && userRole === "student" && (
        <StudentDashboard onLogout={handleLogout} />
      )}

      {currentView === "dashboard" && userRole === "admin" && (
        <AdminDashboard onLogout={handleLogout} />
      )}
    </ThemeProvider>
  );
}