import { Smartphone, Apple } from "lucide-react";
import { Button } from "@/components/ui/button";

export const AppDownload = () => {
  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="bg-gradient-hero rounded-3xl overflow-hidden shadow-elegant">
          <div className="grid md:grid-cols-2 gap-8 items-center p-8 md:p-12">
            <div className="text-white space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold font-heading">
                Download Our App
              </h2>
              <p className="text-white/90 text-lg">
                Find your perfect match on the go! Download our mobile app and stay connected with potential partners anytime, anywhere.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  size="lg"
                  className="bg-white text-primary hover:bg-white/90 font-semibold"
                >
                  <Apple className="h-5 w-5 mr-2" />
                  App Store
                </Button>
                <Button
                  size="lg"
                  className="bg-white text-primary hover:bg-white/90 font-semibold"
                >
                  <Smartphone className="h-5 w-5 mr-2" />
                  Google Play
                </Button>
              </div>
            </div>
            
            <div className="hidden md:block">
              <div className="relative h-80 flex items-center justify-center">
                <div className="absolute inset-0 bg-white/10 rounded-3xl backdrop-blur-sm"></div>
                <Smartphone className="h-48 w-48 text-white/80" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
