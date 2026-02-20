import React, { useState } from "react";
import { supabase } from "../supabaseClient";

const MentalHealthForm = ({ onResult, onInputs })=> {
  const [form, setForm] = useState({ ALCDAY4: 0, AGE: "" });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [city, setCity] = useState("");
const [state, setState] = useState("");


  const update = (key, value) => {
    setForm(prev => ({ ...prev, [key]: value }));
  };

  const mapAgeToGroup = (age) => {
    if (age >= 18 && age <= 24) return 1;
    if (age <= 29) return 2;
    if (age <= 34) return 3;
    if (age <= 39) return 4;
    if (age <= 44) return 5;
    if (age <= 49) return 6;
    if (age <= 54) return 7;
    if (age <= 59) return 8;
    if (age <= 64) return 9;
    if (age <= 69) return 10;
    if (age <= 74) return 11;
    if (age <= 79) return 12;
    return 13;
  };

  const handleSubmit = async () => {
  try {
    setLoading(true);

    /* ---------------- ML Payload ---------------- */

    const mlPayload = {
  _AGE_G: mapAgeToGroup(Number(form.AGE || 18)),

  _SEX: Number(form._SEX || 1),

  MARITAL: Number(form.MARITAL || 1),
  EMPLOY1: Number(form.EMPLOY1 || 1),
  INCOME3: Number(form.INCOME3 || 1),
  EDUCA: Number(form.EDUCA || 1),

  MEDCOST1: Number(form.MEDCOST1 ?? 0),
  SDHFOOD1: Number(form.SDHFOOD1 || 3),
  SDHBILLS: Number(form.SDHBILLS || 3),

  EXERANY2: Number(form.EXERANY2 ?? 0),
  SMOKE100: Number(form.SMOKE100 ?? 0),

  ALCDAY4: Number(form.ALCDAY4 || 0),

  DIABETE4: Number(form.DIABETES ?? 0),
  HAVARTH4: Number(form.ARTHRITIS ?? 0),

  GENHLTH: Number(form.GENHLTH || 3),
  LSATISFY: Number(form.LSATISFY || 2),
  EMTSUPRT: Number(form.EMTSUPRT || 3),

  city: city || "",
  state: state || ""
};


    /* ---------------- Call ML API ---------------- */

    /* ---------------- Call ML API ---------------- */

const mlResponse = await fetch("http://127.0.0.1:5000/care-gap/self-check", {
  method: "POST",
  headers: {
    "Content-Type": "application/json"
  },
  body: JSON.stringify(mlPayload)
});

if (!mlResponse.ok) {
  throw new Error("ML API Error");
}


    const mlResult = await mlResponse.json();
    setResult(mlResult);
onResult?.(mlResult);   // 🔥 THIS IS THE KEY
onInputs?.(mlPayload);


    /* ---------------- Store In Supabase ---------------- */

    const supaPayload = {
  name: form.NAME || null,
  _age_g: mlPayload._AGE_G,
  _sex: mlPayload._SEX,
  marital: mlPayload.MARITAL,
  employ1: mlPayload.EMPLOY1,
  income3: mlPayload.INCOME3,
  educa: mlPayload.EDUCA,
  medcost1: Boolean(mlPayload.MEDCOST1),
  sdhfood1: mlPayload.SDHFOOD1,
  sdhbills: mlPayload.SDHBILLS,
  exerany2: Boolean(mlPayload.EXERANY2),
  smoke100: Boolean(mlPayload.SMOKE100),
  alcday4: mlPayload.ALCDAY4,
  diabete4: Boolean(mlPayload.DIABETE4),
  havarth4: Boolean(mlPayload.HAVARTH4),
  genhlth: mlPayload.GENHLTH,
  lsatisfy: mlPayload.LSATISFY,
  emtsuprt: mlPayload.EMTSUPRT,
  prediction_result: Math.round(mlResult?.risk_percentage) || null
};


    const { error } = await supabase
      .from("health_inputs_new")
      .insert([supaPayload]);

    if (error) throw error;

    alert("✅ Risk analysis completed successfully!");

  } catch (err) {
  console.error("FULL ERROR:", err);

  alert("API Error: " + err.message);
}
 finally {
    setLoading(false);
  }
};

  const handleReset = () => {
    setForm({ ALCDAY4: 0, AGE: "" });
    setResult(null);
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>

        <h2 style={styles.heading}>🧠 Mental Health Risk Screening</h2>
        <p style={styles.subtitle}>
          Please answer honestly. Your responses help us generate accurate mental health insights.
        </p>

        <div style={styles.formFlow}>

          {/* PERSONAL */}
          <Section title="Personal Information">
            <Input label="Full Name">
              <input style={styles.input} type="text"
                onChange={e => update("NAME", e.target.value)} />
            </Input>

            <Input label="Age">
              <input style={styles.input} type="number"
                onChange={e => update("AGE", e.target.value)} />
            </Input>

            <Choice label="Sex">
              <RadioButton label="Male" active={form._SEX === 1} onClick={() => update("_SEX", 1)} />
              <RadioButton label="Female" active={form._SEX === 2} onClick={() => update("_SEX", 2)} />
            </Choice>

            <Choice label="Marital Status">
              {["Married", "Divorced", "Widowed", "Separated", "Never married", "Unmarried couple"]
                .map((m, i) => (
                  <RadioButton
                    key={i}
                    label={m}
                    active={form.MARITAL === i + 1}
                    onClick={() => update("MARITAL", i + 1)}
                  />
                ))}
            </Choice>
          </Section>

          {/* SOCIOECONOMIC */}
          <Section title="Socioeconomic Factors">
            <Select label="Employment Status" onChange={e => update("EMPLOY1", Number(e.target.value))}>
              <option value="">Select</option>
              <option value="1">Employed</option>
              <option value="2">Self-employed</option>
              <option value="3">Out of work</option>
              <option value="4">Homemaker</option>
              <option value="5">Student</option>
              <option value="6">Retired</option>
              <option value="7">Unable to work</option>
            </Select>

            <Select label="Annual Income" onChange={e => update("INCOME3", Number(e.target.value))}>
              <option value="">Select income range</option>
              <option value="1">&lt; $10,000</option>
              <option value="2">$10k–14,999</option>
              <option value="3">$15k–19,999</option>
              <option value="4">$20k–24,999</option>
              <option value="5">$25k–34,999</option>
              <option value="6">$35k–49,999</option>
              <option value="7">$50k–74,999</option>
              <option value="8">$75k–99,999</option>
              <option value="9">$100k–149,999</option>
              <option value="10">$150k–199,999</option>
              <option value="11">$200k+</option>
            </Select>

            <Select label="Education Level" onChange={e => update("EDUCA", Number(e.target.value))}>
              <option value="">Select</option>
              <option value="1">No schooling</option>
              <option value="2">Elementary</option>
              <option value="3">Some high school</option>
              <option value="4">High school graduate</option>
              <option value="5">Some college</option>
              <option value="6">College graduate</option>
            </Select>
          </Section>

          {/* HEALTH ACCESS */}
          <Section title="Healthcare & Lifestyle">
            <Choice label="Skipped Doctor Visit Due To Cost">
              <RadioButton label="Yes" active={form.MEDCOST1 === 1} onClick={() => update("MEDCOST1", 1)} />
              <RadioButton label="No" active={form.MEDCOST1 === 0} onClick={() => update("MEDCOST1", 0)} />
            </Choice>

            <Choice label="Food Insecurity">
              <RadioButton label="Often" active={form.SDHFOOD1 === 1} onClick={() => update("SDHFOOD1", 1)} />
              <RadioButton label="Sometimes" active={form.SDHFOOD1 === 2} onClick={() => update("SDHFOOD1", 2)} />
              <RadioButton label="Never" active={form.SDHFOOD1 === 3} onClick={() => update("SDHFOOD1", 3)} />
            </Choice>

            <Choice label="Difficulty Paying Bills">
              <RadioButton label="Very" active={form.SDHBILLS === 1} onClick={() => update("SDHBILLS", 1)} />
              <RadioButton label="Somewhat" active={form.SDHBILLS === 2} onClick={() => update("SDHBILLS", 2)} />
              <RadioButton label="Not difficult" active={form.SDHBILLS === 3} onClick={() => update("SDHBILLS", 3)} />
            </Choice>

            <Choice label="Physical Activity (Last 30 Days)">
              <RadioButton label="Yes" active={form.EXERANY2 === 1} onClick={() => update("EXERANY2", 1)} />
              <RadioButton label="No" active={form.EXERANY2 === 0} onClick={() => update("EXERANY2", 0)} />
            </Choice>

            <Choice label="Smoking History">
              <RadioButton label="Smoked 100+ cigarettes" active={form.SMOKE100 === 1} onClick={() => update("SMOKE100", 1)} />
              <RadioButton label="Never smoked" active={form.SMOKE100 === 0} onClick={() => update("SMOKE100", 0)} />
            </Choice>

            <Range label={`Alcohol Consumption Days: ${form.ALCDAY4}`}>
              <input type="range" min="0" max="30" value={form.ALCDAY4}
                style={styles.range}
                onChange={e => update("ALCDAY4", Number(e.target.value))} />
            </Range>
          </Section>

          {/* MEDICAL */}
          <Section title="Medical & Emotional Health">
            <Choice label="Diabetes">
              <RadioButton label="Yes" active={form.DIABETES === 1} onClick={() => update("DIABETES", 1)} />
              <RadioButton label="No" active={form.DIABETES === 0} onClick={() => update("DIABETES", 0)} />
            </Choice>

            <Choice label="Arthritis">
              <RadioButton label="Yes" active={form.ARTHRITIS === 1} onClick={() => update("ARTHRITIS", 1)} />
              <RadioButton label="No" active={form.ARTHRITIS === 0} onClick={() => update("ARTHRITIS", 0)} />
            </Choice>

            <Star label="General Health" value={form.GENHLTH} onChange={v => update("GENHLTH", v)} />

            <Emoji label="Life Satisfaction" value={form.LSATISFY} onChange={v => update("LSATISFY", v)} />

            <Select label="Emotional Support"
              value={form.EMTSUPRT || ""}
              onChange={e => update("EMTSUPRT", Number(e.target.value))}>
              <option value="">Select</option>
              <option value="1">Always</option>
              <option value="2">Usually</option>
              <option value="3">Sometimes</option>
              <option value="4">Rarely</option>
              <option value="5">Never</option>
            </Select>
          </Section>
          <div style={styles.group}>
  <label style={styles.label}>City</label>
  <input
    type="text"
    style={styles.input}
    value={city}
    onChange={(e) => setCity(e.target.value)}
  />
</div>

<div style={styles.group}>
  <label style={styles.label}>State</label>
  <input
    type="text"
    style={styles.input}
    value={state}
    onChange={(e) => setState(e.target.value)}
  />
</div>


        </div>
         

        <div style={styles.actions}>
  <button style={styles.ghost}>Save Draft</button>

  <button
    style={styles.outline}
    type="button"
    onClick={handleReset}
  >
    Reset
  </button>

  <button
    style={styles.submit}
    type="button"
    onClick={handleSubmit}
    disabled={loading}
  >
    {loading ? "Submitting..." : "Submit"}
  </button>
</div>
{result && (
  <div style={styles.resultCard}>
    <h3 style={styles.resultTitle}>🧠 Risk Assessment Result</h3>

    <div style={styles.resultGrid}>
      <ResultItem
        label="Risk Score"
        value={`${result.risk_score}%`}
      />

      <ResultItem
        label="Recommended Action"
        value={result.action}
      />

      <ResultItem
        label="Message"
        value={result.message}
      />
    </div>
  </div>
)}


      </div>
    
    </div>
  );
};

