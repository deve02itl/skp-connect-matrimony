import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Banner } from "@/components/Banner";
import { NewsSection } from "@/components/NewsSection";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { MapPin, Mail, Phone } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const Feedback = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    fullName: "",
    contactNo: "",
    email: "",
    description: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Feedback Submitted",
      description: "Thank you for your feedback. We'll get back to you soon!",
    });
    setFormData({ fullName: "", contactNo: "", email: "", description: "" });
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-primary/5 via-background to-secondary/5">
      <Header />
      <main className="flex-1">
        <Banner title="Contact Us" subtitle="We'd Love to Hear From You" />
        
        {/* Quick Contact Details */}
        <section className="py-12 bg-gradient-card">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-card p-6 rounded-xl shadow-elegant border text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-primary/10 rounded-full mb-4">
                  <MapPin className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-heading font-semibold mb-2">Address</h3>
                <p className="text-sm text-muted-foreground">
                  123 SKP Complex, Ahmedabad<br />Gujarat 380001, India
                </p>
              </div>

              <div className="bg-card p-6 rounded-xl shadow-elegant border text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-secondary/10 rounded-full mb-4">
                  <Phone className="h-6 w-6 text-secondary" />
                </div>
                <h3 className="font-heading font-semibold mb-2">Phone</h3>
                <p className="text-sm text-muted-foreground">
                  +91 98765 43210<br />+91 98765 43211
                </p>
              </div>

              <div className="bg-card p-6 rounded-xl shadow-elegant border text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-accent/10 rounded-full mb-4">
                  <Mail className="h-6 w-6 text-accent" />
                </div>
                <h3 className="font-heading font-semibold mb-2">Email</h3>
                <p className="text-sm text-muted-foreground">
                  info@skpfamily.com<br />support@skpfamily.com
                </p>
              </div>
            </div>
          </div>
        </section>

        <NewsSection />

        {/* Contact Form and Map */}
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4">
                  Get In Touch
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  Fill out the form below and we'll get back to you as soon as possible
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Contact Form */}
                <div className="bg-card p-8 rounded-xl shadow-elegant border">
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-2">
                      <Label htmlFor="fullName">Full Name *</Label>
                      <Input
                        id="fullName"
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        required
                        placeholder="Enter your full name"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="contactNo">Father/Mother Contact No. *</Label>
                      <Input
                        id="contactNo"
                        value={formData.contactNo}
                        onChange={(e) => setFormData({ ...formData, contactNo: e.target.value })}
                        required
                        placeholder="Enter contact number"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">Email *</Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        required
                        placeholder="Enter your email"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="description">Description *</Label>
                      <Textarea
                        id="description"
                        value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        required
                        placeholder="Tell us how we can help..."
                        rows={6}
                      />
                    </div>

                    <Button type="submit" className="w-full" size="lg">
                      Submit Feedback
                    </Button>
                  </form>
                </div>

                {/* Google Map */}
                <div className="bg-card rounded-xl shadow-elegant border overflow-hidden h-[600px]">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d235013.74843419892!2d72.43965495!3d23.0204978!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e848aba5bd449%3A0x4fcedd11614f6516!2sAhmedabad%2C%20Gujarat!5e0!3m2!1sen!2sin!4v1647856789012!5m2!1sen!2sin"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="SKP Family Location"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Feedback;
