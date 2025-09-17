import React, { useState } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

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

interface LoginProps {
  onBack: () => void;
  onLogin: (role: string, user: User) => void;
}

const Login: React.FC<LoginProps> = ({ onBack, onLogin }) => {
  const [selectedRole, setSelectedRole] = useState("newuser");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isRegistering, setIsRegistering] = useState(false);

  const accentColor = "#047857"; // Emerald-700
  const mutedText = "#6B7280";   // Gray-500

  const roles = [
    { label: "Organization Portal", description: "Access mental health analytics and tools", role: "organization" },
    { label: "Manager Dashboard", description: "Monitor team wellness and manage interventions", role: "manager" },
    { label: "Employee Hub", description: "Personal wellness journey with AI support", role: "employee" },
    { label: "New User Onboarding", description: "Start your wellness journey", role: "newuser" },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isRegistering) {
      // For now, treat register as login
      const user: User = {
        name: email.split('@')[0],
        email,
        role: selectedRole,
        department: '',
        joinDate: new Date().toISOString().split('T')[0],
        employeeId: '12345',
      };
      onLogin(selectedRole, user);
    } else {
      const user: User = {
        name: email.split('@')[0],
        email,
        role: selectedRole,
        department: '',
        joinDate: new Date().toISOString().split('T')[0],
        employeeId: '12345',
      };
      onLogin(selectedRole, user);
    }
  };

  const handleSupportEmail = () => {
    window.location.href = "mailto:support@diltak.ai";
  };

  const handleForgotPassword = () => {
    alert("Redirecting to forgot password page...");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(to right, #d1fae5, #a7f3d0)",
        padding: "2rem",
        fontFamily: "'Segoe UI', sans-serif",
      }}
    >
      {/* Back Button */}
      <button
        onClick={onBack}
        style={{
          marginBottom: "1.5rem",
          background: "none",
          border: "1px solid #047857",
          padding: "0.4rem 0.75rem",
          borderRadius: "6px",
          color: "#047857",
          cursor: "pointer",
        }}
      >
        ← Back to Home
      </button>

      {/* Title and Description */}
      <h1 style={{ fontSize: "2.2rem", fontWeight: "bold", color: "#065f46", marginBottom: "0.5rem" }}>
        Welcome to <span style={{ color: accentColor }}>Wellness Hub</span>
      </h1>
      <p style={{ fontSize: "1.1rem", color: mutedText, marginBottom: "2rem" }}>
        Your personalized mental health intelligence platform
      </p>

      {/* Role Selection */}
      <div>
        <h3 style={{ fontSize: "1.3rem", fontWeight: "600", marginBottom: "0.5rem" }}>Choose Your Role</h3>
        <p style={{ color: mutedText, fontSize: "0.95rem", marginBottom: "1rem" }}>
          Select your role to get the right experience
        </p>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "1rem",
            marginBottom: "3rem",
          }}
        >
          {roles.map((role) => (
            <div
              key={role.role}
              onClick={() => setSelectedRole(role.role)}
              style={{
                cursor: "pointer",
                border: selectedRole === role.role ? `2px solid ${accentColor}` : "1px solid #D1D5DB",
                padding: "1rem",
                borderRadius: "10px",
                backgroundColor: selectedRole === role.role ? "#ecfdf5" : "#ffffff",
                transition: "all 0.2s ease-in-out",
              }}
            >
              <div style={{ fontSize: "1.05rem", fontWeight: 600 }}>{role.label}</div>
              <div style={{ fontSize: "0.9rem", color: mutedText }}>{role.description}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Login / Register Card */}
      <div style={{ maxWidth: "400px", margin: "0 auto" }}>
        <Card
          style={{
            padding: "1.5rem",
            borderRadius: "12px",
            backgroundColor: "#ffffffcc",
            boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
          }}
        >
          <CardHeader>
            <CardTitle style={{ fontSize: "1.6rem", fontWeight: "600", marginBottom: "0.25rem" }}>
              {isRegistering ? "Create an Account" : `Login as ${selectedRole}`}
            </CardTitle>
            <CardDescription style={{ fontSize: "1rem", color: mutedText }}>
              {isRegistering ? "Join Diltak Wellness Hub" : "Secure login for your role"}
            </CardDescription>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              <Input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                style={{ fontSize: "1rem", padding: "0.75rem" }}
              />
              <Input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                style={{ fontSize: "1rem", padding: "0.75rem" }}
              />

              <Button
                type="submit"
                style={{
                  backgroundColor: accentColor,
                  color: "white",
                  fontWeight: "600",
                  padding: "0.75rem",
                  fontSize: "1rem",
                }}
              >
                {isRegistering ? "Register" : "Login"}
              </Button>

              {/* Links */}
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.9rem" }}>
                <button
                  type="button"
                  onClick={handleForgotPassword}
                  style={{
                    background: "none",
                    border: "none",
                    textDecoration: "underline",
                    color: accentColor,
                    cursor: "pointer",
                  }}
                >
                  Forgot Password?
                </button>
                <button
                  type="button"
                  onClick={() => setIsRegistering(!isRegistering)}
                  style={{
                    background: "none",
                    border: "none",
                    textDecoration: "underline",
                    color: accentColor,
                    cursor: "pointer",
                  }}
                >
                  {isRegistering ? "Back to Login" : "New here? Register"}
                </button>
              </div>

              {/* Support */}
              <Button
                variant="link"
                onClick={handleSupportEmail}
                style={{
                  fontSize: "0.85rem",
                  color: mutedText,
                  marginTop: "-0.25rem",
                  textDecoration: "underline",
                }}
              >
                Need help? Contact Support
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Login;


