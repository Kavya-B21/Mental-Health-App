import Navbar from "../components/navbar";
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Services() {
  const navigate = useNavigate();

  return (
    <div style={styles.container}>
      <Navbar />

      {/* HERO */}
      <section style={styles.hero}>
        <div style={styles.heroContent}>
          <h1 style={styles.heroTitle}>
            Our <span style={styles.highlight}>Services</span>
          </h1>

          <p style={styles.heroDesc}>
            Empowering individuals and organizations with intelligent,
            data-driven insights and compassionate mental healthcare solutions.
          </p>
        </div>
      </section>

      {/* SERVICES GRID */}
      <section style={styles.servicesSection}>
        <h2 style={styles.sectionTitle}>What We Offer</h2>

        <div style={styles.grid}>
          {[
            {
              title: "Mental Health Risk Analysis",
              desc: "Predictive analytics to identify individuals at risk of mental health challenges using clinical data, screening tools, and behavioral patterns.",
              route: "/risk-analysis",
            },
            {
              title: "Care Gap Identification",
              desc: "Detect underserved populations and treatment gaps, enabling healthcare providers to improve care accessibility and compliance.",
              route: "/care-gap-analysis",
            },
            {
              title: "Network Adequacy Analysis",
              desc: "Evaluate provider availability, geographic coverage, and appointment access to optimize mental healthcare delivery.",
              route: "/care-gap-analysis",
            },
          ].map((item, i) => (
            <AnimatedCard
              key={i}
              index={i}
              title={item.title}
              desc={item.desc}
              onClick={() => navigate(item.route)}
            />
          ))}
        </div>
      </section>
    </div>
  );
}

/* ================= CARD COMPONENT ================= */

function AnimatedCard({ title, desc, index, onClick }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setVisible(true),
      { threshold: 0.15 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      onClick={onClick}
      style={{
        ...styles.card,
        ...(visible ? styles.cardVisible : styles.cardHidden),
        transitionDelay: `${index * 120}ms`,
      }}
      onMouseEnter={(e) =>
        (e.currentTarget.style.transform = "translateY(-6px) scale(1.03)")
      }
      onMouseLeave={(e) =>
        (e.currentTarget.style.transform = "translateY(0) scale(1)")
      }
    >
      <h3 style={styles.cardTitle}>{title}</h3>
      <p style={styles.cardDesc}>{desc}</p>

      <div style={styles.cardFooter}>
        <span style={styles.exploreText}>Explore Service →</span>
      </div>
    </div>
  );
}

/* ================= DARK THEME STYLES ================= */

const styles = {
  container: {
    minHeight: "100vh",
    background: "#0a0f1a",
    paddingTop: "60px",
  },

  /* HERO */
  hero: {
    minHeight: "34vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "40px 100px",
    textAlign: "center",
  },

  heroContent: {
    maxWidth: "900px",
  },

  heroTitle: {
    fontSize: "54px",
    marginBottom: "12px",
    color: "#e2e8f0",
    fontWeight: 800,
  },

  highlight: {
    background: "linear-gradient(135deg,#6366f1,#ec4899)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
  },

  heroDesc: {
    fontSize: "17px",
    lineHeight: "1.8",
    color: "#94a3b8",
  },

  /* SERVICES SECTION */
  servicesSection: {
    padding: "20px 120px 80px",
  },

  sectionTitle: {
    fontSize: "32px",
    marginBottom: "28px",
    textAlign: "center",
    color: "#818cf8",
    fontWeight: 700,
  },

  /* GRID */
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
    gap: "26px",
  },

  /* CARD */
  card: {
    background: "#0f172a",
    padding: "30px",
    borderRadius: "20px",
    border: "1px solid rgba(99,102,241,0.3)",
    boxShadow: "0 18px 40px rgba(99,102,241,0.18)",
    cursor: "pointer",
    transition: "0.6s ease",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
  },

  cardHidden: {
    opacity: 0,
    transform: "translateY(50px)",
  },

  cardVisible: {
    opacity: 1,
    transform: "translateY(0)",
  },

  cardTitle: {
    fontSize: "21px",
    marginBottom: "10px",
    color: "#818cf8",
    fontWeight: 700,
  },

  cardDesc: {
    fontSize: "15px",
    lineHeight: "1.7",
    color: "#cbd5f5",
  },

  cardFooter: {
    marginTop: "14px",
    borderTop: "1px solid rgba(99,102,241,0.2)",
    paddingTop: "10px",
  },

  exploreText: {
    fontSize: "13px",
    fontWeight: 700,
    color: "#ec4899",
  },
};
