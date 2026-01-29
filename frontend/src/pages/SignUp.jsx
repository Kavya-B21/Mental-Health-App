import { useNavigate } from "react-router-dom";
import { supabase } from "../supabaseClient";
import { useState } from "react";
import cardImage from "../assets/signup.png";
import bgImage from "../assets/bg2.png";

export default function Signup() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignup = async (e) => {
    e.preventDefault();

    const { error } = await supabase.auth.signUp({
      email,
      password,
    });

    if (!error) navigate("/home");
    else alert(error.message);
  };

  return (
    <div style={page}>
      <div style={overlay}></div>

      <div style={card}>
        {/* LEFT IMAGE */}
        <div style={imagePanel}>
          <img
            src={cardImage}
            alt="Mental wellness"
            style={image}
            className="float"
          />
        </div>

        {/* RIGHT FORM */}
        <div style={formPanel}>
          <h2 style={title}>Create Your Account</h2>
          <p style={subtitle}>
            Start your personalized mental wellness journey today.
          </p>

          <form onSubmit={handleSignup} style={form}>
            <input
              type="email"
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={input}
              className="glow-input"
            />

            <input
              type="password"
              placeholder="Create a secure password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              style={input}
              className="glow-input"
            />

            <button style={btn} className="ripple">
              Sign Up
            </button>
          </form>

          <p style={footerText}>
            Already have an account?{" "}
            <span style={link} onClick={() => navigate("/")}>
              Sign In
            </span>
          </p>
        </div>
      </div>

      {/* ANIMATIONS */}
      <style>{cssAnimations}</style>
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
  background:
    "linear-gradient(120deg, rgba(255,255,255,0.25), rgba(255,255,255,0.05))",
  backdropFilter: "blur(6px)",
  animation: "gradientFlow 10s ease infinite",
};

const card = {
  position: "relative",
  zIndex: 2,
  width: "92%",
  maxWidth: "1050px",
  height: "600px",
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  background: "rgba(255,255,255,0.88)",
  borderRadius: "28px",
  overflow: "hidden",
  boxShadow: "0 40px 80px rgba(0,0,0,0.25)",
  backdropFilter: "blur(12px)",
  animation: "fadeUp 0.7s ease",
};

/* LEFT IMAGE PANEL */
const imagePanel = {
  background:
    "linear-gradient(135deg, rgba(15,118,110,0.95), rgba(20,184,166,0.95))",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  padding: "18px",
};

const image = {
  width: "100%",
  height: "100%",
  objectFit: "cover",
  borderRadius: "20px",
  boxShadow: "0 25px 60px rgba(0,0,0,0.25)",
  transform: "scale(1.08)",   // 👈 makes illustration bigger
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
  transition: "0.3s",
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
  position: "relative",
  overflow: "hidden",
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
};

/* ================= ANIMATIONS ================= */

const cssAnimations = `
@keyframes fadeUp {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes float {
  0% { transform: translateY(0px); }
  50% { transform: translateY(-12px); }
  100% { transform: translateY(0px); }
}

.float {
  animation: float 4s ease-in-out infinite;
}

@keyframes gradientFlow {
  0% { filter: hue-rotate(0deg); }
  100% { filter: hue-rotate(25deg); }
}

.glow-input:focus {
  border-color: #14b8a6;
  box-shadow: 0 0 0 3px rgba(20,184,166,0.25);
}

.ripple::after {
  content: "";
  position: absolute;
  inset: 0;
  background: radial-gradient(circle, rgba(255,255,255,0.35) 10%, transparent 10%);
  background-size: 150%;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.ripple:hover::after {
  opacity: 1;
}

.ripple:hover {
  box-shadow: 0 0 25px rgba(20,184,166,0.6);
}
`;
