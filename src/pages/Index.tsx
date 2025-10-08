import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { RecentProfiles } from "@/components/RecentProfiles";
import { SuccessStories } from "@/components/SuccessStories";
import { Statistics } from "@/components/Statistics";
import { AppDownload } from "@/components/AppDownload";
import { NewsSection } from "@/components/NewsSection";
import { FAQSection } from "@/components/FAQSection";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden bg-gradient-to-br from-primary/5 via-background to-secondary/5">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <RecentProfiles />
        <SuccessStories />
        <Statistics />
        <AppDownload />
        <NewsSection />
        <FAQSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
