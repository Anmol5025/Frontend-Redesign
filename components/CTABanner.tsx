import { Shield, Heart } from "lucide-react";
import { motion } from "framer-motion";

export function CTABanner() {
  return (
    <section style={{
      paddingTop: "5rem",
      paddingBottom: "8rem",
      background: "linear-gradient(to right, #b9a94f, #a3c293)",
      position: "relative",
      overflow: "hidden"
    }}>
      {/* Glassmorphic background elements */}
      <div style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none"
      }}>
        <motion.div
          style={{
            position: "absolute",
            top: "25%",
            left: "25%",
            width: "8rem",
            height: "8rem",
            backgroundColor: "rgba(255, 255, 255, 0.15)",
            borderRadius: "9999px",
            filter: "blur(16px)"
          }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.7, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          style={{
            position: "absolute",
            bottom: "25%",
            right: "25%",
            width: "6rem",
            height: "6rem",
            backgroundColor: "rgba(255, 255, 255, 0.2)",
            borderRadius: "9999px",
            filter: "blur(12px)"
          }}
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.2, 0.6, 0.2],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2,
          }}
        />
      </div>

      <div style={{
        maxWidth: "1280px",
        marginLeft: "auto",
        marginRight: "auto",
        paddingLeft: "2rem",
        paddingRight: "2rem",
        position: "relative"
      }}>
        <motion.div
          style={{
            textAlign: "center",
            display: "flex",
            flexDirection: "column",
            gap: "2rem",
            color: "#4a7c59"
          }}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div style={{
            display: "flex",
            flexDirection: "column",
            gap: "1rem"
          }}>
            {/* Animated heart */}
            <motion.div
              style={{
                display: "flex",
                justifyContent: "center"
              }}
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              animate={{
                rotate: [0, 10, -10, 0],
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: 0.6,
                delay: 0.3,
                rotate: { duration: 4, repeat: Infinity, ease: "easeInOut" },
                scale: { duration: 2, repeat: Infinity, ease: "easeInOut" },
              }}
              viewport={{ once: true }}
            >
              <Heart style={{
                width: "3rem",
                height: "3rem",
                color: "#b9a94f"
              }} />
            </motion.div>

            {/* Heading */}
            <motion.h2
              style={{
                fontSize: "3rem",
                fontWeight: "700",
                fontFamily: "'Georgia', serif",
                color: "#4a7c59"
              }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              viewport={{ once: true }}
            >
              Transforming Workplace Mental Health
            </motion.h2>

            {/* Paragraph */}
            <motion.p
              style={{
                fontSize: "1.25rem",
                color: "rgba(74, 124, 89, 0.9)",
                maxWidth: "48rem",
                marginLeft: "auto",
                marginRight: "auto"
              }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              viewport={{ once: true }}
            >
              Join industry leaders leveraging AI-powered mental health analytics
              to drive measurable improvements in workforce resilience,
              productivity, and retention.
            </motion.p>
          </div>

          {/* Features Row */}
          <motion.div
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              gap: "0.5rem",
              color: "rgba(74, 124, 89, 0.8)"
            }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            viewport={{ once: true }}
          >
            {[
              { icon: Shield, text: "SOC 2 & HIPAA Certified" },
              { icon: null, text: "Enterprise SSO Ready" },
              { icon: null, text: "24/7 Technical Support" },
            ].map((item, index) => (
              <motion.div
                key={index}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.5rem"
                }}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 1.1 + index * 0.2 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
              >
                {item.icon ? (
                  <item.icon style={{
                    width: "1rem",
                    height: "1rem"
                  }} />
                ) : (
                  <div style={{
                    width: "0.5rem",
                    height: "0.5rem",
                    backgroundColor: "rgba(255, 255, 255, 0.6)",
                    borderRadius: "9999px"
                  }}></div>
                )}
                <span>{item.text}</span>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}