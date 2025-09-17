import { Card } from "./ui/card";
import { Star } from "lucide-react";
import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Dr. Sarah Chen",
    role: "Chief Wellness Officer, TechCorp",
    content: "Diltak AI has transformed how we approach employee mental health. The insights are invaluable for creating a supportive workplace.",
    rating: 5,
    avatar: "SC"
  },
  {
    name: "Michael Rodriguez",
    role: "HR Director, GlobalFlow",
    content: "The early intervention capabilities have helped us support our team members before issues escalate. A game-changer for employee wellbeing.",
    rating: 5,
    avatar: "MR"
  },
  {
    name: "Emma Thompson",
    role: "Student Services Director, University",
    content: "The analytics help us understand student mental health trends and provide targeted support where it's needed most.",
    rating: 5,
    avatar: "ET"
  }
];

export function Testimonials() {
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

  const testimonialVariants = {
    hidden: {
      opacity: 0,
      y: 50,
      rotate: -2,
      scale: 0.9,
    },
    visible: {
      opacity: 1,
      y: 0,
      rotate: 0,
      scale: 1,
    },
  };

  return (
    <section style={{ paddingTop: '5rem', paddingBottom: '5rem', backgroundColor: '#f8f4e3' }}>
      <div style={{ maxWidth: '1200px', marginLeft: 'auto', marginRight: 'auto', paddingLeft: '2rem', paddingRight: '2rem' }}>
        <motion.div
          style={{ textAlign: 'center', marginBottom: '4rem' }}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <h2 style={{ fontSize: '1.875rem', fontWeight: '700', fontFamily: "'Georgia', serif", color: '#4a7c59' }}>
            Trusted by{" "}
            <span style={{ color: '#b9a94f' }}>Industry Leaders</span>
          </h2>
          <p style={{ fontSize: '1.25rem', color: '#4a7c59', maxWidth: '48rem', marginLeft: 'auto', marginRight: 'auto' }}>
            See what our customers are saying about their experience with Diltak AI.
          </p>
        </motion.div>

        <motion.div
          style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2rem' }}
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              variants={testimonialVariants}
              transition={{ duration: 0.6, ease: "easeOut" }}
              whileHover={{
                scale: 1.03,
                y: -5,
                transition: { duration: 0.3 }
              }}
            >
              <Card style={{ padding: '1.5rem', height: '100%', background: 'white', border: '1px solid hsl(0, 0%, 90%)', transition: 'all 0.3s' }}>
                <motion.div
                  style={{ display: 'flex', gap: '0.25rem' }}
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                  viewport={{ once: true }}
                >
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.3, delay: 0.4 + index * 0.1 + i * 0.1 }}
                      viewport={{ once: true }}
                    >
                      <Star style={{ height: '1.25rem', width: '1.25rem', fill: '#facc15', color: '#facc15' }} />
                    </motion.div>
                  ))}
                </motion.div>
                
                <p style={{ color: 'hsl(222.2, 84%, 4.9%)', lineHeight: '1.625' }}>
                  "{testimonial.content}"
                </p>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', paddingTop: '1rem', borderTop: '1px solid rgba(255, 255, 255, 0.2)' }}>
                  <motion.div
                    style={{ width: '2.5rem', height: '2.5rem', backgroundColor: 'hsl(222.2, 84%, 4.9%)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                    whileHover={{ scale: 1.1, rotate: 360 }}
                    transition={{ duration: 0.5 }}
                  >
                    <span style={{ color: 'hsl(210, 40%, 98%)', fontWeight: '600', fontSize: '0.875rem' }}>
                      {testimonial.avatar}
                    </span>
                  </motion.div>
                  <div>
                    <div style={{ fontWeight: '600', color: 'hsl(222.2, 84%, 4.9%)' }}>{testimonial.name}</div>
                    <div style={{ fontSize: '0.875rem', color: 'hsl(222.2, 84%, 4.9%)' }}>{testimonial.role}</div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Trust Indicators */}
        <motion.div
          style={{ marginTop: '4rem', paddingTop: '4rem', borderTop: '1px solid rgba(255, 255, 255, 0.2)' }}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <div style={{ textAlign: 'center' }}>
            <h3 style={{ fontSize: '1.5rem', fontWeight: '600', color: 'hsl(222.2, 84%, 4.9%)' }}>Trusted by Leading Organizations</h3>
            <motion.div
              style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '2rem', alignItems: 'center' }}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
            >
              {[
                { title: "Enterprise", subtitle: "Fortune 500 Ready" },
                { title: "Education", subtitle: "University Scale" },
                { title: "Healthcare", subtitle: "Medical Grade" },
                { title: "White-label", subtitle: "Custom Branding" }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  style={{ textAlign: 'center' }}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.6 + index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.05 }}
                >
                  <div style={{ fontSize: '1.125rem', fontWeight: '600', color: 'hsl(222.2, 84%, 4.9%)' }}>{item.title}</div>
                  <div style={{ fontSize: '0.875rem', color: 'hsl(222.2, 84%, 4.9%)' }}>{item.subtitle}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
