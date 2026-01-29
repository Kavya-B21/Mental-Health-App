import Navbar from "../components/Navbar";
import { useEffect, useRef, useState } from "react";

export default function Services() {
  return (
    <div style={page}>
      <Navbar />

      {/* HERO */}
      <section style={hero}>
        <div style={heroContent}>
          <h1 style={heroTitle}>
            Our <span style={highlight}>Services</span>
          </h1>
          <p style={heroDesc}>
            Empowering individuals and organizations with data-driven insights,
            predictive analytics, and compassionate mental healthcare solutions.
          </p>
        </div>
      </section>

      {/* SERVICES GRID */}
      <section style={servicesSection}>
        <h2 style={sectionTitle}>What We Offer</h2>

        <div style={grid}>
          {[
            {
              title: "Mental Health Risk Analysis",
              desc: "Predictive analytics to identify individuals at risk of mental health challenges using clinical data, screening tools, and behavioral patterns.",
            },
            {
              title: "Care Gap Identification",
              desc: "Detect underserved populations and treatment gaps, enabling healthcare providers to improve care accessibility and compliance.",
            },
            {
              title: "Personalized Insights",
              desc: "AI-powered recommendations tailored to individual mental health needs, promoting early intervention and proactive care.",
            },
            {
              title: "Clinical Decision Support",
              desc: "Support clinicians with data-backed treatment guidance, screening integration, and risk stratification tools.",
            },
            {
              title: "Network Adequacy Analysis",
              desc: "Evaluate provider availability, geographic coverage, and appointment access to optimize mental healthcare delivery.",
            },
            {
              title: "Population Health Analytics",
              desc: "Analyze large-scale trends to guide healthcare policies, interventions, and system-wide improvements.",
            },
          ].map((item, i) => (
            <AnimatedCard
              key={i}
              index={i}
              title={item.title}
              desc={item.desc}
            />
          ))}
        </div>
      </section>
    </div>
  );
}

/* ================= CARD COMPONENT ================= */

function AnimatedCard({ title, desc, index }) {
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
      style={{
        ...card,
        ...(visible ? cardVisible : cardHidden),
        transitionDelay: `${index * 120}ms`,
      }}
    >
      <h3 style={cardTitle}>{title}</h3>
      <p style={cardDesc}>{desc}</p>
    </div>
  );
}

/* ================= STYLES ================= */

const page = {
  minHeight: "100vh",
  background: "linear-gradient(135deg, #f8fffd, #ecfeff)",
  paddingTop: "60px",
};

/* HERO */
const hero = {
  minHeight: "32vh",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  padding: "20px 100px",
  textAlign: "center",
};

const heroContent = {
  maxWidth: "850px",
};

const heroTitle = {
  fontSize: "50px",
  marginBottom: "10px",
  color: "#0f172a",
};

const highlight = {
  color: "#0f766e",
};

const heroDesc = {
  fontSize: "17px",
  lineHeight: "1.7",
  color: "#475569",
};

/* SERVICES SECTION */
const servicesSection = {
  padding: "20px 100px 80px",
};

const sectionTitle = {
  fontSize: "30px",
  marginBottom: "26px",
  textAlign: "center",
  color: "#0f172a",
};

/* GRID */
const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
  gap: "26px",
};

/* CARD */
const card = {
  background: "#ffffff",
  padding: "26px",
  borderRadius: "18px",
  boxShadow: "0 12px 28px rgba(0,0,0,0.08)",
  cursor: "pointer",
  transition: "0.6s ease",
};

const cardHidden = {
  opacity: 0,
  transform: "translateY(50px)",
};

const cardVisible = {
  opacity: 1,
  transform: "translateY(0)",
};

const cardTitle = {
  fontSize: "20px",
  marginBottom: "10px",
  color: "#0f766e",
};

const cardDesc = {
  fontSize: "15px",
  lineHeight: "1.6",
  color: "#475569",
};
