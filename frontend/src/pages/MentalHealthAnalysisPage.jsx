import React, { useState } from "react";
import RiskAnalysis from "./RiskAnalysis";
import CareGapAnalysis from "./CareGapAnalysis";


const MentalHealthAnalysisPage = () => {
  const [riskInputs, setRiskInputs] = useState(null);
  const [riskResult, setRiskResult] = useState(null);
  const [showCareGap, setShowCareGap] = useState(false);

  const [careData, setCareData] = useState({
    consulted: "",
    text: "",
    file: null
  });

  return (
    <>
      <RiskAnalysis
        onResult={setRiskResult}
        onInputs={setRiskInputs}
      />

      {riskResult?.action === "Once consider taking Care Gap Analysis" &&
        !showCareGap && (
          <div style={{ textAlign: "center", marginTop: 24 }}>
            <button
              onClick={() => setShowCareGap(true)}
              style={{
                padding: "14px 28px",
                borderRadius: 30,
                background: "linear-gradient(135deg,#0f766e,#14b8a6)",
                color: "#fff",
                fontWeight: 700,
                border: "none",
                cursor: "pointer"
              }}
            >
              Proceed to Care Gap Analysis
            </button>
          </div>
        )}

      {showCareGap && (
  <CareGapAnalysis
    riskInputs={riskInputs}
    careData={careData}
    setCareData={setCareData}
  />
)}


    </>
  );
};

export default MentalHealthAnalysisPage;
