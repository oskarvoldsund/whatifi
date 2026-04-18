import { useState } from "react";
import Header from "./components/Header";
import Onboarding from "./components/Onboarding";
import Dashboard from "./components/Dashboard";
import Marketplace from "./components/Marketplace";

export default function App() {
  const [activeTab, setActiveTab] = useState("onboarding");
  const [profile, setProfile] = useState(null);

  const handleOnboardingComplete = (data) => {
    setProfile(data);
    setActiveTab("dashboard");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onboarded={!!profile}
      />
      <main>
        {activeTab === "onboarding" && (
          <Onboarding onComplete={handleOnboardingComplete} />
        )}
        {activeTab === "dashboard" && profile && (
          <Dashboard profile={profile} />
        )}
        {activeTab === "marketplace" && (
          <Marketplace profile={profile} />
        )}
      </main>
    </div>
  );
}
