import { useNavigate } from "react-router-dom";
import { supabase } from "../supabaseClient";
import { useState } from "react";
import Particles from "../components/Particles";
import bgImage from "../assets/login-dark-bg.png";

export default function Signup() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  const handleSignup = async (e) => {
    e.preventDefault();

    const { error } = await supabase.auth.signUp({
      email,
      password,
    });

    if (!error) navigate("/home");
    else setMsg(error.message);
  };

  return (
    <div style={styles.page}>

      <Particles />

      <div style={styles.card}>

        <h2 style={styles.title}>Create Account</h2>

        <p style={styles.subtitle}>
          Start your mental wellness journey with a secure account
        </p>

        <form onSubmit={handleSignup} style={styles.form}>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Email Address</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={styles.input}
            />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Password</label>
            <input
              type="password"
              placeholder="Create a strong password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              style={styles.input}
            />
          </div>

          <button style={styles.btn}>Create Account</button>
        </form>

        {msg && <p style={styles.message}>{msg}</p>}

        <p style={styles.footerText}>
          Already have an account?{" "}
          <span style={styles.link} onClick={() => navigate("/")}>
            Sign In
          </span>
        </p>

      </div>

      <style>{`
        input:focus {
          border-color: #6366f1;
          box-shadow: 0 0 0 3px rgba(99,102,241,0.3);
        }

        button:hover {
          transform: translateY(-2px);
          box-shadow: 0 0 25px rgba(236,72,153,0.5);
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes floatCard {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
          100% { transform: translateY(0px); }
        }
      `}</style>
    </div>
  );
}

/* ================= DARK THEME STYLES ================= */

const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "20px",

    backgroundImage: `linear-gradient(
      rgba(10,15,26,0.30),
      rgba(10,15,26,0.45)
    ), url(${bgImage})`,

    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    backgroundAttachment: "fixed",

    position: "relative",
    overflow: "hidden",
  },

  card: {
    width: "100%",
    maxWidth: "460px",
    padding: "46px 40px",
    borderRadius: "26px",

    background: "rgba(15, 23, 42, 0.96)",
    backdropFilter: "blur(14px)",
    WebkitBackdropFilter: "blur(14px)",

    border: "1px solid rgba(99,102,241,0.35)",
    boxShadow: "0 25px 70px rgba(0,0,0,0.7)",

    textAlign: "center",
    animation: "fadeIn 0.8s ease, floatCard 6s ease-in-out infinite",

    position: "relative",
    zIndex: 2,
  },

  title: {
    fontSize: "32px",
    fontWeight: "800",
    marginBottom: "8px",
    color: "#e2e8f0",
    background: "linear-gradient(90deg, #6366f1, #ec4899)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
  },

  subtitle: {
    fontSize: "14px",
    marginBottom: "28px",
    color: "#94a3b8",
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "20px",
  },

  inputGroup: {
    textAlign: "left",
  },

  label: {
    display: "block",
    fontSize: "13px",
    marginBottom: "6px",
    color: "#c7d2fe",
  },

  input: {
    width: "100%",
    padding: "14px 16px",
    borderRadius: "14px",
    border: "1px solid rgba(99,102,241,0.3)",
    fontSize: "15px",
    outline: "none",
    transition: "0.25s",
    background: "#111827",
    color: "#e2e8f0",
  },

  btn: {
    marginTop: "12px",
    padding: "15px",
    borderRadius: "16px",
    border: "none",
    background: "linear-gradient(90deg, #6366f1, #ec4899)",
    color: "#fff",
    fontSize: "16px",
    fontWeight: "700",
    cursor: "pointer",
    transition: "0.3s",
  },

  message: {
    marginTop: "14px",
    fontSize: "14px",
    color: "#ec4899",
  },

  footerText: {
    marginTop: "22px",
    fontSize: "14px",
    color: "#94a3b8",
  },

  link: {
    color: "#a5b4fc",
    fontWeight: "600",
    textDecoration: "none",
    cursor: "pointer",
  },
};
