import { useEffect, useRef, useState } from "react";
import Navbar from "../components/navbar";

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
    <div style={styles.page}>
      <Navbar />

      {/* HERO SECTION */}
      <section style={styles.hero}>
        <div style={styles.heroContent}>
          <h1 style={styles.heroTitle}>
            About <span style={styles.highlight}>MindCare</span>
          </h1>

          <p style={styles.heroText}>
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
          ...styles.contentSection,
          ...(visible ? styles.fadeIn : styles.hidden),
        }}
      >
        <div style={styles.grid}>
          <InfoCard
            title="Our Vision"
            text="To create a world where mental health is prioritized, understood, and supported through intelligent technology, enabling early detection, timely intervention, and long-term emotional resilience."
          />

          <InfoCard
            title="Our Mission"
            text="To bridge mental healthcare gaps using predictive analytics, personalized insights, and secure digital experiences that promote emotional wellness."
          />

          <InfoCard
            title="Why MindCare"
            text="Millions face mental health challenges without timely support. MindCare combines data science and empathy to enable proactive care, reduce stigma, and promote healthier lives."
          />

          <InfoCard
            title="Our Approach"
            text="We integrate artificial intelligence, clinical psychology principles, and user-centered design to deliver ethical, reliable, and impactful mental health solutions."
          />
        </div>

       
        
      </section>
    </div>
  );
}

/* ================= REUSABLE CARD ================= */

function InfoCard({ title, text }) {
  return (
    <div
      style={styles.card}
      onMouseEnter={(e) =>
        (e.currentTarget.style.transform = "translateY(-6px)")
      }
      onMouseLeave={(e) =>
        (e.currentTarget.style.transform = "translateY(0)")
      }
    >
      <h2 style={styles.cardTitle}>{title}</h2>
      <p style={styles.cardText}>{text}</p>
    </div>
  );
}

/* ================= STYLES - DARK THEME ================= */

const styles = {
  page: {
    minHeight: "100vh",
    width: "100%",
    background: "#0a0f1a",
  },

  hero: {
    minHeight: "38vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "120px 100px 40px",
    textAlign: "center",
  },

  heroContent: {
    maxWidth: "950px",
  },

  heroTitle: {
    fontSize: "54px",
    marginBottom: "14px",
    color: "#e2e8f0",
    fontWeight: 800,
  },

  highlight: {
    background: "linear-gradient(135deg,#6366f1,#ec4899)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
  },

  heroText: {
    fontSize: "19px",
    lineHeight: "1.8",
    color: "#94a3b8",
  },

  contentSection: {
    padding: "30px 120px 80px",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
    gap: "26px",
    marginBottom: "80px",
  },

  card: {
    padding: "30px",
    borderRadius: "20px",
    background: "#0f172a",
    border: "1px solid rgba(99,102,241,0.25)",
    boxShadow: "0 20px 40px rgba(99,102,241,0.15)",
    transition: "0.4s ease",
    cursor: "default",
  },

  cardTitle: {
    fontSize: "22px",
    fontWeight: "700",
    marginBottom: "12px",
    color: "#818cf8",
  },

  cardText: {
    fontSize: "16px",
    lineHeight: "1.7",
    color: "#cbd5f5",
  },

  featureSection: {
    textAlign: "center",
  },

  featureTitle: {
    fontSize: "34px",
    fontWeight: "800",
    marginBottom: "36px",
    color: "#818cf8",
  },

  featureGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
    gap: "20px",
  },

  featureCard: {
    padding: "24px",
    borderRadius: "18px",
    background: "linear-gradient(135deg,#6366f1,#ec4899)",
    color: "#ffffff",
    fontWeight: "700",
    textAlign: "center",
    boxShadow: "0 15px 30px rgba(236,72,153,0.25)",
    transition: "0.4s ease",
    cursor: "default",
  },

  fadeIn: {
    opacity: 1,
    transform: "translateY(0)",
    transition: "all 0.8s ease",
  },

  hidden: {
    opacity: 0,
    transform: "translateY(40px)",
  },
};