export default MentalHealthForm;

/* ---------- UI Components ---------- */

const Section = ({ title, children }) => (
  <div style={styles.section}>
    <h3 style={styles.sectionTitle}>{title}</h3>
    <div style={styles.sectionContent}>{children}</div>
  </div>
);

const Input = ({ label, children }) => (
  <div>
    <label style={styles.label}>{label}</label>
    {children}
  </div>
);

const Select = ({ label, children, ...props }) => (
  <div>
    <label style={styles.label}>{label}</label>
    <select style={styles.select} {...props}>{children}</select>
  </div>
);

const Choice = ({ label, children }) => (
  <div>
    <label style={styles.label}>{label}</label>
    <div style={styles.radioGroup}>{children}</div>
  </div>
);

const RadioButton = ({ label, active, onClick }) => (
  <button
    type="button"
    onClick={onClick}
    style={{ ...styles.radioBtn, ...(active && styles.radioActive) }}
  >
    {label}
  </button>
);

const Range = ({ label, children }) => (
  <div>
    <label style={styles.label}>{label}</label>
    {children}
  </div>
);


const Star = ({ label, value, onChange }) => (
  <div>
    <label style={styles.label}>{label}</label>
    <div>
      {[1, 2, 3, 4, 5].map(v => (
        <span key={v}
          style={{ ...styles.star, color: value >= v ? "#14b8a6" : "#CBD5E1" }}
          onClick={() => onChange(v)}>★</span>
      ))}
    </div>
  </div>
);

