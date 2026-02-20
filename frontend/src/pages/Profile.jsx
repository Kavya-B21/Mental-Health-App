import { useEffect, useState } from "react";
import { supabase } from "../supabaseClient";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/navbar";

export default function Profile() {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [avatarUrl, setAvatarUrl] = useState("");
  const [preview, setPreview] = useState(null);
  const [file, setFile] = useState(null);

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      navigate("/");
      return;
    }

    setUser(user);
    setEmail(user.email);

    const { data } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", user.id)
      .single();

    if (data) {
      setName(data.name || "");
      setPhone(data.phone || "");
      setAvatarUrl(data.avatar_url || "");
    }
  };

  const handleFileChange = (e) => {
    const img = e.target.files[0];
    if (!img) return;

    setFile(img);
    setPreview(URL.createObjectURL(img));
  };

  const saveProfile = async () => {
    let uploadedUrl = avatarUrl;

    if (file) {
      const ext = file.name.split(".").pop();
      const filePath = `${user.id}.${ext}`;

      const { error: uploadError } = await supabase.storage
        .from("avatars")
        .upload(filePath, file, { upsert: true });

      if (uploadError) {
        alert(uploadError.message);
        return;
      }

      const { data } = supabase.storage
        .from("avatars")
        .getPublicUrl(filePath);

      uploadedUrl = data.publicUrl;
      setAvatarUrl(uploadedUrl);
    }

    const { error } = await supabase.from("profiles").upsert({
      id: user.id,
      name,
      phone,
      avatar_url: uploadedUrl,
      updated_at: new Date(),
    });

    if (error) alert(error.message);
    else alert("Profile updated successfully!");
  };

  return (
    <div style={styles.page}>
      <Navbar />

      <div style={styles.container}>
        <div style={styles.card}>

          <div style={styles.avatarSection}>
            <div style={styles.avatarGlow}>
              <img
                src={
                  preview ||
                  avatarUrl ||
                  `https://api.dicebear.com/7.x/initials/svg?seed=${email}`
                }
                alt="avatar"
                style={styles.avatar}
              />
            </div>

            <label style={styles.uploadBtn}>
              Update Photo
              <input
                type="file"
                accept="image/*"
                hidden
                onChange={handleFileChange}
              />
            </label>
          </div>

          <h2 style={styles.title}>Profile Settings</h2>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Full Name</label>
            <input
              style={styles.input}
              placeholder="Enter full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Email Address</label>
            <input
              style={styles.inputDisabled}
              value={email}
              disabled
            />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Phone Number</label>
            <input
              style={styles.input}
              placeholder="Enter phone number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </div>

          <button style={styles.saveBtn} onClick={saveProfile}>
            Save Changes
          </button>
        </div>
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

/* ===================== DARK THEME STYLES ===================== */

const styles = {
  page: {
    minHeight: "100vh",
    background: "#0a0f1a",
  },

  container: {
    minHeight: "calc(100vh - 70px)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "40px",
  },

  card: {
    width: "100%",
    maxWidth: "460px",
    padding: "40px",
    borderRadius: "24px",

    background: "rgba(15, 23, 42, 0.92)",
    backdropFilter: "blur(12px)",
    WebkitBackdropFilter: "blur(12px)",

    border: "1px solid rgba(99,102,241,0.35)",
    boxShadow: "0 25px 70px rgba(0,0,0,0.7)",

    textAlign: "center",
    animation: "fadeIn 0.8s ease",
  },

  avatarSection: {
    marginBottom: "16px",
  },

  avatarGlow: {
    width: "120px",
    height: "120px",
    borderRadius: "50%",
    margin: "0 auto 10px",

    background: "linear-gradient(135deg, #6366f1, #ec4899)",
    padding: "3px",
  },

  avatar: {
    width: "100%",
    height: "100%",
    borderRadius: "50%",
    objectFit: "cover",
    border: "4px solid #0f172a",
  },

  uploadBtn: {
    fontSize: "13px",
    color: "#a5b4fc",
    cursor: "pointer",
    display: "inline-block",
    marginBottom: "10px",
  },

  title: {
    fontSize: "28px",
    fontWeight: "800",
    marginBottom: "20px",

    background: "linear-gradient(90deg, #6366f1, #ec4899)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
  },

  inputGroup: {
    textAlign: "left",
    marginBottom: "16px",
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

  inputDisabled: {
    width: "100%",
    padding: "14px 16px",
    borderRadius: "14px",
    border: "1px solid rgba(99,102,241,0.2)",
    fontSize: "15px",
    outline: "none",
    background: "#0f172a",
    color: "#94a3b8",
  },

  saveBtn: {
    width: "100%",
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
};
