import { useEffect, useState, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProfileCard } from "./ProfileCard";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import { RegistrationDialog } from "./RegistrationDialog";

const profiles = [
  {
    id: 1,
    name: "Priya Shah",
    age: 28,
    height: "5'4\"",
    weight: "55kg",
    location: "Ahmedabad, Gujarat",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
  },
  {
    id: 2,
    name: "Rahul Patel",
    age: 32,
    height: "5'10\"",
    weight: "75kg",
    location: "Surat, Gujarat",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
  },
  {
    id: 3,
    name: "Ananya Desai",
    age: 26,
    height: "5'3\"",
    weight: "52kg",
    location: "Mumbai, Maharashtra",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=400&fit=crop",
  },
  {
    id: 4,
    name: "Arjun Mehta",
    age: 30,
    height: "6'0\"",
    weight: "80kg",
    location: "Pune, Maharashtra",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop",
  },
  {
    id: 5,
    name: "Kavya Joshi",
    age: 27,
    height: "5'5\"",
    weight: "58kg",
    location: "Vadodara, Gujarat",
    image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=400&h=400&fit=crop",
  },
];

export const RecentProfiles = () => {
  const [registerOpen, setRegisterOpen] = useState(false);
  const autoplayRef = useRef(
    Autoplay({
      delay: 3000,
      stopOnMouseEnter: true,
      stopOnInteraction: false,
    })
  );

  return (
    <section id="gallery" className="py-16 bg-gradient-card">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4">
            Recently Added Profiles
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Discover compatible matches from our growing community
          </p>
        </div>

        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          plugins={[autoplayRef.current]}
          className="w-full"
        >
          <CarouselContent className="-ml-2 md:-ml-4">
            {profiles.map((profile) => (
              <CarouselItem key={profile.id} className="pl-2 md:pl-4 basis-full sm:basis-1/2 lg:basis-1/3 xl:basis-1/4">
                <ProfileCard {...profile} onViewProfile={() => setRegisterOpen(true)} />
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden md:flex" />
          <CarouselNext className="hidden md:flex" />
        </Carousel>
      </div>
      
      <RegistrationDialog open={registerOpen} onOpenChange={setRegisterOpen} />
    </section>
  );
};
