import ScrollProgress from "./components/ScrollProgress";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import WhatVortixIs from "./components/WhatVortixIs";
import Architecture from "./components/Architecture";
import CapabilityMap from "./components/CapabilityMap";
import BuildVsIntegrate from "./components/BuildVsIntegrate";
import TransactionFlow from "./components/TransactionFlow";
import FirstRelease from "./components/FirstRelease";
import Roadmap from "./components/Roadmap";
import IntegrationProcess from "./components/IntegrationProcess";
import SecurityDevOps from "./components/SecurityDevOps";
import TechStack from "./components/TechStack";
import Risks from "./components/Risks";
import FounderQuestions from "./components/FounderQuestions";
import FinalCta from "./components/FinalCta";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="bg-white">
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <WhatVortixIs />
        <Architecture />
        <CapabilityMap />
        <BuildVsIntegrate />
        <TransactionFlow />
        <FirstRelease />
        <Roadmap />
        <IntegrationProcess />
        <SecurityDevOps />
        <TechStack />
        <Risks />
        <FounderQuestions />
      </main>
      <FinalCta />
      <Footer />
    </div>
  );
}
