import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./ui/accordion";
import { Button } from "./ui/button";
import { toast } from "sonner";
import { motion } from "framer-motion";

const faqs = [
  {
    question: "What is Diltak.ai?",
    answer:
      "Diltak.ai is an AI-powered mental health analytics platform designed for enterprises, educational institutions, and healthcare providers. We offer comprehensive emotional well-being solutions with real-time analytics and personalized support.",
  },
  {
    question: "How does Diltak.ai help organizations?",
    answer:
      "Diltak.ai helps organizations by providing real-time emotional intelligence, comprehensive wellness analytics, and AI-driven support tools that boost workforce resilience, productivity, and retention.",
  },
  {
    question: "Is Diltak.ai available for white-label integration?",
    answer:
      "Yes, Diltak.ai offers white-label solutions that can be seamlessly integrated into your existing platforms and branded according to your organization's needs.",
  },
  {
    question: "Is Diltak.ai compliant with data privacy standards?",
    answer:
      "Absolutely. Diltak.ai is HIPAA-compliant and follows industry-leading security measures with end-to-end encryption to protect all sensitive data.",
  },
  {
    question: "How is Diltak.ai different from traditional wellness apps?",
    answer:
      "Diltak.ai goes beyond traditional wellness apps by offering AI-powered emotional intelligence, real-time analytics, and comprehensive organizational insights that traditional apps cannot provide.",
  },
  {
    question: "Can Diltak.ai integrate with our existing systems?",
    answer:
      "Yes, Diltak.ai offers flexible API integration options that can connect with your existing HR systems, communication platforms, and other workplace tools.",
  },
  {
    question: "How can we access and explore the platform?",
    answer:
      "You can access Diltak.ai through our Wellness Hub portal with role-based dashboards for organizations, managers, and employees. Platform features include real-time analytics, AI companion support, and comprehensive wellness tracking.",
  },
];

export function FAQ() {
  const handleContactSupport = () => {
    toast.success(
      "Support request submitted! Our team will contact you within 4 hours during business hours."
    );
  };

  const handleEmailUs = () => {
    window.open("mailto:hello@diltak.ai", "_blank");
    toast.success("Email client opened. We typically respond within 24 hours.");
  };

  return (
    <section
      id="faq"
      style={{
        paddingTop: "5rem",
        paddingBottom: "5rem",
        backgroundColor: "#f8f4e3",
      }}
    >
      <div
        style={{
          maxWidth: "800px",
          margin: "0 auto",
          paddingLeft: "1rem",
          paddingRight: "1rem",
        }}
      >
        {/* Heading */}
        <motion.div
          style={{ textAlign: "center", marginBottom: "3rem" }}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <h2
            style={{
              fontSize: "2rem",
              fontWeight: "700",
              fontFamily: "'Georgia', serif",
              color: "#4a7c59",
              marginBottom: "0.5rem",
            }}
          >
            Frequently Asked <span style={{ color: "#b9a94f" }}>Questions</span>
          </h2>
          <p style={{ fontSize: "1.125rem", color: "#555" }}>
            Everything you need to know about Diltak AI and our mental health
            analytics platform.
          </p>
        </motion.div>

        {/* Accordion (blended with background) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <Accordion type="single" collapsible>
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                style={{
                  borderBottom: index !== faqs.length - 1 ? "1px solid #dcd7c9" : "none",
                }}
              >
                <AccordionTrigger
                  style={{
                    textAlign: "left",
                    padding: "1rem 0",
                    fontWeight: 600,
                    fontSize: "1rem",
                    color: "#333",
                    cursor: "pointer",
                    transition: "color 0.2s ease",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "#4a7c59")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "#333")}
                >
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent
                  style={{
                    padding: "0.5rem 0 1rem 0",
                    color: "#555",
                    lineHeight: "1.6",
                    fontSize: "0.95rem",
                  }}
                >
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>

        {/* Support CTA */}
        <motion.div
          style={{ marginTop: "3rem", textAlign: "center" }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <p style={{ color: "#333", marginBottom: "1rem" }}>
            Still have questions? We're here to help.
          </p>
          <div
            style={{
              display: "flex",
              gap: "1rem",
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            <Button onClick={handleContactSupport}>Contact Support</Button>
            <Button variant="outline" onClick={handleEmailUs}>
              Email Us
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

