
import Navbar from "@/components/landing/Navbar";
import Hero from "@/components/landing/Hero";
import ImpactStats from "@/components/landing/ImpactStats";
import HowItWorks from "@/components/landing/HowItWorks";
import ReportCategories from "@/components/landing/ReportCategories";
import RecentReports from "@/components/landing/RecentReports";
import CommunityImpact from "@/components/landing/CommunityImpact";
import FinalCTA from "@/components/landing/FinalCTA";
import Footer from "@/components/landing/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />
      <Hero />
      <ImpactStats />
      <HowItWorks />
      <ReportCategories />
      <RecentReports />
      <CommunityImpact />
      <FinalCTA />
      <Footer />
    </main>
  );
}
