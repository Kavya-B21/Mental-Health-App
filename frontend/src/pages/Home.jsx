import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import Navbar from "../components/navbar";
import Button from "../components/ui/Button";
import { motion } from "framer-motion";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  LineElement,
  PointElement
} from "chart.js";

import { Bar, Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend
);
export default function Home() {
  const navigate = useNavigate();
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(true);
  }, []);

  return (
    <div style={styles.page}>
      <Navbar />

      {/* HERO */}
      <section
        style={{
          ...styles.hero,
          opacity: loaded ? 1 : 0,
          transform: loaded ? "translateY(0)" : "translateY(40px)",
        }}
      >
        <div style={styles.heroContent}>
          <h1 style={styles.heading}>
            Understanding Mental Health  
            <span style={styles.gradient}> Made Simple</span>
          </h1>

          <p style={styles.description}>
            A modern platform that helps you understand your mental well-being  
            with clarity, privacy, and intelligent insights — without judgment,  
            labels, or complexity.
          </p>

          <div style={styles.ctaGroup}>
            <Button onClick={() => navigate("/risk-analysis")}>
              Begin Assessment
            </Button>

            <Button variant="secondary" onClick={() => navigate("/care-gap-analysis")}>
              Learn More
            </Button>
          </div>
        </div>
      </section>

      {/* PROBLEM STATEMENT */}
      
      {/* REAL DATA VISUALIZATION SECTION */}
      <AnimatedSection title="Mental Health – Global Reality">

        <p style={styles.chartIntro}>
          These statistics are based on publicly reported global mental health data  
          from organizations like WHO and Our World in Data.
        </p>

        <div style={styles.chartGrid}>

          <div style={styles.chartCard}>
            <h3 style={styles.chartTitle}>Global Prevalence of Mental Health Conditions</h3>

            <Bar
              data={{
                labels: ["Anxiety", "Depression", "Bipolar", "Schizophrenia", "Eating Disorders"],
                datasets: [
                  {
                    label: "Estimated Global Prevalence (%)",
                    data: [4.0, 3.8, 0.6, 0.3, 0.4],
                    backgroundColor: [
                      "#6366f1",
                      "#ec4899",
                      "#3b82f6",
                      "#22c55e",
                      "#f97316"
                    ]
                  }
                ]
              }}
            />

            <p style={styles.dataSource}>
              Source: WHO Global Health Estimates (approximate prevalence rates)
            </p>
          </div>

          <div style={styles.chartCard}>
            <h3 style={styles.chartTitle}>Rise of Student Anxiety Over Years</h3>

            <Line
              data={{
                labels: ["2015", "2017", "2019", "2021", "2023"],
                datasets: [
                  {
                    label: "Reported Anxiety Among Students (%)",
                    data: [25, 30, 35, 42, 48],
                    borderColor: "#ec4899",
                    backgroundColor: "#ec4899",
                    tension: 0.4
                  }
                ]
              }}
            />

            <p style={styles.dataSource}>
              Source: Multiple academic mental health surveys (college student mental health reports)
            </p>
          </div>

        </div>
        </AnimatedSection>
    
      {/* PLATFORM EXPLANATION */}
      {/* MENTAL HEALTH EDUCATION SECTION */}
<AnimatedSection title="Understanding Mental Health – In Real Life">

  <p style={styles.eduIntro}>
    Mental health is not just about disorders — it’s about how you think, feel, and function every day.  
    Small struggles often build up silently. Recognizing them early makes all the difference.
  </p>

  <div style={styles.topicContainer}>

    <div style={styles.topicBlock}>
      <h3 style={styles.topicTitle}>Stress</h3>
      <p style={styles.topicText}>
        Stress is a natural response to pressure.  
        When it becomes constant, it affects focus, sleep, and emotional balance.  
        Understanding your stress patterns is the first step toward managing them.
      </p>
    </div>

    <div style={styles.topicBlock}>
      <h3 style={styles.topicTitle}>Anxiety</h3>
      <p style={styles.topicText}>
        Anxiety is more than occasional worry.  
        It can show up as racing thoughts, overthinking, or physical restlessness.  
        Identifying anxiety early helps prevent it from controlling daily life.
      </p>
    </div>

    <div style={styles.topicBlock}>
      <h3 style={styles.topicTitle}>Low Mood & Depression</h3>
      <p style={styles.topicText}>
        Feeling low occasionally is normal.  
        But when sadness, loss of motivation, or emotional numbness last too long,  
        it may signal a deeper concern that deserves attention and care.
      </p>
    </div>

    <div style={styles.topicBlock}>
      <h3 style={styles.topicTitle}>Sleep Problems</h3>
      <p style={styles.topicText}>
        Poor sleep is often the earliest sign of mental strain.  
        Difficulty falling asleep, frequent waking, or constant fatigue  
        can indicate emotional overload.
      </p>
    </div>

    <div style={styles.topicBlock}>
      <h3 style={styles.topicTitle}>Burnout</h3>
      <p style={styles.topicText}>
        Burnout happens when mental and emotional energy is exhausted.  
        It affects students, professionals, and caregivers alike.  
        Recognizing burnout early prevents long-term impact.
      </p>
    </div>

  </div>

  <p style={styles.eduOutro}>
    Our platform helps you recognize these signals early and convert them into meaningful insights —  
    so mental health becomes something you understand, not fear.
  </p>

</AnimatedSection>


      {/* FINAL CTA */}
      <section style={styles.final}>
        <h2 style={styles.finalTitle}>
          Your Mental Health Journey Starts With One Step
        </h2>

        <p style={styles.finalText}>
          No pressure. No expectations.  
          Just a simple way to check in with yourself.
        </p>

        <Button onClick={() => navigate("/risk-analysis")}>
          Start Now
        </Button>
      </section>
    </div>
  );
}

