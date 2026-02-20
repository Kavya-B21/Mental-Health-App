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
    <nav style={styles.navbar}>
      <div style={styles.logoWrap} onClick={() => navigate("/home")}>
        <span style={styles.logoIcon}>🧠</span>
        <span style={styles.logoText}>MindCare</span>
      </div>

      <div style={styles.navLinks}>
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

        <div
          style={styles.profileWrap}
          onClick={() => navigate("/profile")}
          onMouseEnter={(e) =>
            (e.currentTarget.style.boxShadow =
              "0 0 12px rgba(99,102,241,0.5)")
          }
          onMouseLeave={(e) => (e.currentTarget.style.boxShadow = "none")}
        >
          <img
            src="https://api.dicebear.com/7.x/initials/svg?seed=User"
            alt="profile"
            style={styles.profileImg}
          />
        </div>

        <button
          style={styles.logoutBtn}
          onClick={handleLogout}
          onMouseEnter={(e) =>
            (e.currentTarget.style.transform = "translateY(-2px)")
          }
          onMouseLeave={(e) =>
            (e.currentTarget.style.transform = "translateY(0)")
          }
        >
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
        ...styles.navItem,
        ...(active ? styles.activeNavItem : {}),
      }}
      onMouseEnter={(e) =>
        (e.currentTarget.style.color = "#818cf8")
      }
      onMouseLeave={(e) =>
        (e.currentTarget.style.color = active ? "#818cf8" : "#cbd5f5")
      }
    >
      {label}

      {active && <span style={styles.activeDot} />}
    </span>
  );
};

/* ================= STYLES - DARK THEME ================= */

const styles = {
  navbar: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "60px",
    padding: "0 70px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",

    background: "rgba(10,15,30,0.85)",
    backdropFilter: "blur(12px)",
    WebkitBackdropFilter: "blur(12px)",

    borderBottom: "1px solid rgba(99,102,241,0.25)",
    boxShadow: "0 10px 30px rgba(0,0,0,0.4)",

    zIndex: 1000,
  },

  logoWrap: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    cursor: "pointer",
  },

  logoIcon: {
    fontSize: "24px",
  },

  logoText: {
    fontSize: "21px",
    fontWeight: 800,
    letterSpacing: "0.6px",
    background: "linear-gradient(135deg,#6366f1,#ec4899)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
  },

  navLinks: {
    display: "flex",
    alignItems: "center",
    gap: "28px",
  },

  navItem: {
    position: "relative",
    fontSize: "14px",
    fontWeight: "500",
    cursor: "pointer",
    color: "#cbd5f5",
    padding: "6px 4px",
    transition: "0.25s ease",
  },

  activeNavItem: {
    color: "#818cf8",
    fontWeight: "600",
  },

  activeDot: {
    position: "absolute",
    bottom: "-6px",
    left: "50%",
    transform: "translateX(-50%)",
    width: "8px",
    height: "8px",
    borderRadius: "50%",
    background: "linear-gradient(135deg,#6366f1,#ec4899)",
    boxShadow: "0 0 10px rgba(236,72,153,0.8)",
  },

  profileWrap: {
    width: "38px",
    height: "38px",
    borderRadius: "50%",
    overflow: "hidden",
    border: "2px solid rgba(99,102,241,0.6)",
    cursor: "pointer",
    transition: "0.3s ease",
  },

  profileImg: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
  },

  logoutBtn: {
    padding: "8px 22px",
    borderRadius: "22px",
    border: "none",
    background: "linear-gradient(135deg,#6366f1,#ec4899)",
    color: "#fff",
    fontWeight: "700",
    fontSize: "13px",
    cursor: "pointer",
    boxShadow: "0 10px 22px rgba(99,102,241,0.4)",
    transition: "0.3s ease",
  },
};
