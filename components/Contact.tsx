import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Card } from "./ui/card";
import { Mail, Phone, MapPin, ArrowRight } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { toast } from "sonner";
import { useState } from "react";
import { motion } from "framer-motion";


export function Contact() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    organization: "",
    organizationType: "",
    requirements: ""
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.firstName || !formData.lastName || !formData.email || !formData.organization) {
      toast.error("Please fill in all required fields.");
      return;
    }

    // Simulate form submission
    toast.success("Support request submitted successfully! Our technical support team will respond within 24 hours to assist with your wellness platform needs.");
    
    // Reset form
    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      organization: "",
      organizationType: "",
      requirements: ""
    });
  };

  const handlePrivacyPolicy = () => {
    toast.info("Privacy Policy: We protect your data with enterprise-grade security and HIPAA compliance standards.");
  };

  const contactInfo = [
    { icon: Mail, label: "Email Us", value: "hello@diltak.ai" },
    { icon: Phone, label: "Call Us", value: "+1 (555) 123-4567" },
    { icon: MapPin, label: "Visit Us", value: "San Francisco, CA" }
  ];

  return (
    <section id="contact" style={{ paddingTop: "5rem", paddingBottom: "8rem" }}>
      <div style={{ maxWidth: "1280px", marginLeft: "auto", marginRight: "auto", paddingLeft: "1rem", paddingRight: "1rem" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "3rem" }}>
          <motion.div 
            style={{ display: "flex", flexDirection: "column", gap: "2rem" }}
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, margin: "-100px" }}
          >
            <motion.div 
              style={{ display: "flex", flexDirection: "column", gap: "1rem" }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h2 style={{ fontSize: "3rem", fontWeight: "700", color: "hsl(222.2, 84%, 4.9%)" }}>
                Need Help with{" "}
                <span style={{ color: "hsl(142.1, 76.2%, 36.3%)" }}>Wellness Platform?</span>
              </h2>
              <p style={{ fontSize: "1.25rem", color: "hsl(222.2, 84%, 4.9%)" }}>
                Get technical support, platform assistance, or help with implementing 
                mental health analytics in your organization's wellness programs.
              </p>
            </motion.div>

            <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
              {contactInfo.map((item, index) => (
                <motion.div 
                  key={index}
                  style={{ display: "flex", alignItems: "center", gap: "1rem" }}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ x: 5 }}
                >
                  <div style={{ width: "3rem", height: "3rem", backgroundColor: "rgba(255, 255, 255, 0.2)", borderRadius: "0.5rem", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 10px 15px -3px rgba(0,0,0,0.1)" }}>
                    <item.icon style={{ width: "1.5rem", height: "1.5rem", color: "hsl(142.1, 76.2%, 36.3%)" }} />
                  </div>
                  <div>
                    <div style={{ fontWeight: "600", color: "hsl(222.2, 84%, 4.9%)" }}>{item.label}</div>
                    <div style={{ color: "hsl(222.2, 84%, 4.9%)" }}>{item.value}</div>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div 
              style={{ position: "relative" }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              viewport={{ once: true }}
            >
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1747224317356-6dd1a4a078fd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHxoZWFsdGhjYXJlJTIwdGVjaG5vbG9neSUyMGRhc2hib2FyZHxlbnwxfHx8fDE3NTY5Nzc3Mjh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Healthcare Technology Dashboard"
                style={{ borderRadius: "1rem", boxShadow: "0 25px 50px -12px rgba(0,0,0,0.25)", width: "100%", height: "16rem", objectFit: "cover" }}
              />
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true, margin: "-100px" }}
          >
            <Card style={{ padding: "2rem", boxShadow: "0 10px 15px -3px rgba(0,0,0,0.1)", backgroundColor: "rgba(255, 255, 255, 0.3)", backdropFilter: "blur(10px)", borderRadius: "1rem", transition: "all 0.3s ease-in-out" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  viewport={{ once: true }}
                >
                  <h3 style={{ fontSize: "1.5rem", fontWeight: "600", marginBottom: "0.5rem", color: "hsl(222.2, 84%, 4.9%)" }}>Platform Support</h3>
                  <p style={{ color: "hsl(222.2, 84%, 4.9%)" }}>
                    Get technical assistance, platform guidance, or support with implementing 
                    mental health analytics and wellness intelligence in your organization.
                  </p>
                </motion.div>

                <motion.form 
                  style={{ display: "flex", flexDirection: "column", gap: "1rem" }} 
                  onSubmit={handleSubmit}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.6 }}
                  viewport={{ once: true }}
                >
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "1rem" }}>
                    <div>
                      <label style={{ display: "block", fontSize: "0.875rem", fontWeight: "500", marginBottom: "0.5rem", color: "hsl(222.2, 84%, 4.9%)" }}>First Name</label>
                      <Input 
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleInputChange}
                        placeholder="John" 
                        required
                        style={{ height: "3rem" }}
                      />
                    </div>
                    <div>
                      <label style={{ display: "block", fontSize: "0.875rem", fontWeight: "500", marginBottom: "0.5rem", color: "hsl(222.2, 84%, 4.9%)" }}>Last Name</label>
                      <Input 
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleInputChange}
                        placeholder="Doe" 
                        required
                        style={{ height: "3rem" }}
                      />
                    </div>
                  </div>

                  <div>
                    <label style={{ display: "block", fontSize: "0.875rem", fontWeight: "500", marginBottom: "0.5rem", color: "hsl(222.2, 84%, 4.9%)" }}>Email</label>
                    <Input 
                      name="email"
                      type="email" 
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="john@company.com" 
                      required
                      style={{ height: "3rem" }}
                    />
                  </div>

                  <div>
                    <label style={{ display: "block", fontSize: "0.875rem", fontWeight: "500", marginBottom: "0.5rem", color: "hsl(222.2, 84%, 4.9%)" }}>Organization</label>
                    <Input 
                      name="organization"
                      value={formData.organization}
                      onChange={handleInputChange}
                      placeholder="Your Organization Name" 
                      required
                      style={{ height: "3rem" }}
                    />
                  </div>

                  <div>
                    <label style={{ display: "block", fontSize: "0.875rem", fontWeight: "500", marginBottom: "0.5rem", color: "hsl(222.2, 84%, 4.9%)" }}>Organization Type</label>
                    <select 
                      name="organizationType"
                      value={formData.organizationType}
                      onChange={handleInputChange}
                      style={{
                        display: "flex",
                        height: "2.5rem",
                        width: "100%",
                        borderRadius: "0.375rem",
                        paddingLeft: "0.75rem",
                        paddingRight: "0.75rem",
                        fontSize: "0.875rem",
                        outline: "none",
                        border: "1px solid hsl(215.4, 16.3%, 46.9%)",
                        boxShadow: "0 0 0 2px transparent",
                        transition: "box-shadow 0.2s ease-in-out",
                        backgroundColor: "white",
                        color: "black"
                      }}
                    >
                      <option value="">Select your organization type</option>
                      <option value="enterprise">Enterprise</option>
                      <option value="education">Educational Institution</option>
                      <option value="healthcare">Healthcare Provider</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label style={{ display: "block", fontSize: "0.875rem", fontWeight: "500", marginBottom: "0.5rem", color: "hsl(222.2, 84%, 4.9%)" }}>Support Requirements</label>
                    <Textarea 
                      name="requirements"
                      value={formData.requirements}
                      onChange={handleInputChange}
                      placeholder="Describe your platform needs, technical questions, or implementation support requirements..."
                      rows={4}
                      style={{ width: "100%", fontSize: "1rem", padding: "0.5rem", borderRadius: "0.375rem", border: "1px solid hsl(215.4, 16.3%, 46.9%)" }}
                    />
                  </div>

                  <Button type="submit" size="lg" style={{ width: "100%", fontSize: "1.125rem" }}>
                    Get Support
                    <ArrowRight style={{ marginLeft: "0.5rem", height: "1.25rem", width: "1.25rem" }} />
                  </Button>
                </motion.form>

                <motion.div 
                  style={{ textAlign: "center", fontSize: "0.875rem", color: "hsl(156, 7%, 65%)" }}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.8 }}
                  viewport={{ once: true }}
                >
                  By submitting this form, you agree to our{" "}
                  <button type="button" onClick={handlePrivacyPolicy} style={{ color: "hsl(142.1, 76.2%, 36.3%)", textDecoration: "underline", background: "none", border: "none", padding: 0, cursor: "pointer" }}>
                    Privacy Policy
                  </button>
                </motion.div>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
