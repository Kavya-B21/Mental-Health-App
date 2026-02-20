import { useState } from "react";
import { supabase } from "../supabaseClient";
import { useNavigate, Link } from "react-router-dom";
import bgImage from "../assets/login-dark-bg.png";
import Particles from "../components/Particles";

export default function SignIn() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

  const handleSignIn = async (e) => {
    e.preventDefault();
    setMsg("");

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) return setMsg(error.message);

    if (data?.session) navigate("/home");
    else setMsg("Please verify your email before signing in.");
  };

  return (
    <div style={styles.page}>
      <Particles />
      <div style={styles.card}>

        <h2 style={styles.title}>Welcome Back</h2>

        <p style={styles.subtitle}>
          Sign in to continue your mental wellness journey
        </p>

        <form onSubmit={handleSignIn} style={styles.form}>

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
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              style={styles.input}
            />
          </div>

          <button style={styles.btn}>Sign In</button>
        </form>

        {msg && <p style={styles.message}>{msg}</p>}

        <p style={styles.footerText}>
          Don’t have an account?{" "}
          <Link to="/signup" style={styles.link}>
            Create Account
          </Link>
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
          
      `}</style>
    </div>
  );
}

/* ================= DARK THEME STYLES ================= */

/* ================= PREMIUM DARK THEME STYLES ================= */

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

  background: "rgba(15, 23, 42, 0.95)",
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
    fontSize: "34px",
    fontWeight: "800",
    marginBottom: "8px",
    letterSpacing: "0.3px",
    background: "linear-gradient(90deg, #818cf8, #ec4899)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
  },

  subtitle: {
    fontSize: "14px",
    marginBottom: "30px",
    color: "#94a3b8",
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "22px",
  },

  inputGroup: {
    textAlign: "left",
  },

  label: {
    display: "block",
    fontSize: "13px",
    marginBottom: "6px",
    color: "#c7d2fe",
    fontWeight: "500",
  },

  input: {
    width: "100%",
    padding: "15px 18px",
    borderRadius: "16px",
    border: "1px solid rgba(99,102,241,0.35)",
    fontSize: "15px",
    outline: "none",
    transition: "0.25s ease",
    background: "rgba(17,24,39,0.85)",
    color: "#e2e8f0",
  },

  btn: {
    marginTop: "14px",
    padding: "16px",
    borderRadius: "18px",
    border: "none",

    background: "linear-gradient(90deg, #6366f1, #ec4899)",
    color: "#fff",

    fontSize: "16px",
    fontWeight: "700",
    cursor: "pointer",

    transition: "0.3s ease",

    boxShadow: "0 0 20px rgba(236,72,153,0.35)",
  },

  message: {
    marginTop: "14px",
    fontSize: "14px",
    color: "#ec4899",
  },

  footerText: {
    marginTop: "24px",
    fontSize: "14px",
    color: "#94a3b8",
  },

  link: {
    color: "#a5b4fc",
    fontWeight: "600",
    textDecoration: "none",
  },
};
