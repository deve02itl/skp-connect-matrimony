import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Banner } from "@/components/Banner";
import { Heart, Users, Award, Shield } from "lucide-react";

const AboutUs = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-primary/5 via-background to-secondary/5">
      <Header />
      <main className="flex-1">
        <Banner title="About Us" subtitle="Know More About SKP Family" />
        
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="prose prose-lg max-w-none">
                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  Welcome to <strong className="text-foreground">SKP Family Matrimony</strong>, where we believe in creating meaningful connections that last a lifetime. Since our inception, we have been dedicated to helping individuals find their perfect life partners within the SKP community.
                </p>
                
                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  Our platform is built on the pillars of trust, authenticity, and respect for traditional values while embracing modern technology. We understand that finding the right match is one of life's most important decisions, and we're here to make that journey smooth, secure, and successful.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-12">
                  <div className="bg-card p-6 rounded-xl shadow-elegant border">
                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-primary/10 rounded-lg">
                        <Heart className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-heading font-semibold text-xl mb-2">Our Mission</h3>
                        <p className="text-muted-foreground">
                          To unite hearts and families by providing a trusted platform that respects tradition while embracing innovation.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-card p-6 rounded-xl shadow-elegant border">
                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-secondary/10 rounded-lg">
                        <Users className="h-6 w-6 text-secondary" />
                      </div>
                      <div>
                        <h3 className="font-heading font-semibold text-xl mb-2">Our Vision</h3>
                        <p className="text-muted-foreground">
                          To be the most trusted matrimonial service, creating thousands of successful marriages within our community.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-card p-6 rounded-xl shadow-elegant border">
                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-accent/10 rounded-lg">
                        <Shield className="h-6 w-6 text-accent" />
                      </div>
                      <div>
                        <h3 className="font-heading font-semibold text-xl mb-2">Our Values</h3>
                        <p className="text-muted-foreground">
                          Trust, authenticity, privacy, and commitment to helping you find your perfect match with complete security.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-card p-6 rounded-xl shadow-elegant border">
                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-primary/10 rounded-lg">
                        <Award className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-heading font-semibold text-xl mb-2">Our Commitment</h3>
                        <p className="text-muted-foreground">
                          Dedicated support throughout your journey, from registration to finding your life partner and beyond.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  With thousands of successful marriages and countless happy families, we take pride in being a part of your love story. Our team works tirelessly to ensure that every profile on our platform is genuine, verified, and matches your preferences.
                </p>

                <p className="text-lg text-muted-foreground leading-relaxed">
                  Join us today and take the first step towards finding your perfect match. Let SKP Family Matrimony be your trusted companion in this beautiful journey of finding love and companionship.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default AboutUs;
