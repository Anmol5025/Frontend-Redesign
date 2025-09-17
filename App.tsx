import { useState } from "react";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Features } from "./components/Features";
import { About } from "./components/About";
import { Testimonials } from "./components/Testimonials";
import { FAQ } from "./components/FAQ";
import { CTABanner } from "./components/CTABanner";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import Login from "./components/Login";
import { EmployeeDashboard } from "./components/EmployeeDashboard";
import { ManagerDashboard } from "./components/ManagerDashboard";
import { OrganizationDashboard } from "./components/OrganizationDashboard";
import { NewUserDashboard } from "./components/NewUserDashboard";
import { Toaster } from "./components/ui/sonner";
import { motion } from "framer-motion";


interface User {
  name: string;
  email: string;
  role: string;
  department: string;
  joinDate: string;
  employeeId: string;
  title?: string;
  organization?: string;
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<"home" | "login" | "dashboard">("home");
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  const handleLogin = (role: string, user: User) => {
    setCurrentUser(user);
    setCurrentPage("dashboard");
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentPage("home");
  };

  if (currentPage === "login") {
    return (
      <>
        <Login
          onBack={() => setCurrentPage("home")} 
          onLogin={handleLogin}
        />
        <Toaster />
      </>
    );
  }

  if (currentPage === "dashboard" && currentUser) {
    if (currentUser.role === "organization") {
      return (
        <>
          <OrganizationDashboard 
            user={currentUser} 
            onLogout={handleLogout}
          />
          <Toaster />
        </>
      );
    } else if (currentUser.role === "manager") {
      return (
        <>
          <ManagerDashboard 
            user={currentUser} 
            onLogout={handleLogout}
          />
          <Toaster />
        </>
      );
    } else if (currentUser.role === "newuser") {
      return (
        <>
          <NewUserDashboard 
            user={currentUser} 
            onLogout={handleLogout}
          />
          <Toaster />
        </>
      );
    } else {
      return (
        <>
          <EmployeeDashboard 
            user={currentUser} 
            onLogout={handleLogout}
          />
          <Toaster />
        </>
      );
    }
  }

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "hsl(0, 0%, 100%)", position: "relative" }}>
      {/* Premium luxury floating elements */}
      <div style={{ position: "fixed", inset: 0, pointerEvents: "none", overflow: "hidden" }}>
        <motion.div
          style={{
            position: "absolute",
            top: "25%",
            left: "25%",
            width: "8rem",
            height: "8rem",
            borderRadius: "9999px",
            background: "linear-gradient(to right, rgba(255, 215, 0, 0.1), rgba(80, 200, 120, 0.1))",
            filter: "blur(48px)"
          }}
          animate={{
            scale: [1, 1.2, 1],
            x: [0, 20, 0],
            y: [0, -15, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          style={{
            position: "absolute",
            top: "75%",
            right: "25%",
            width: "6rem",
            height: "6rem",
            borderRadius: "9999px",
            background: "linear-gradient(to left, rgba(205, 127, 50, 0.15), rgba(229, 228, 226, 0.1))",
            filter: "blur(32px)"
          }}
          animate={{
            scale: [1, 0.8, 1],
            x: [0, -25, 0],
            y: [0, 20, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 3
          }}
        />
        <motion.div
          style={{
            position: "absolute",
            top: "50%",
            right: "16.6667%",
            width: "4rem",
            height: "4rem",
            borderRadius: "9999px",
            background: "linear-gradient(to bottom right, rgba(80, 200, 120, 0.2), rgba(0, 123, 255, 0.1))",
            filter: "blur(24px)"
          }}
          animate={{
            rotate: 360,
            scale: [1, 1.3, 1],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear"
          }}
        />
      </div>
      
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        style={{ position: "relative", zIndex: 10 }}
      >
        <Header onLoginClick={() => setCurrentPage("login")} />
        <main>
          <Hero onLoginClick={() => setCurrentPage("login")} />
          <Features />
          <About />
          <Testimonials />
          <FAQ />
          <CTABanner />
          <Contact />
        </main>
        <Footer />
        <Toaster />
      </motion.div>
    </div>
  );
}