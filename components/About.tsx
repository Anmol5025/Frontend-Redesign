import { CheckCircle, Brain, Shield } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { motion } from "framer-motion";


const benefits = [
  "Reduce mental health-related absences by up to 40%",
  "Decrease employee turnover through predictive intervention",
  "Enable evidence-based mental health program ROI measurement",
  "Deploy organization-wide early warning systems",
  "Achieve seamless integration with enterprise HR platforms"
];

export function About() {
  return (
<section
      id="about"
      style={{
        paddingTop: "5rem",
        paddingBottom: "5rem",
        backgroundColor: "rgba(156, 163, 175, 0.3)" // bg-secondary/30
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
            display: "grid",
            gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
            gap: "3rem",
            alignItems: "center"
          }}
        >
          <motion.div
            style={{ position: "relative" }}
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, margin: "-100px" }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <ImageWithFallback
                src="/images/robot with brain analytics.png"
                alt="Robot with brain analytics"
                style={{
                  borderRadius: "1rem",
                  boxShadow: "0 10px 15px -3px rgba(0,0,0,0.1), 0 4px 6px -4px rgba(0,0,0,0.1)",
                  width: "100%"
                }}
              />
            </motion.div>
          </motion.div>

          <motion.div
            style={{ display: "flex", flexDirection: "column", gap: "2rem" }}
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true, margin: "-100px" }}
          >
            <div style={{ marginTop: 0, marginBottom: "1rem" }}>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                viewport={{ once: true }}
              >
                The Diltak AI{" "}
                <span style={{ color: "rgba(16, 185, 129, 1)" /* text-primary */ }}>Advantage</span>
              </motion.h2>
              <motion.p
                style={{
                  fontSize: "1.25rem",
                  color: "rgba(17, 24, 39, 1)" // glass-text-dark
                }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                viewport={{ once: true }}
              >
                Unlike traditional wellness solutions, Diltak AI delivers enterprise-grade mental health intelligence 
                through scientifically validated algorithms and predictive analytics, enabling organizations to 
                proactively support workforce resilience at scale.
              </motion.p>
              <motion.div
                style={{
                  fontSize: "1.125rem",
                  fontStyle: "italic",
                  borderLeft: "4px solid rgba(202, 138, 4, 1)", // border-luxury-gold
                  paddingLeft: "1.5rem",
                  backgroundColor: "rgba(255, 255, 255, 0.2)",
                  backdropFilter: "blur(10px)",
                  borderRadius: "0.5rem",
                  padding: "1rem",
                  color: "rgba(17, 24, 39, 1)" // glass-text-dark
                }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.8 }}
                viewport={{ once: true }}
              >
                "Position as emotional support, guidance, and wellness aid"
              </motion.div>
            </div>

            <div style={{ marginTop: 0, marginBottom: "1rem" }}>
              {benefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.75rem",
                    marginBottom: "0.5rem"
                  }}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ x: 5 }}
                >
                  <CheckCircle
                    style={{
                      height: "1.25rem",
                      width: "1.25rem",
                      color: "rgba(16, 185, 129, 1)",
                      flexShrink: 0
                    }}
                  />
                  <span style={{ color: "rgba(17, 24, 39, 1)" }}>{benefit}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}