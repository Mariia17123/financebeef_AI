import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { TrustedBy } from "./components/TrustedBy";
import { TrendingServices } from "./components/TrendingServices";
import { AIIntegration } from "./components/AIIntegration";
import { WhyParticipate } from "./components/WhyParticipate";
import { SurveyForm } from "./components/SurveyForm";
import { CtaBanner } from "./components/CtaBanner";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-[#0A0A0A]">
      <Navbar />
      <Hero />
      <TrustedBy />
      <TrendingServices />
      <AIIntegration />
      <WhyParticipate />
      <SurveyForm />
      <CtaBanner />
      <Footer />
    </div>
  );
}