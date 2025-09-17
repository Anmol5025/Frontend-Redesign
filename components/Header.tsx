import { Menu, X, ChevronDown } from "lucide-react";
import { useState, useEffect } from "react";

interface HeaderProps {
  onLoginClick?: () => void;
}

export function Header({ onLoginClick }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);
  const [isMobileProductsOpen, setIsMobileProductsOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsDesktop(window.innerWidth >= 768);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        backgroundColor: "#f8f4e3",
        borderBottom: "1px solid #e6dec1",
      }}
    >
      <div
        style={{
          maxWidth: "1280px",
          marginLeft: "auto",
          marginRight: "auto",
          paddingLeft: "1.5rem",
          paddingRight: "1.5rem",
        }}
      >
        <div
          style={{
            display: "flex",
            height: "5rem",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          {/* Logo */}
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
            <div
              style={{
                width: "3rem",
                height: "3rem",
                backgroundImage: "linear-gradient(to bottom right, #a3c293, #4a7c59)",
                borderRadius: "0.5rem",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow:
                  "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
                borderWidth: "2px",
                borderColor: "#4a7c59",
              }}
            >
              <span
                style={{
                  color: "white",
                  fontWeight: "bold",
                  fontSize: "1.5rem",
                  fontFamily: "serif",
                }}
              >
                D
              </span>
            </div>
            <span
              style={{
                color: "#4a7c59",
                fontSize: "1.5rem",
                fontWeight: "bold",
                fontFamily: "serif",
              }}
            >
              Diltak.ai
            </span>
          </div>

          {/* Desktop Navigation */}
          {isDesktop && (
            <nav
              style={{
                display: "flex",
                alignItems: "center",
                gap: "2rem",
                color: "#1f2937",
                fontWeight: "500",
              }}
            >
              <a href="#home" style={{ color: "#1f2937", fontSize: "1.125rem" }}>
                Home
              </a>

              {/* Dropdown */}
              <div style={{ position: "relative" }}>
                <button
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  style={{
                    fontSize: "1.125rem",
                    display: "flex",
                    alignItems: "center",
                    cursor: "pointer",
                    background: "none",
                    border: "none",
                  }}
                >
                  Products
                  <ChevronDown
                    style={{
                      marginLeft: "0.25rem",
                      width: "1rem",
                      height: "1rem",
                      transform: isDropdownOpen ? "rotate(180deg)" : "rotate(0deg)",
                      transition: "transform 0.2s",
                    }}
                  />
                </button>
                {isDropdownOpen && (
                  <div
                    style={{
                      position: "absolute",
                      top: "100%",
                      left: 0,
                      backgroundColor: "white",
                      borderRadius: "0.5rem",
                      boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
                      border: "1px solid #e5e7eb",
                      marginTop: "0.5rem",
                      width: "18rem",
                      zIndex: 10,
                    }}
                  >
                    <div
                      onClick={() => {
                        setIsDropdownOpen(false);
                        onLoginClick?.();
                      }}
                      style={{
                        cursor: "pointer",
                        padding: "1rem",
                        borderRadius: "0.375rem",
                      }}
                    >
                      <div>
                        <div
                          style={{
                            color: "#4a7c59",
                            fontWeight: "600",
                            fontSize: "1rem",
                          }}
                        >
                          Wellness Hub
                        </div>
                        <div style={{ fontSize: "0.9375rem", color: "#6b7280" }}>
                          Comprehensive mental health dashboard
                        </div>
                      </div>
                    </div>
                    <div
                      onClick={() => {
                        setIsDropdownOpen(false);
                        onLoginClick?.();
                      }}
                      style={{
                        cursor: "pointer",
                        padding: "1rem",
                        borderRadius: "0.375rem",
                      }}
                    >
                      <div>
                        <div
                          style={{
                            color: "#4a7c59",
                            fontWeight: "600",
                            fontSize: "1rem",
                          }}
                        >
                          AI Friend
                        </div>
                        <div style={{ fontSize: "0.9375rem", color: "#6b7280" }}>
                          Personalized AI companion for support
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <a href="#features" style={{ color: "#1f2937", fontSize: "1.125rem" }}>
                Solutions
              </a>
              <a href="#about" style={{ color: "#1f2937", fontSize: "1.125rem" }}>
                About
              </a>
              <a href="#faq" style={{ color: "#1f2937", fontSize: "1.125rem" }}>
                FAQ
              </a>
              <a href="#contact" style={{ color: "#1f2937", fontSize: "1.125rem" }}>
                Contact
              </a>
            </nav>
          )}

          {/* Mobile Menu Button */}
          {!isDesktop && (
            <button
              style={{ padding: "0.5rem", color: "#374151" }}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          )}
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div
            style={{
              paddingTop: "1rem",
              paddingBottom: "1.5rem",
              borderTop: "1px solid #fef3c7",
              backgroundColor: "white",
              borderRadius: "0 0 0.375rem 0.375rem",
              boxShadow:
                "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
            }}
          >
            <nav
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "1rem",
                paddingLeft: "1rem",
                paddingRight: "1rem",
              }}
            >
              <a
                href="#home"
                style={{ color: "#374151", fontSize: "1.125rem" }}
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </a>

              {/* Mobile Products Dropdown */}
              <div>
                <button
                  onClick={() => setIsMobileProductsOpen(!isMobileProductsOpen)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    width: "100%",
                    fontWeight: "600",
                    color: "#1f2937",
                    fontSize: "1.125rem",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                  }}
                >
                  Products
                  <ChevronDown
                    style={{
                      marginLeft: "0.25rem",
                      width: "1rem",
                      height: "1rem",
                      transform: isMobileProductsOpen ? "rotate(180deg)" : "rotate(0deg)",
                      transition: "transform 0.2s",
                    }}
                  />
                </button>

                {isMobileProductsOpen && (
                  <div
                    style={{
                      paddingLeft: "1rem",
                      display: "flex",
                      flexDirection: "column",
                      gap: "0.5rem",
                      marginTop: "0.5rem",
                    }}
                  >
                    <div
                      style={{
                        cursor: "pointer",
                        padding: "0.75rem",
                        borderRadius: "0.375rem",
                        backgroundColor: "#f9fafb",
                      }}
                      onClick={() => {
                        setIsMenuOpen(false);
                        onLoginClick?.();
                      }}
                    >
                      <div
                        style={{
                          fontWeight: "600",
                          color: "#4a7c59",
                          fontSize: "1rem",
                        }}
                      >
                        Wellness Hub
                      </div>
                      <div style={{ fontSize: "0.9375rem", color: "#6b7280" }}>
                        Comprehensive mental health dashboard
                      </div>
                    </div>
                    <div
                      style={{
                        cursor: "pointer",
                        padding: "0.75rem",
                        borderRadius: "0.375rem",
                        backgroundColor: "#f9fafb",
                      }}
                      onClick={() => {
                        setIsMenuOpen(false);
                        onLoginClick?.();
                      }}
                    >
                      <div
                        style={{
                          fontWeight: "600",
                          color: "#4a7c59",
                          fontSize: "1rem",
                        }}
                      >
                        AI Friend
                      </div>
                      <div style={{ fontSize: "0.9375rem", color: "#6b7280" }}>
                        Personalized AI companion for support
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <a
                href="#features"
                style={{ color: "#374151", fontSize: "1.125rem" }}
                onClick={() => setIsMenuOpen(false)}
              >
                Solutions
              </a>
              <a
                href="#about"
                style={{ color: "#374151", fontSize: "1.125rem" }}
                onClick={() => setIsMenuOpen(false)}
              >
                About
              </a>
              <a
                href="#faq"
                style={{ color: "#374151", fontSize: "1.125rem" }}
                onClick={() => setIsMenuOpen(false)}
              >
                FAQ
              </a>
              <a
                href="#contact"
                style={{ color: "#374151", fontSize: "1.125rem" }}
                onClick={() => setIsMenuOpen(false)}
              >
                Contact
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
