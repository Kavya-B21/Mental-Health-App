import { useEffect, useRef, useState } from "react";
import Navbar from "../components/Navbar";

export default function About() {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setVisible(true),
      { threshold: 0.2 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div style={page}>
         <Navbar />
      {/* HERO SECTION */}
      <section style={hero}>
        <div style={heroContent}>
          <h1 style={heroTitle}>
            About <span style={highlight}>MindCare</span>
          </h1>

          <p style={heroText}>
            MindCare is a comprehensive mental health analytics and wellness
            platform designed to empower individuals and organizations to
            understand, track, and improve mental well-being through
            data-driven insights and compassionate technology.
          </p>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <section
        ref={sectionRef}
        style={{
          ...contentSection,
          ...(visible ? fadeIn : hidden),
        }}
      >
        <div style={grid}>
          <div style={card}>
            <h2 style={title}>Our Vision</h2>
            <p style={text}>
              To create a world where mental health is prioritized,
              understood, and supported through intelligent technology,
              enabling early detection, timely intervention, and long-term
              emotional resilience.
            </p>
          </div>

          <div style={card}>
            <h2 style={title}>Our Mission</h2>
            <p style={text}>
              To bridge mental healthcare gaps using predictive analytics,
              personalized insights, and secure digital experiences that
              promote emotional wellness.
            </p>
          </div>

          <div style={card}>
            <h2 style={title}>Why MindCare</h2>
            <p style={text}>
              Millions face mental health challenges without timely support.
              MindCare combines data science and empathy to enable proactive
              care, reduce stigma, and promote healthier lives.
            </p>
          </div>

          <div style={card}>
            <h2 style={title}>Our Approach</h2>
            <p style={text}>
              We integrate artificial intelligence, clinical psychology
              principles, and user-centered design to deliver ethical,
              reliable, and impactful mental health solutions.
            </p>
          </div>
        </div>

        {/* FEATURES */}
        <div style={featureSection}>
          <h2 style={featureTitle}>What We Offer</h2>

          <div style={featureGrid}>
            <div style={featureCard}>Mental Health Risk Prediction</div>
            <div style={featureCard}>Care Gap Analysis</div>
            <div style={featureCard}>Personalized Wellness Insights</div>
            <div style={featureCard}>Predictive Analytics</div>
            <div style={featureCard}>Secure Data Management</div>
            <div style={featureCard}>Ethical AI Solutions</div>
          </div>
        </div>
      </section>
    </div>
  );
}

/* ================= STYLES ================= */

const page = {
  minHeight: "100vh",
  width: "100%",
  background:
    "linear-gradient(135deg, rgba(240,253,250,1), rgba(255,255,255,1))",
};

const hero = {
  minHeight: "40vh",     // reduced height (was larger)
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  padding: "120px 100px 40px",   // pushes content downward from navbar
  textAlign: "center",
};


const heroContent = {
  maxWidth: "900px",
  textAlign: "center",
};

const heroTitle = {
  fontSize: "52px",
  marginBottom: "16px",
  marginTop: "10px",    // slight spacing from top
  color: "#0f172a",
};

const highlight = {
  color: "#0f766e",
};

const heroText = {
  fontSize: "20px",
  lineHeight: "1.8",
  color: "#475569",
};

const contentSection = {
  padding: "30px 100px 80px",   // top padding reduced
};

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
  gap: "28px",
  marginBottom: "80px",
};

const card = {
  padding: "28px",
  borderRadius: "18px",
  background: "#ffffff",
  boxShadow: "0 20px 40px rgba(0,0,0,0.08)",
};

const title = {
  fontSize: "22px",
  fontWeight: "700",
  marginBottom: "12px",
  color: "#0f172a",
};

const text = {
  fontSize: "16px",
  lineHeight: "1.7",
  color: "#475569",
};

const featureSection = {
  textAlign: "center",
};

const featureTitle = {
  fontSize: "36px",
  fontWeight: "800",
  marginBottom: "40px",
};

const featureGrid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
  gap: "20px",
};

const featureCard = {
  padding: "22px",
  borderRadius: "16px",
  background: "linear-gradient(135deg,#0f766e,#14b8a6)",
  color: "#ffffff",
  fontWeight: "600",
  textAlign: "center",
  boxShadow: "0 15px 30px rgba(0,0,0,0.12)",
};

/* FADE IN ANIMATION */
const fadeIn = {
  opacity: 1,
  transform: "translateY(0)",
  transition: "all 0.8s ease",
};

const hidden = {
  opacity: 0,
  transform: "translateY(40px)",
};
