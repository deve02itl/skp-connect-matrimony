import { HelpCircle } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "How do I register on SKP Family Matrimony?",
    answer: "Click on the 'Find Now' button or 'Login' button and select 'Register Now'. Fill in the multi-step registration form with your basic details, contact information, and create a secure password. Verify your email/mobile to complete the process.",
  },
  {
    question: "Is my personal information secure?",
    answer: "Yes, we take your privacy very seriously. All personal information is encrypted and stored securely. We have strict verification processes and data protection measures in place to ensure your information remains confidential.",
  },
  {
    question: "How can I search for potential matches?",
    answer: "Use our advanced search feature on the homepage to filter profiles by age, location, education, profession, and other preferences. Our AI-powered recommendation system also suggests compatible matches based on your profile.",
  },
  {
    question: "What are the subscription plans?",
    answer: "We offer various subscription plans to suit different needs. Free members can create profiles and browse matches with limited features. Premium members get unlimited access to contact details, advanced search filters, and priority customer support.",
  },
  {
    question: "How do I verify profiles?",
    answer: "We verify profiles through multiple methods including phone verification, email confirmation, and document verification for premium members. Verified profiles are marked with a badge for your confidence.",
  },
  {
    question: "Can I delete my profile?",
    answer: "Yes, you can delete your profile anytime from your account settings. Once deleted, all your personal information will be permanently removed from our system within 30 days as per our data retention policy.",
  },
  {
    question: "How do I contact customer support?",
    answer: "You can reach our customer support team through multiple channels: email us at support@skpfamily.com, call us at our helpline, or use the live chat feature in the app. We're available 24/7 to assist you.",
  },
  {
    question: "What makes SKP Family Matrimony different?",
    answer: "We focus on the SKP community with verified profiles, personalized matchmaking, and dedicated support. Our platform combines traditional family values with modern technology to help you find your perfect life partner.",
  },
];

export const FAQSection = () => {
  return (
    <section id="faqs" className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full mb-4">
            <HelpCircle className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-primary">
              Got Questions?
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Find answers to common questions about our platform
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-card border rounded-lg px-6 shadow-sm hover:shadow-elegant transition-shadow"
              >
                <AccordionTrigger className="hover:no-underline py-4">
                  <span className="text-left font-heading font-semibold">
                    {faq.question}
                  </span>
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-4">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};
