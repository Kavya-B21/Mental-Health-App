import { useState } from "react";
import { supabase } from "../supabaseClient";
import { useNavigate, Link } from "react-router-dom";
import bgImage from "../assets/login-bg.png";
import cardImage from "../assets/login-card.png";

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
    <div style={page}>
      <div style={overlay}></div>

      <div style={card}>
        {/* LEFT IMAGE */}
        <div style={imagePanel}>
          <img src={cardImage} alt="Mental wellness" style={image} />
        </div>

        {/* RIGHT FORM */}
        <div style={formPanel}>
          <h2 style={title}>Welcome Back</h2>
          <p style={subtitle}>
            Continue your personalized mental wellness journey.
          </p>

          <form onSubmit={handleSignIn} style={form}>
            <input
              type="email"
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={input}
            />

            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              style={input}
            />

            <button style={btn}>Sign In</button>
          </form>

          {msg && <p style={message}>{msg}</p>}

          <p style={footerText}>
            Don’t have an account?{" "}
            <Link to="/signup" style={link}>
              Sign Up
            </Link>
          </p>
        </div>
      </div>

      {/* GLOBAL ANIMATIONS */}
      <style>{`
        @keyframes float {
          0%   { transform: translateY(-6px); }
          50%  { transform: translateY(6px); }
          100% { transform: translateY(-6px); }
        }

        input:focus {
          border-color: #14b8a6;
          box-shadow: 0 0 0 3px rgba(20,184,166,0.25);
        }

        button:hover {
          box-shadow: 0 0 30px rgba(20,184,166,0.6);
          transform: translateY(-1px);
        }
      `}</style>
    </div>
  );
}

/* ================= STYLES ================= */

const page = {
  minHeight: "100vh",
  backgroundImage: `url(${bgImage})`,
  backgroundSize: "cover",
  backgroundPosition: "center",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  position: "relative",
};

const overlay = {
  position: "absolute",
  inset: 0,
  background: "rgba(255,255,255,0.12)",
  backdropFilter: "blur(10px)",
};

const card = {
  position: "relative",
  zIndex: 2,
  width: "92%",
  maxWidth: "1050px",
  height: "600px",
  display: "grid",
  gridTemplateColumns: "1.1fr 1fr",
  background: "rgba(255,255,255,0.95)",
  borderRadius: "30px",
  overflow: "hidden",
  boxShadow: "0 40px 90px rgba(0,0,0,0.25)",
};

/* LEFT IMAGE PANEL */
const imagePanel = {
  background:
    "linear-gradient(135deg, rgba(15,118,110,0.9), rgba(20,184,166,0.9))",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  padding: "12px",   
};

const image = {
  width: "98%",        
  height: "98%",       
  objectFit: "contain",
  borderRadius: "22px",
  animation: "float 6s ease-in-out infinite",
  boxShadow: "0 18px 45px rgba(0,0,0,0.25)",
};


/* RIGHT FORM PANEL */
const formPanel = {
  padding: "70px 60px",
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
};

const title = {
  fontSize: "34px",
  marginBottom: "8px",
  color: "#0f172a",
};

const subtitle = {
  fontSize: "15px",
  marginBottom: "34px",
  color: "#475569",
};

const form = {
  display: "flex",
  flexDirection: "column",
  gap: "16px",
};

const input = {
  padding: "16px 18px",
  borderRadius: "14px",
  border: "1px solid #cbd5f5",
  fontSize: "15px",
  outline: "none",
  transition: "0.25s",
};

const btn = {
  marginTop: "14px",
  padding: "16px",
  borderRadius: "16px",
  border: "none",
  background: "linear-gradient(135deg, #0f766e, #14b8a6)",
  color: "#fff",
  fontSize: "16px",
  fontWeight: "600",
  cursor: "pointer",
  transition: "0.35s",
};

const message = {
  marginTop: "14px",
  fontSize: "14px",
  color: "#0f766e",
};

const footerText = {
  marginTop: "22px",
  fontSize: "14px",
  color: "#64748b",
};

const link = {
  color: "#0f766e",
  fontWeight: "600",
  cursor: "pointer",
  textDecoration: "none",
};
