import { Separator } from "./ui/separator";
import { Twitter, Linkedin, Github, Mail } from "lucide-react";
import { toast } from "sonner";

export function Footer() {
  const handleSocialClick = (platform: string) => {
    const urls = {
      twitter: "https://twitter.com/diltakai",
      linkedin: "https://linkedin.com/company/diltak-ai",
      github: "https://github.com/diltak-ai",
      email: "mailto:hello@diltak.ai"
    };

    if (platform === "email") {
      window.open(urls[platform as keyof typeof urls], "_blank");
      toast.success("Email client opened. We typically respond within 24 hours.");
    } else {
      window.open(urls[platform as keyof typeof urls], "_blank");
      toast.info(`Opening ${platform.charAt(0).toUpperCase() + platform.slice(1)} profile`);
    }
  };

  const handleLinkClick = (section: string) => {
    const messages = {
      "white-label": "White-label Documentation: Customizable wellness platform with your organization's branding and domain.",
      "api": "API Documentation: Technical guides for integrating mental health analytics into your existing systems.",
      "integrations": "Integration Guide: Connect with popular enterprise tools, HR systems, and communication platforms.",
      "enterprise": "Enterprise Features: Advanced analytics, organizational insights, and administrative controls for large organizations.",
      "education": "Education Solutions: Specialized mental health analytics designed for universities and educational institutions.",
      "healthcare": "Healthcare Solutions: HIPAA-compliant mental health intelligence for medical and healthcare organizations.",
      "case-studies": "Platform Examples: Learn how organizations use mental health analytics to improve workplace wellness.",
      "privacy": "Privacy & Security: Enterprise-grade data protection with end-to-end encryption and zero-trust architecture.",
      "hipaa": "HIPAA Compliance: Medical-grade security standards ensuring complete privacy for sensitive health data.",
      "privacy-policy": "Privacy Policy: We protect your data with enterprise-grade security and HIPAA compliance standards.",
      "terms": "Terms of Service: Platform usage terms, data handling policies, and service level agreements.",
      "cookies": "Cookie Policy: We use minimal cookies for platform analytics and user experience optimization."
    };

    toast.success(messages[section as keyof typeof messages] || "Platform information available!");
  };

  // ✅ Common button reset style
  const buttonStyle: React.CSSProperties = {
    background: "none",
    border: "none",
    padding: 0,
    margin: 0,
    cursor: "pointer",
    color: "inherit",
    font: "inherit",
    transition: "color 0.15s ease-in-out",
    textAlign: "left"
  };

  // ✅ Common link style
  const linkStyle: React.CSSProperties = {
    textDecoration: "none",
    color: "inherit",
    transition: "color 0.15s ease-in-out"
  };

  return (
    <footer
      style={{
        backgroundColor: "hsl(142.1, 76.2%, 36.3%)",
        color: "hsl(142.1, 76.2%, 85%)"
      }}
    >
      <div
        style={{
          maxWidth: "1280px",
          marginLeft: "auto",
          marginRight: "auto",
          paddingLeft: "1rem",
          paddingRight: "1rem"
        }}
      >
        <div
          style={{
            paddingTop: "3rem",
            paddingBottom: "4rem"
          }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
              gap: "2rem"
            }}
          >
            {/* Logo + description */}
            <div style={{ marginTop: 0, marginBottom: "1rem" }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.5rem"
                }}
              >
                <div
                  style={{
                    width: "2rem",
                    height: "2rem",
                    backgroundColor: "hsl(142.1, 76.2%, 50%)",
                    borderRadius: "0.375rem",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center"
                  }}
                >
                  <span
                    style={{
                      color: "hsl(142.1, 76.2%, 36.3%)",
                      fontWeight: "700"
                    }}
                  >
                    D
                  </span>
                </div>
                <span
                  style={{
                    fontWeight: "700",
                    fontSize: "1.25rem",
                    lineHeight: "1.75rem"
                  }}
                >
                  Diltak AI
                </span>
              </div>
              <p
                style={{
                  color: "rgba(255, 255, 255, 0.8)",
                  maxWidth: "24rem"
                }}
              >
                Transforming workplace mental health through AI-powered analytics
                and comprehensive wellness solutions.
              </p>
              <div
                style={{
                  display: "flex",
                  gap: "1rem"
                }}
              >
                <button onClick={() => handleSocialClick("twitter")} style={buttonStyle}>
                  <Twitter style={{ height: "1.25rem", width: "1.25rem" }} />
                </button>
                <button onClick={() => handleSocialClick("linkedin")} style={buttonStyle}>
                  <Linkedin style={{ height: "1.25rem", width: "1.25rem" }} />
                </button>
                <button onClick={() => handleSocialClick("github")} style={buttonStyle}>
                  <Github style={{ height: "1.25rem", width: "1.25rem" }} />
                </button>
                <button onClick={() => handleSocialClick("email")} style={buttonStyle}>
                  <Mail style={{ height: "1.25rem", width: "1.25rem" }} />
                </button>
              </div>
            </div>

            {/* Platform */}
            <div style={{ marginTop: 0, marginBottom: "1rem" }}>
              <h4 style={{ fontWeight: "600" }}>Platform</h4>
              <ul style={{ margin: 0, padding: 0, listStyle: "none", color: "rgba(255, 255, 255, 0.8)" }}>
                <li>
                  <a href="#features" style={linkStyle}>Features</a>
                </li>
                <li>
                  <button onClick={() => handleLinkClick("white-label")} style={buttonStyle}>White-label</button>
                </li>
                <li>
                  <button onClick={() => handleLinkClick("api")} style={buttonStyle}>API Documentation</button>
                </li>
                <li>
                  <button onClick={() => handleLinkClick("integrations")} style={buttonStyle}>Integrations</button>
                </li>
              </ul>
            </div>

            {/* Solutions */}
            <div style={{ marginTop: 0, marginBottom: "1rem" }}>
              <h4 style={{ fontWeight: "600" }}>Solutions</h4>
              <ul style={{ margin: 0, padding: 0, listStyle: "none", color: "rgba(255, 255, 255, 0.8)" }}>
                <li><button onClick={() => handleLinkClick("enterprise")} style={buttonStyle}>Enterprise</button></li>
                <li><button onClick={() => handleLinkClick("education")} style={buttonStyle}>Education</button></li>
                <li><button onClick={() => handleLinkClick("healthcare")} style={buttonStyle}>Healthcare</button></li>
                <li><button onClick={() => handleLinkClick("case-studies")} style={buttonStyle}>Case Studies</button></li>
              </ul>
            </div>

            {/* Support */}
            <div style={{ marginTop: 0, marginBottom: "1rem" }}>
              <h4 style={{ fontWeight: "600" }}>Support</h4>
              <ul style={{ margin: 0, padding: 0, listStyle: "none", color: "rgba(255, 255, 255, 0.8)" }}>
                <li><a href="#faq" style={linkStyle}>FAQ</a></li>
                <li><a href="#contact" style={linkStyle}>Contact Us</a></li>
                <li><button onClick={() => handleLinkClick("privacy")} style={buttonStyle}>Privacy & Security</button></li>
                <li><button onClick={() => handleLinkClick("hipaa")} style={buttonStyle}>HIPAA Compliance</button></li>
              </ul>
            </div>
          </div>
        </div>

        <Separator style={{ backgroundColor: "rgba(255, 255, 255, 0.2)" }} />

        {/* Bottom section */}
        <div
          style={{
            paddingTop: "1.5rem",
            paddingBottom: "1.5rem",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "1rem"
          }}
        >
          <div
            style={{
              color: "rgba(255, 255, 255, 0.8)",
              fontSize: "0.875rem"
            }}
          >
            © 2024 Diltak AI. All rights reserved.
          </div>
          <div
            style={{
              display: "flex",
              gap: "1.5rem",
              fontSize: "0.875rem",
              color: "rgba(255, 255, 255, 0.8)"
            }}
          >
            <button onClick={() => handleLinkClick("privacy-policy")} style={buttonStyle}>
              Privacy Policy
            </button>
            <button onClick={() => handleLinkClick("terms")} style={buttonStyle}>
              Terms of Service
            </button>
            <button onClick={() => handleLinkClick("cookies")} style={buttonStyle}>
              Cookie Policy
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
