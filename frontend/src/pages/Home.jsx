import { useNavigate } from "react-router-dom";
import { useState } from "react";
import Navbar from "../components/navbar";
import heroImg from "../assets/hero.png";

export default function Home() {
  const navigate = useNavigate();
  const [activeTopic, setActiveTopic] = useState("Anxiety");

  const contentMap = {
    Anxiety: {
      meaning:
        "Anxiety is a mental health condition marked by excessive fear or worry.",
      symptoms: [
        "Constant worrying",
        "Restlessness",
        "Rapid heartbeat",
        "Difficulty concentrating",
        "Sleep problems",
      ],
      overcome: [
        "Meditation",
        "Deep breathing",
        "Physical activity",
        "Reduce caffeine",
        "CBT therapy",
      ],
    },
    Depression: {
      meaning:
        "Depression affects mood, thoughts, and daily functioning.",
      symptoms: [
        "Low mood",
        "Loss of interest",
        "Fatigue",
        "Sleep changes",
        "Hopelessness",
      ],
      overcome: [
        "Therapy",
        "Routine building",
        "Exercise",
        "Journaling",
        "Social connection",
      ],
    },
    "Sleep Issues": {
      meaning:
        "Sleep issues involve difficulty falling or staying asleep.",
      symptoms: [
        "Insomnia",
        "Night awakenings",
        "Fatigue",
        "Poor focus",
        "Irritability",
      ],
      overcome: [
        "Sleep schedule",
        "Limit screen time",
        "Meditation",
        "Relaxation",
        "Healthy bedtime habits",
      ],
    },
    Stress: {
      meaning:
        "Stress is the body's reaction to pressure and overload.",
      symptoms: [
        "Irritability",
        "Muscle tension",
        "Poor focus",
        "Sleep issues",
        "Headaches",
      ],
      overcome: [
        "Time management",
        "Breathing exercises",
        "Physical activity",
        "Hobbies",
        "Social support",
      ],
    },
  };

  return (
    <div style={page}>
      <Navbar />

      {/* HERO */}
      <section style={hero}>
        <div style={heroContent}>
          <h1 style={heading}>
            Mental Health <span style={highlight}>Awareness</span>
          </h1>

          <p style={description}>
            A next-generation mental wellness platform designed to help you
            understand, track, and improve your emotional well-being using
            compassionate, data-driven intelligence.
          </p>

          <div style={ctaGroup}>
            <button style={primaryBtn} onClick={() => navigate("/risk-analysis")}>
              Risk Analysis
            </button>

            <button
              style={secondaryBtn}
              onClick={() => navigate("/care-gap-analysis")}
            >
              Care Gap Analysis
            </button>
          </div>
        </div>

        <div style={heroImgWrap}>
          <img src={heroImg} alt="Mental wellness" style={heroImage} />
        </div>
      </section>

      {/* INSIGHTS */}
      <section style={insightSection}>
        <h2 style={subTitle}>Understand Common Mental Health Concerns</h2>

        <div style={subBtnGroup}>
          {Object.keys(contentMap).map((key) => (
            <button
              key={key}
              style={{
                ...subBtn,
                ...(activeTopic === key ? activeSubBtn : {}),
              }}
              onClick={() => setActiveTopic(key)}
            >
              {key}
            </button>
          ))}
        </div>

        <div style={card}>
          <h3 style={cardTitle}>{activeTopic}</h3>

          <Section title="What it means">
            {contentMap[activeTopic].meaning}
          </Section>

          <ListSection
            title="Common Symptoms"
            data={contentMap[activeTopic].symptoms}
          />

          <ListSection
            title="Ways to Overcome"
            data={contentMap[activeTopic].overcome}
          />
        </div>
      </section>
    </div>
  );
}

/* ---------- Helper Components ---------- */

const Section = ({ title, children }) => (
  <div style={section}>
    <h4 style={sectionTitle}>{title}</h4>
    <p style={cardText}>{children}</p>
  </div>
);

const ListSection = ({ title, data }) => (
  <div style={section}>
    <h4 style={sectionTitle}>{title}</h4>
    <ul style={list}>
      {data.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  </div>
);

/* ---------- STYLES ---------- */

const page = {
  minHeight: "100vh",
  background: "linear-gradient(180deg,#f9fffe,#ecfdf9)",
  paddingTop: "70px",
};

/* HERO */

const hero = {
  display: "grid",
  gridTemplateColumns: "1.1fr 0.9fr",
  alignItems: "center",
  padding: "80px 120px",
  gap: "50px",
};

const heroContent = {};

const heroImgWrap = {
  display: "flex",
  justifyContent: "center",
};

const heroImage = {
  width: "90%",
  animation: "float 6s ease-in-out infinite",
};

const heading = {
  fontSize: "64px",
  fontWeight: "800",
  marginBottom: "22px",
};

const highlight = {
  background: "linear-gradient(135deg,#0f766e,#14b8a6)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
};

const description = {
  fontSize: "18px",
  lineHeight: "1.8",
  marginBottom: "38px",
  color: "#334155",
};

const ctaGroup = {
  display: "flex",
  gap: "18px",
};

const primaryBtn = {
  padding: "14px 36px",
  borderRadius: "30px",
  border: "none",
  background: "linear-gradient(135deg,#0f766e,#14b8a6)",
  color: "#fff",
  fontWeight: "600",
  cursor: "pointer",
  boxShadow: "0 12px 28px rgba(15,118,110,0.35)",
};

const secondaryBtn = {
  padding: "14px 36px",
  borderRadius: "30px",
  border: "2px solid #0f766e",
  background: "transparent",
  color: "#0f766e",
  fontWeight: "600",
  cursor: "pointer",
};

/* INSIGHTS */

const insightSection = {
  padding: "70px 120px",
};

const subTitle = {
  fontSize: "34px",
  marginBottom: "26px",
  textAlign: "center",
};

const subBtnGroup = {
  display: "flex",
  justifyContent: "center",
  gap: "14px",
  flexWrap: "wrap",
  marginBottom: "28px",
};

const subBtn = {
  padding: "12px 26px",
  borderRadius: "22px",
  border: "1px solid #0f766e",
  background: "#fff",
  fontWeight: "500",
  cursor: "pointer",
};

const activeSubBtn = {
  background: "linear-gradient(135deg,#0f766e,#14b8a6)",
  color: "#fff",
};

const card = {
  maxWidth: "900px",
  margin: "auto",
  padding: "38px",
  borderRadius: "26px",
  background: "#ffffff",
  boxShadow: "0 20px 50px rgba(0,0,0,0.08)",
};

const cardTitle = {
  fontSize: "26px",
  marginBottom: "16px",
};

const cardText = {
  fontSize: "16px",
  lineHeight: "1.7",
};

const section = {
  marginBottom: "22px",
};

const sectionTitle = {
  fontSize: "18px",
  color: "#0f766e",
};

const list = {
  paddingLeft: "18px",
  lineHeight: "1.7",
};
