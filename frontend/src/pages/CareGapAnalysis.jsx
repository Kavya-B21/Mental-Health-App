import React, { useState } from "react";

const CareGapForm = ({ riskInputs, careData, setCareData }) => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleSubmit = async () => {
    try {
      if (!careData.consulted) {
        alert("Please select whether you consulted a doctor.");
        return;
      }

      if (careData.consulted === "no" && !careData.text.trim()) {
        alert("Please enter symptoms text.");
        return;
      }

      if (careData.consulted === "yes" && !careData.file) {
        alert("Please upload a medical report image.");
        return;
      }

      setLoading(true);

      let response;

      if (careData.file) {
        const formData = new FormData();

        Object.entries(riskInputs).forEach(([k, v]) =>
          formData.append(k, v)
        );

        formData.append("image", careData.file);

        response = await fetch(
          "http://127.0.0.1:5000/care-gap/self-check",
          {
            method: "POST",
            body: formData,
          }
        );
      } else {
        const payload = {
          ...riskInputs,
          text: careData.text || "",
        };

        response = await fetch(
          "http://127.0.0.1:5000/care-gap/self-check",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(payload),
          }
        );
      }

      const data = await response.json();
      setResult(data);

    } catch (err) {
      console.error(err);
      alert("Submission Failed - check console");
    } finally {
      setLoading(false);
    }
  };

  return (
  <div style={styles.container}>


      <div style={styles.card}>

        <h2 style={styles.title}>🧠 Care Gap Analysis</h2>
        <p style={styles.subtitle}>
          Provide additional information to complete your mental health assessment
        </p>

        <div style={styles.section}>

          <label style={styles.label}>
            Have you consulted a doctor?
          </label>

          <div style={styles.toggleGroup}>
            <button
              style={styles.toggleBtn(careData.consulted === "no")}
              onClick={() =>
                setCareData({ ...careData, consulted: "no" })
              }
            >
              No
            </button>

            <button
              style={styles.toggleBtn(careData.consulted === "yes")}
              onClick={() =>
                setCareData({ ...careData, consulted: "yes" })
              }
            >
              Yes
            </button>
          </div>
        </div>

        {careData.consulted === "no" && (
          <div style={styles.section}>
            <label style={styles.label}>
              Describe Your Symptoms
            </label>

            <textarea
              rows="5"
              style={styles.textarea}
              placeholder="Explain your feelings, duration, and daily impact..."
              value={careData.text}
              onChange={(e) =>
                setCareData({
                  ...careData,
                  text: e.target.value,
                })
              }
            />
          </div>
        )}

        {careData.consulted === "yes" && (
          <div style={styles.section}>
            <label style={styles.label}>
              Upload Medical Report
            </label>

            <input
              type="file"
              accept="image/*"
              style={styles.fileInput}
              onChange={(e) =>
                setCareData({
                  ...careData,
                  file: e.target.files[0],
                })
              }
            />
          </div>
        )}

        <button
          style={styles.submitBtn}
          onClick={handleSubmit}
          disabled={loading}
        >
          {loading ? "Analyzing..." : "Submit All Data"}
        </button>
      </div>

      {/* RESULT SECTION */}

      {result && (
        <div style={styles.resultCard}>

          <h3 style={styles.resultTitle}>
            📊 Final Assessment Result
          </h3>

          <div style={styles.grid}>

            <div style={styles.box}>
              <div style={styles.boxLabel}>Risk Score</div>
              <div style={styles.boxValue}>
                {result.risk_score}%
              </div>
            </div>

            <div style={styles.box}>
              <div style={styles.boxLabel}>Action</div>
              <div style={styles.boxValue}>
                {result.action}
              </div>
            </div>

            {result.urgency && (
              <div style={styles.box}>
                <div style={styles.boxLabel}>Urgency</div>
                <div style={styles.boxValue}>
                  {result.urgency.level}
                </div>
              </div>
            )}

          </div>

          {result.mental_health && (
            <>
              <h4 style={styles.subHeader}>
                Mental Health Breakdown
              </h4>

              <div style={styles.grid}>
                {Object.entries(result.mental_health).map(
                  ([k, v]) => (
                    <div key={k} style={styles.miniBox}>
                      <div style={styles.miniTitle}>{k}</div>
                      <div>Score: {v.score}</div>
                      <div>{v.severity}</div>
                    </div>
                  )
                )}
              </div>
            </>
          )}

          {result.doctors && (
            <>
              <h4 style={styles.subHeader}>
                Recommended Doctors
              </h4>

              <div style={styles.doctorGrid}>
                {result.doctors.map((d) => (
                  <div key={d.NPI} style={styles.doctorCard}>

                    <div style={styles.doctorName}>
                      {d.first_name} {d.last_name}
                    </div>

                    <div>{d.primary_specialty}</div>
                    <div>{d.city}, {d.state}</div>
                    <div>📞 {d.phone}</div>

                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default CareGapForm;

/* ---------- STYLES ---------- */

const styles = {
  container: {
    minHeight: "100vh",
    width: "100%",
    background: "#0a0f1a",       // Dark main background
    padding: 30,
    display: "flex",
    flexDirection: "column",
    alignItems: "center"
  },

  wrapper: {
    width: "100%",
    maxWidth: "1400px",
    margin: "auto"
  },

  card: {
    background: "#0f172a",      // Dark card
    borderRadius: 24,
    padding: 30,
    border: "1px solid rgba(99,102,241,0.3)",
    boxShadow: "0 25px 60px rgba(99,102,241,0.25)",
    maxWidth: 700,
    margin: "auto"
  },

  title: {
    textAlign: "center",
    fontSize: 24,
    fontWeight: 800,
    color: "#818cf8",           // Soft blue
  },

  subtitle: {
    textAlign: "center",
    marginBottom: 20,
    color: "#94a3b8",           // Gray text
  },

  section: {
    marginBottom: 20,
  },

  label: {
    fontWeight: 600,
    display: "block",
    marginBottom: 8,
    color: "#cbd5f5",
  },

  toggleGroup: {
    display: "flex",
    gap: 10,
  },

  toggleBtn: (active) => ({
    flex: 1,
    padding: "10px",
    borderRadius: 20,
    border: active
      ? "2px solid #818cf8"
      : "1px solid rgba(99,102,241,0.3)",
    background: active ? "#111827" : "#0f172a",
    color: active ? "#818cf8" : "#cbd5f5",
    cursor: "pointer",
  }),

  textarea: {
    width: "100%",
    borderRadius: 14,
    padding: 12,
    border: "1px solid rgba(99,102,241,0.3)",
    background: "#0f172a",
    color: "#e2e8f0",
  },

  fileInput: {
    padding: 12,
    borderRadius: 12,
    border: "1px dashed rgba(99,102,241,0.5)",
    color: "#cbd5f5",
    background: "#0f172a"
  },

  submitBtn: {
    width: "100%",
    padding: 14,
    borderRadius: 30,
    background: "linear-gradient(135deg,#6366f1,#ec4899)",   // Blue → Pink gradient
    color: "#fff",
    fontWeight: 700,
    border: "none",
    cursor: "pointer"
  },

  resultCard: {
    marginTop: 30,
    background: "#0f172a",
    padding: 40,
    borderRadius: 26,
    border: "1px solid rgba(99,102,241,0.3)",
    boxShadow: "0 20px 40px rgba(99,102,241,0.2)",
    width: "90%",
    maxWidth: 1200,
    marginLeft: "auto",
    marginRight: "auto"
  },

  resultTitle: {
    textAlign: "center",
    fontSize: 22,
    fontWeight: 800,
    color: "#818cf8",
    marginBottom: 20,
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
    gap: 20,
  },

  box: {
    background: "#111827",
    padding: 20,
    borderRadius: 18,
    textAlign: "center",
    boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
    border: "1px solid rgba(99,102,241,0.2)",
  },

  boxLabel: {
    fontSize: 13,
    color: "rgb(129, 140, 248)",
    marginBottom: 6,
    fontWeight: 600,
  },

  boxValue: {
    fontSize: 20,
    fontWeight: 700,
    color: "#e2e8f0",
  },

  miniBox: {
    background: "#111827",
    padding: 16,
    borderRadius: 16,
    border: "1px solid rgba(99,102,241,0.2)",
    color: "#f17bca",
  },

  doctorGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))",
    gap: 12,
  },

  doctorCard: {
    background: "#111827",
    padding: 18,
    borderRadius: 20,
    border: "1px solid rgba(99,102,241,0.3)",
    color: "#ede2f0",
  },

  doctorName: {
    fontWeight: 800,
    fontSize: 16,
    color: "rgb(129, 140, 248)",
    marginBottom: 6,
  },

  doctorSpecialty: {
    fontSize: 13,
    color: "#cbd5f5",
    marginBottom: 6,
  },

  doctorMeta: {
    fontSize: 12,
    color: "#ae94b8",
  },
};
