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
    <div style={page}>
      <Navbar />

      <div style={container}>
        <div style={card}>
          <div style={avatarWrap}>
            <img
              src={
                preview ||
                avatarUrl ||
                `https://api.dicebear.com/7.x/initials/svg?seed=${email}`
              }
              alt="avatar"
              style={avatar}
            />
          </div>

          <label style={uploadBtn}>
            Add / Change Profile Picture
            <input
              type="file"
              accept="image/*"
              hidden
              onChange={handleFileChange}
            />
          </label>

          <h2 style={title}>My Profile</h2>

          <input
            style={input}
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input style={inputDisabled} value={email} disabled />

          <input
            style={input}
            placeholder="Phone"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />

          <button style={saveBtn} onClick={saveProfile}>
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}

/* ---------------- STYLES ---------------- */

const page = {
  minHeight: "100vh",
  background: "linear-gradient(135deg,#f0fdfa,#ecfeff)",
};

const container = {
  minHeight: "calc(100vh - 70px)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  padding: "40px",
};

const card = {
  width: "100%",
  maxWidth: "420px",
  background: "#fff",
  padding: "32px",
  borderRadius: "18px",
  boxShadow: "0 15px 40px rgba(0,0,0,0.12)",
  textAlign: "center",
};

const avatarWrap = {
  display: "flex",
  justifyContent: "center",
  marginBottom: "12px",
};

const avatar = {
  width: "100px",
  height: "100px",
  borderRadius: "50%",
  border: "4px solid #0f766e",
  objectFit: "cover",
};

const uploadBtn = {
  fontSize: "13px",
  color: "#0f766e",
  cursor: "pointer",
  marginBottom: "16px",
  display: "inline-block",
};

const title = {
  marginBottom: "18px",
  color: "#0f172a",
};

const input = {
  width: "100%",
  padding: "12px",
  marginBottom: "12px",
  borderRadius: "10px",
  border: "1px solid #cbd5e1",
};

const inputDisabled = {
  ...input,
  background: "#f1f5f9",
};

const saveBtn = {
  width: "100%",
  padding: "14px",
  borderRadius: "12px",
  border: "none",
  background: "#0f766e",
  color: "#fff",
  fontWeight: 600,
  cursor: "pointer",
};
