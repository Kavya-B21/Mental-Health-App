import { BrowserRouter, Routes, Route } from "react-router-dom";
import SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp";
import Home from "./pages/Home";
import RiskAnalysis from "./pages/RiskAnalysis";
import CareGapAnalysis from "./pages/CareGapAnalysis";
import Profile from "./pages/Profile";
import About from "./pages/About";
import Services from "./pages/Services";
import MentalHealthAnalysisPage from "./pages/MentalHealthAnalysisPage";
import GlobalStyles from "./theme/GlobalStyles";
import CombinedAssessment from "./pages/CombinedAssessment";

export default function App() {
  return (
    
    <BrowserRouter>
    <GlobalStyles />
      <Routes>
        <Route path="/" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/home" element={<Home />} />
        <Route path="/risk-analysis" element={<RiskAnalysis />} />
        <Route path="/care-gap-analysis" element={<CombinedAssessment />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/analysis" element={<MentalHealthAnalysisPage />} />

      </Routes>
    </BrowserRouter>
  );
}
