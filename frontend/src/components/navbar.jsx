import { useNavigate, useLocation } from "react-router-dom";
import { supabase } from "../supabaseClient";

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/");
  };

  return (
    <nav style={navbar}>
      <div style={logoWrap} onClick={() => navigate("/home")}>
        <span style={logoIcon}>🌿</span>
        <span style={logoText}>MindCare</span>
      </div>

      <div style={navLinks}>
        <NavItem
          label="Home"
          path="/home"
          current={location.pathname}
          navigate={navigate}
        />

        <NavItem
          label="About"
          path="/about"
          current={location.pathname}
          navigate={navigate}
        />

        <NavItem
          label="Services"
          path="/services"
          current={location.pathname}
          navigate={navigate}
        />

        <div style={profileWrap} onClick={() => navigate("/profile")}>
          <img
            src="https://api.dicebear.com/7.x/initials/svg?seed=User"
            alt="profile"
            style={profileImg}
          />
        </div>

        <button style={logoutBtn} onClick={handleLogout}>
          Logout
        </button>
      </div>
    </nav>
  );
}

/* -------- Helper Component -------- */

const NavItem = ({ label, path, current, navigate }) => {
  const active = current === path;

  return (
    <span
      onClick={() => navigate(path)}
      style={{
        ...navItem,
        ...(active ? activeNavItem : {}),
      }}
    >
      {label}
      {active && <span style={activeDot} />}
    </span>
  );
};

/* ================= STYLES ================= */

const navbar = {
  position: "fixed",
  top: 0,
  left: 0,
  width: "100%",
  height: "58px",
  padding: "0 60px",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  background: "rgba(255,255,255,0.88)",
  backdropFilter: "blur(12px)",
  WebkitBackdropFilter: "blur(12px)",
  borderBottom: "1px solid rgba(15,118,110,0.12)",
  boxShadow: "0 8px 22px rgba(15,118,110,0.05)",
  zIndex: 1000,
};

const logoWrap = {
  display: "flex",
  alignItems: "center",
  gap: "10px",
  cursor: "pointer",
};

const logoIcon = {
  fontSize: "22px",
};

const logoText = {
  fontSize: "20px",
  fontWeight: 800,
  letterSpacing: "0.5px",
  background: "linear-gradient(135deg,#0f766e,#14b8a6)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
};

const navLinks = {
  display: "flex",
  alignItems: "center",
  gap: "26px",
};

const navItem = {
  position: "relative",
  fontSize: "14px",
  fontWeight: "500",
  cursor: "pointer",
  color: "#334155",
  padding: "6px 2px",
  transition: "0.25s ease",
};

const activeNavItem = {
  color: "#0f766e",
  fontWeight: "600",
};

const activeDot = {
  position: "absolute",
  bottom: "-6px",
  left: "50%",
  transform: "translateX(-50%)",
  width: "6px",
  height: "6px",
  borderRadius: "50%",
  background: "linear-gradient(135deg,#0f766e,#14b8a6)",
};

const profileWrap = {
  width: "36px",
  height: "36px",
  borderRadius: "50%",
  overflow: "hidden",
  border: "2px solid rgba(15,118,110,0.6)",
  cursor: "pointer",
  transition: "0.3s",
};

const profileImg = {
  width: "100%",
  height: "100%",
  objectFit: "cover",
};

const logoutBtn = {
  padding: "8px 20px",
  borderRadius: "20px",
  border: "none",
  background: "linear-gradient(135deg,#0f766e,#14b8a6)",
  color: "#fff",
  fontWeight: "600",
  fontSize: "13px",
  cursor: "pointer",
  boxShadow: "0 8px 18px rgba(15,118,110,0.25)",
  transition: "0.3s",
};
