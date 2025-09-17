import { Button } from "./ui/button";
import { ArrowRight, Brain, Shield, Heart } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { motion } from "framer-motion";

interface HeroProps {
  onLoginClick?: () => void;
}

export function Hero({ onLoginClick }: HeroProps) {
  return (
    <section
      id="home"
      style={{
        paddingTop: "4rem",
        backgroundColor: "#f8f4e3",
        overflow: "hidden",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center"
      }}
    >
      <div
        style={{
          maxWidth: "1280px",
          marginLeft: "auto",
          marginRight: "auto",
          paddingLeft: "2rem",
          paddingRight: "2rem",
          paddingTop: "5rem",
          paddingBottom: "5rem",
          position: "relative",
          zIndex: 10
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
            gap: "3rem",
            alignItems: "center"
          }}
        >
          <motion.div
            style={{ marginTop: 0, marginBottom: "2rem" }}
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div style={{ marginTop: 0, marginBottom: "1.5rem" }}>
              <motion.h1
                style={{
                fontSize: "4rem",
                lineHeight: "1.1",
                fontWeight: "700",
                letterSpacing: "-0.025em",
                fontFamily: "'Georgia', serif",
                background: "linear-gradient(90deg, #b9a94f, #4a7c59)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent"
                }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                Enterprise Mental Health{" "}
                <span style={{ color: "#4a7c59" }}>Intelligence</span>
              </motion.h1>
              <motion.p
                style={{
                fontSize: "1.5rem",
                color: "#4a7c59",
                maxWidth: "32rem",
                lineHeight: "1.75"
                }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                Advanced AI-powered analytics platform delivering predictive mental health insights
                for Fortune 500 companies, universities, and healthcare systems.
              </motion.p>
              <motion.div
                style={{
                  fontSize: "1.125rem",
                  fontStyle: "italic",
                  borderLeft: "4px solid #b9a94f",
                  paddingLeft: "1.5rem",
                  backgroundColor: "#f8f4e3",
                  borderRadius: "0.5rem",
                  padding: "1rem",
                  color: "#4a7c59"
                }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
              >
                "Position as emotional support, guidance, and wellness aid"
              </motion.div>
            </div>

            <motion.div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "2rem",
                fontSize: "0.875rem",
                color: "hsl(222.2, 84%, 4.9%)"
              }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  padding: "0.75rem"
                }}
              >
                <Shield
                  style={{
                    width: "1rem",
                    height: "1rem",
                    color: "hsl(142.1, 76.2%, 36.3%)"
                  }}
                />
                <span style={{ color: "hsl(222.2, 84%, 4.9%)", fontWeight: "500" }}>HIPAA Compliant</span>
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  padding: "0.75rem"
                }}
              >
                <div
                  style={{
                    width: "0.75rem",
                    height: "0.75rem",
                    background: "linear-gradient(to right, hsl(45, 93%, 47%), hsl(142.1, 76.2%, 36.3%))",
                    borderRadius: "9999px"
                  }}
                />
                <span style={{ color: "hsl(222.2, 84%, 4.9%)", fontWeight: "500" }}>Enterprise Ready</span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <Button
                onClick={onLoginClick}
                size="lg"
                style={{
                  fontSize: "1.125rem",
                  paddingLeft: "2rem",
                  paddingRight: "2rem",
                  paddingTop: "1rem",
                  paddingBottom: "1rem"
                }}
              >
                Explore Platform
                <ArrowRight
                  style={{
                    marginLeft: "0.5rem",
                    height: "1.25rem",
                    width: "1.25rem"
                  }}
                />
              </Button>
            </motion.div>
          </motion.div>

          <motion.div
            style={{
              position: "relative",
              paddingLeft: "2rem"
            }}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <motion.div
              style={{ position: "relative" }}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              <ImageWithFallback
                src="/images/robot_with_wires.png"
                alt="Robot with wires on head"
                style={{
                  borderRadius: "1rem",
                  boxShadow: "0 25px 50px -12px rgba(0,0,0,0.25)",
                  width: "100%"
                }}
              />
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "linear-gradient(to top, rgba(16, 185, 129, 0.1), transparent)",
                  borderRadius: "1rem"
                }}
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