const Emoji = ({ label, value, onChange }) => (
  <div>
    <label style={styles.label}>{label}</label>
    <div style={styles.emojiGroup}>
      {[
        { v: 1, e: "😄", t: "Very satisfied" },
        { v: 2, e: "🙂", t: "Satisfied" },
        { v: 3, e: "😕", t: "Dissatisfied" },
        { v: 4, e: "😞", t: "Very dissatisfied" }
      ].map(item => (
        <div key={item.v}
          onClick={() => onChange(item.v)}
          style={{ ...styles.emojiBox, ...(value === item.v && styles.emojiActive) }}>
          <div style={{ fontSize: 32 }}>{item.e}</div>
          <div style={styles.emojiText}>{item.t}</div>
        </div>
      ))}
    </div>
  </div>
);
const ResultItem = ({ label, value }) => (
  <div style={styles.resultItem}>
    <div style={styles.resultLabel}>{label}</div>
    <div style={styles.resultValue}>{value}</div>
  </div>
);


/* ---------- STYLES ---------- */

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-start",
    padding: 30,
    background: "#0a0f1a",
  },

  card: {
    background: "#0f172a",
    padding: 38,
    width: "92%",
    maxWidth: 900,
    borderRadius: 26,
    border: "1px solid rgba(99,102,241,0.3)",
    boxShadow: "0 25px 60px rgba(99,102,241,0.25)",
  },

  heading: {
    textAlign: "center",
    fontSize: 32,
    fontWeight: 800,
    color: "#e2e8f0",
    marginBottom: 10,
  },

  subtitle: {
    textAlign: "center",
    color: "#94a3b8",
    marginBottom: 32,
  },

  formFlow: {
    display: "flex",
    flexDirection: "column",
    gap: 36,
  },

  section: {
    background: "#111827",
    borderRadius: 20,
    padding: 26,
    border: "1px solid rgba(99,102,241,0.2)",
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: 700,
    marginBottom: 18,
    color: "#818cf8",
  },

  sectionContent: {
    display: "flex",
    flexDirection: "column",
    gap: 18,
  },

  label: {
    fontWeight: 600,
    color: "#cbd5f5",
  },

  input: {
    padding: 12,
    borderRadius: 12,
    border: "1px solid rgba(99,102,241,0.3)",
    background: "#0f172a",
    color: "#e2e8f0",
  },

  select: {
    padding: 12,
    borderRadius: 12,
    border: "1px solid rgba(99,102,241,0.3)",
    background: "#0f172a",
    color: "#e2e8f0",
  },

  range: {
    width: "100%",
    accentColor: "#6366f1",
  },

  radioGroup: {
    display: "flex",
    gap: 12,
    flexWrap: "wrap",
  },

  radioBtn: {
    padding: "10px 18px",
    borderRadius: 16,
    border: "1px solid rgba(99,102,241,0.3)",
    background: "#0f172a",
    color: "#e2e8f0",
    cursor: "pointer",
  },

  radioActive: {
    background: "linear-gradient(135deg,#6366f1,#ec4899)",
    color: "#fff",
    border: "none",
  },

  star: {
    fontSize: 28,
    cursor: "pointer",
    marginRight: 6,
  },

  emojiGroup: {
    display: "flex",
    gap: 14,
    flexWrap: "wrap",
  },

  emojiBox: {
    cursor: "pointer",
    padding: 14,
    borderRadius: 16,
    textAlign: "center",
    width: 110,
    border: "1px solid rgba(99,102,241,0.3)",
    background: "#0f172a",
    color: "#e2e8f0",
  },

  emojiActive: {
    border: "2px solid #6366f1",
    background: "#111827",
  },

  emojiText: {
    fontSize: 12,
    marginTop: 6,
  },

  actions: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: 36,
  },

  ghost: {
    background: "transparent",
    border: "none",
    color: "#818cf8",
    fontWeight: 600,
    cursor: "pointer",
  },

  outline: {
    background: "transparent",
    border: "2px solid #6366f1",
    padding: "10px 22px",
    borderRadius: 30,
    color: "#6366f1",
    fontWeight: 600,
    cursor: "pointer",
  },

  submit: {
    background: "linear-gradient(135deg,#6366f1,#ec4899)",
    color: "#fff",
    border: "none",
    padding: "14px 36px",
    borderRadius: 30,
    fontWeight: 700,
    boxShadow: "0 12px 28px rgba(236,72,153,0.35)",
    cursor: "pointer",
  },

  resultCard: {
    marginTop: 32,
    padding: 26,
    borderRadius: 22,
    background: "#111827",
    border: "1px solid rgba(99,102,241,0.3)",
    boxShadow: "0 10px 30px rgba(99,102,241,0.2)",
  },

  resultTitle: {
    textAlign: "center",
    fontSize: 20,
    fontWeight: 800,
    marginBottom: 18,
    color: "#818cf8",
  },

  resultGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
    gap: 18,
  },

  resultItem: {
    background: "#0f172a",
    padding: 16,
    borderRadius: 16,
    textAlign: "center",
    border: "1px solid rgba(99,102,241,0.2)",
  },

  resultLabel: {
    fontSize: 13,
    fontWeight: 500,
    color: "#94a3b8",
    marginBottom: 6,
  },

  resultValue: {
    fontSize: 18,
    fontWeight: 600,
    color: "#e2e8f0",
  },
};
