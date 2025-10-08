import { useState } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Banner } from "@/components/Banner";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";
import { Button } from "@/components/ui/button";

interface GalleryImage {
  id: number;
  url: string;
  title: string;
}

interface GalleryEvent {
  id: string;
  name: string;
  images: GalleryImage[];
}

const galleryEvents: GalleryEvent[] = [
  {
    id: "wedding-2024",
    name: "Weddings 2024",
    images: [
      { id: 1, url: "https://images.unsplash.com/photo-1519741497674-611481863552?w=800&h=600&fit=crop", title: "Beautiful Wedding Ceremony" },
      { id: 2, url: "https://images.unsplash.com/photo-1606800052052-a08af7148866?w=800&h=600&fit=crop", title: "Traditional Rituals" },
      { id: 3, url: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800&h=600&fit=crop", title: "Happy Couple" },
      { id: 4, url: "https://images.unsplash.com/photo-1591604466107-ec97de577aff?w=800&h=600&fit=crop", title: "Family Celebration" },
      { id: 5, url: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=800&h=600&fit=crop", title: "Wedding Decorations" },
      { id: 6, url: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=800&h=600&fit=crop", title: "Couple Portrait" },
    ],
  },
  {
    id: "events-2024",
    name: "Community Events 2024",
    images: [
      { id: 7, url: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=800&h=600&fit=crop", title: "Community Gathering" },
      { id: 8, url: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=800&h=600&fit=crop", title: "Cultural Event" },
      { id: 9, url: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800&h=600&fit=crop", title: "Festival Celebration" },
      { id: 10, url: "https://images.unsplash.com/photo-1478146896981-b80fe463b330?w=800&h=600&fit=crop", title: "Traditional Dance" },
    ],
  },
  {
    id: "meetups-2023",
    name: "Meetups 2023",
    images: [
      { id: 11, url: "https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&h=600&fit=crop", title: "First Meetup" },
      { id: 12, url: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800&h=600&fit=crop", title: "Group Discussion" },
      { id: 13, url: "https://images.unsplash.com/photo-1543269865-cbf427effbad?w=800&h=600&fit=crop", title: "Community Building" },
    ],
  },
];

const Gallery = () => {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentEventImages, setCurrentEventImages] = useState<GalleryImage[]>([]);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const openLightbox = (images: GalleryImage[], index: number) => {
    setCurrentEventImages(images);
    setCurrentImageIndex(index);
    setLightboxOpen(true);
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % currentEventImages.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + currentEventImages.length) % currentEventImages.length);
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-primary/5 via-background to-secondary/5">
      <Header />
      <main className="flex-1">
        <Banner title="Gallery" subtitle="Capturing Beautiful Moments" />
        
        <section className="py-16 bg-background">
          <div className="container mx-auto px-4">
            <Tabs defaultValue={galleryEvents[0].id} className="w-full">
              <TabsList className="w-full flex flex-wrap justify-center mb-8 h-auto bg-muted/50 p-2 gap-2">
                {galleryEvents.map((event) => (
                  <TabsTrigger 
                    key={event.id} 
                    value={event.id}
                    className="px-6 py-3 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
                  >
                    {event.name}
                  </TabsTrigger>
                ))}
              </TabsList>
              
              {galleryEvents.map((event) => (
                <TabsContent key={event.id} value={event.id}>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {event.images.map((image, index) => (
                      <div
                        key={image.id}
                        className="group relative overflow-hidden rounded-xl shadow-elegant hover:shadow-hover transition-all duration-300 cursor-pointer"
                        onClick={() => openLightbox(event.images, index)}
                      >
                        <img
                          src={image.url}
                          alt={image.title}
                          className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-colors duration-300 flex items-center justify-center">
                          <ZoomIn className="h-12 w-12 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        </div>
                        <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
                          <p className="text-white font-medium text-center">{image.title}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </TabsContent>
              ))}
            </Tabs>
          </div>
        </section>
      </main>
      <Footer />

      {/* Lightbox */}
      <Dialog open={lightboxOpen} onOpenChange={setLightboxOpen}>
        <DialogContent className="max-w-5xl max-h-[90vh] p-0 bg-black border-none">
          <div className="relative w-full h-full flex items-center justify-center">
            <Button
              variant="ghost"
              size="icon"
              className="absolute top-4 right-4 z-50 text-white hover:bg-white/20"
              onClick={() => setLightboxOpen(false)}
            >
              <X className="h-6 w-6" />
            </Button>
            
            {currentEventImages.length > 0 && (
              <>
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute left-4 z-50 text-white hover:bg-white/20"
                  onClick={prevImage}
                >
                  <ChevronLeft className="h-8 w-8" />
                </Button>
                
                <div className="p-8">
                  <img
                    src={currentEventImages[currentImageIndex].url}
                    alt={currentEventImages[currentImageIndex].title}
                    className="max-h-[80vh] max-w-full object-contain"
                  />
                  <p className="text-white text-center mt-4 text-lg">
                    {currentEventImages[currentImageIndex].title}
                  </p>
                  <p className="text-white/70 text-center text-sm mt-2">
                    {currentImageIndex + 1} / {currentEventImages.length}
                  </p>
                </div>
                
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute right-4 z-50 text-white hover:bg-white/20"
                  onClick={nextImage}
                >
                  <ChevronRight className="h-8 w-8" />
                </Button>
              </>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Gallery;
