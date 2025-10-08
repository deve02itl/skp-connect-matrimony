import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Banner } from "@/components/Banner";
import { RecentProfiles } from "@/components/RecentProfiles";
import { NewsSection } from "@/components/NewsSection";
import { FAQSection } from "@/components/FAQSection";

const FAQsPage = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-primary/5 via-background to-secondary/5">
      <Header />
      <main className="flex-1">
        <Banner title="Frequently Asked Questions" subtitle="Find Answers to Common Questions" />
        
        <RecentProfiles />
        
        <NewsSection />
        
        <FAQSection />
      </main>
      <Footer />
    </div>
  );
};

export default FAQsPage;
