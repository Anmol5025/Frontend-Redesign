import { Card } from "./ui/card";
import { Brain, BarChart, Shield, Heart, Users, Puzzle } from "lucide-react";
import { motion } from "framer-motion";

type Feature = {
  icon: React.ElementType;
  title: string;
  description: string;
};

const features: Feature[] = [
  {
    icon: Brain,
    title: "Advanced AI Analytics",
    description:
      "Machine learning algorithms analyze behavioral patterns, communication sentiment, and engagement metrics to provide predictive mental health insights.",
  },
  {
    icon: BarChart,
    title: "Executive Dashboards",
    description:
      "Real-time organizational mental health metrics with drill-down capabilities, trend analysis, and benchmarking against industry standards.",
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description:
      "SOC 2 Type II certified with HIPAA compliance, end-to-end encryption, and zero-trust architecture for maximum data protection.",
  },
  {
    icon: Heart,
    title: "Intervention Engine",
    description:
      "AI-powered early warning system with automated escalation protocols and personalized intervention recommendations.",
  },
  {
    icon: Users,
    title: "Population Health Management",
    description:
      "Aggregate insights across departments, locations, and demographics to identify systemic issues and measure program effectiveness.",
  },
  {
    icon: Puzzle,
    title: "API-First Architecture",
    description:
      "RESTful APIs and webhooks enable seamless integration with existing HR, ERP, and communication platforms for unified data flow.",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 50,
    scale: 0.9,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
  },
};

export function Features() {
  return (
    <section
      id="features"
      style={{
        paddingTop: "5rem",
        paddingBottom: "5rem",
        backgroundColor: "#f8f4e3"
      }}
    >
      <div
        style={{
          maxWidth: "1280px",
          marginLeft: "auto",
          marginRight: "auto",
          paddingLeft: "2rem",
          paddingRight: "2rem"
        }}
      >
        {/* Header */}
        <motion.div
          style={{
            textAlign: "center",
            marginBottom: "4rem"
          }}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <h2
            style={{
              fontSize: "1.875rem",
              fontWeight: "700",
              fontFamily: "'Georgia', serif",
              color: "#4a7c59"
            }}
          >
            Enterprise-Grade Mental Health{" "}
            <span style={{ color: "#b9a94f" }}>Solutions</span>
          </h2>
          <p
            style={{
              fontSize: "1.25rem",
              color: "#4a7c59",
              maxWidth: "48rem",
              marginLeft: "auto",
              marginRight: "auto"
            }}
          >
            Advanced analytics and AI-driven insights to transform organizational
            mental health. Scientifically validated, enterprise-ready, and
            designed for measurable impact.
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
            gap: "2rem"
          }}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              transition={{ duration: 0.6, ease: "easeOut" }}
              whileHover={{
                scale: 1.05,
                y: -10,
                transition: { duration: 0.3 },
              }}
            >
              <Card
                style={{
                  padding: "1.5rem",
                  height: "100%"
                }}
              >
                <div style={{ marginTop: 0, marginBottom: "1rem" }}>
                  <motion.div
                    style={{
                      width: "3rem",
                      height: "3rem",
                      backgroundColor: "rgba(16, 185, 129, 0.1)",
                      borderRadius: "0.5rem",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center"
                    }}
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.8 }}
                  >
                    <feature.icon
                      style={{
                        height: "1.5rem",
                        width: "1.5rem",
                        color: "hsl(142.1, 76.2%, 36.3%)"
                      }}
                    />
                  </motion.div>
                  <div style={{ marginTop: 0, marginBottom: "0.5rem" }}>
                    <h3
                      style={{
                        fontSize: "1.25rem",
                        fontWeight: "600",
                        color: "hsl(222.2, 84%, 4.9%)"
                      }}
                    >
                      {feature.title}
                    </h3>
                    <p style={{ color: "hsl(222.2, 84%, 4.9%)" }}>{feature.description}</p>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