/* ====== ANIMATED COMPONENTS ====== */

const AnimatedBlock = ({ title, text }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section
      style={{
        ...styles.block,
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(50px)",
      }}
    >
      <h2 style={styles.blockTitle}>{title}</h2>
      <p style={styles.blockText}>{text}</p>
    </section>
  );
};

const AnimatedSection = ({ title, children }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 300);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section
      style={{
        ...styles.section,
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(40px)",
      }}
    >
      <h2 style={styles.sectionTitle}>{title}</h2>
      {children}
    </section>
  );
};

const ValueCard = ({ title, text }) => (
  <div style={styles.card}>
    <h3 style={styles.cardTitle}>{title}</h3>
    <p style={styles.cardText}>{text}</p>
  </div>
);

const Outcome = ({ text }) => (
  <div style={styles.outcome}>{text}</div>
);

/* ====== STYLES ====== */

const styles = {
  page: {
    minHeight: "100vh",
    background: "#0a0f1a",
    paddingTop: "70px",
  },

  hero: {
    padding: "110px 120px",
    textAlign: "center",
    transition: "all 1s ease",
  },

  heroContent: {
    maxWidth: 1000,
    margin: "auto",
  },

  heading: {
    fontSize: "66px",
    fontWeight: "900",
    marginBottom: "22px",
    color: "#e2e8f0",
  },

  gradient: {
    background: "linear-gradient(90deg, #6366f1, #ec4899, #3b82f6)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
  },

  description: {
    fontSize: "18px",
    lineHeight: "1.9",
    color: "#94a3b8",
    marginBottom: "36px",
  },

  ctaGroup: {
    display: "flex",
    gap: 18,
    justifyContent: "center",
  },

  block: {
    padding: "80px 120px",
    textAlign: "center",
    transition: "all 0.9s ease",
  },

  blockTitle: {
    fontSize: "34px",
    color: "#e2e8f0",
    marginBottom: 16,
  },

  blockText: {
    fontSize: "17px",
    color: "#c7d2fe",
    maxWidth: 900,
    margin: "auto",
    lineHeight: 1.9,
  },

  section: {
    padding: "70px 120px",
    transition: "all 0.9s ease",
  },

  sectionTitle: {
    fontSize: "32px",
    textAlign: "center",
    marginBottom: 36,
    color: "#e2e8f0",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
    gap: 22,
  },

  card: {
    background: "#0f172a",
    padding: 26,
    borderRadius: 18,
    border: "1px solid rgba(99,102,241,0.3)",
  },

  cardTitle: {
    color: "#a5b4fc",
    marginBottom: 8,
  },

  cardText: {
    color: "#c7d2fe",
    lineHeight: 1.7,
  },

  outcomeGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: 16,
  },

  outcome: {
    background: "#111827",
    padding: 18,
    borderRadius: 16,
    textAlign: "center",
    color: "#c7d2fe",
  },
  
  chartIntro: {
    textAlign: "center",
    color: "#c7d2fe",
    marginBottom: 20,
  },

  chartGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(400px, 1fr))",
    gap: 30,
  },

  chartCard: {
    background: "#0f172a",
    padding: 24,
    borderRadius: 18,
    border: "1px solid rgba(99,102,241,0.3)",
  },

  chartTitle: {
    color: "#a5b4fc",
    marginBottom: 10,
  },

  dataSource: {
    fontSize: 12,
    color: "#94a3b8",
    marginTop: 10,
  },

  final: {
    padding: "100px",
    textAlign: "center",
  },

  finalTitle: {
    fontSize: "38px",
    color: "#e2e8f0",
  },

  finalText: {
    color: "#94a3b8",
    marginBottom: 30,
  },
  eduIntro: {
  color: "#c7d2fe",
  fontSize: "17px",
  textAlign: "center",
  maxWidth: 900,
  margin: "0 auto 40px auto",
  lineHeight: 1.9,
},

topicContainer: {
  display: "flex",
  flexDirection: "column",
  gap: 24,
  maxWidth: 1000,
  margin: "auto",
},

topicBlock: {
  background: "#0f172a",
  padding: 24,
  borderRadius: 18,
  border: "1px solid rgba(99,102,241,0.25)",
  boxShadow: "0 12px 28px rgba(0,0,0,0.2)",
  transition: "all 0.4s ease",
},

topicTitle: {
  fontSize: "20px",
  color: "#a5b4fc",
  marginBottom: 8,
},

topicText: {
  color: "#c7d2fe",
  lineHeight: 1.8,
  fontSize: "16px",
},

eduOutro: {
  color: "#94a3b8",
  fontSize: "16px",
  textAlign: "center",
  marginTop: 40,
  maxWidth: 900,
  marginLeft: "auto",
  marginRight: "auto",
  lineHeight: 1.8,
},

};
