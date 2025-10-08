import { useState } from "react";
import { Heart, Calendar, X } from "lucide-react";
import { Dialog, DialogContent } from "@/components/ui/dialog";

interface Story {
  id: number;
  groomName: string;
  brideName: string;
  marriageDate: string;
  image: string;
  description: string;
}

const stories: Story[] = [
  {
    id: 1,
    groomName: "Rudra",
    brideName: "Shivani",
    marriageDate: "December 15, 2023",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?w=600&h=600&fit=crop",
    description: "We found each other through SKP Family Matrimony and instantly connected over our shared values and dreams. Our journey from online chats to building a life together has been magical. Thank you for helping us find our perfect match!",
  },
  {
    id: 2,
    groomName: "Aditya",
    brideName: "Riya",
    marriageDate: "October 8, 2023",
    image: "https://images.unsplash.com/photo-1606800052052-a08af7148866?w=600&h=600&fit=crop",
    description: "SKP Family Matrimony made our search for life partners so easy and meaningful. We're grateful to have found each other through this wonderful platform. Our families are thrilled too!",
  },
  {
    id: 3,
    groomName: "Karan",
    brideName: "Meera",
    marriageDate: "September 22, 2023",
    image: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=600&h=600&fit=crop",
    description: "What started as a profile match turned into the most beautiful relationship. We thank SKP Family Matrimony for bringing us together and making our families happy.",
  },
  {
    id: 4,
    groomName: "Vivek",
    brideName: "Pooja",
    marriageDate: "August 30, 2023",
    image: "https://images.unsplash.com/photo-1591604466107-ec97de577aff?w=600&h=600&fit=crop",
    description: "Finding the right partner felt impossible until we joined SKP Family Matrimony. The platform's detailed profiles and verification process gave us confidence. We couldn't be happier!",
  },
  {
    id: 5,
    groomName: "Rohan",
    brideName: "Diya",
    marriageDate: "July 12, 2023",
    image: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=600&h=600&fit=crop",
    description: "We're living proof that the perfect match exists! SKP Family Matrimony connected us, and we're now building our dream life together. Highly recommended for anyone serious about finding their soulmate.",
  },
  {
    id: 6,
    groomName: "Nikhil",
    brideName: "Anjali",
    marriageDate: "June 5, 2023",
    image: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=600&h=600&fit=crop",
    description: "Our families were looking for the right match for years. SKP Family Matrimony made it happen in just a few months. We're incredibly grateful for this platform and our new journey together.",
  },
];

export const SuccessStories = () => {
  const [selectedStory, setSelectedStory] = useState<Story | null>(null);

  const truncateText = (text: string, maxLength: number) => {
    if (text.length <= maxLength) return text;
    return text.slice(0, maxLength) + "...";
  };

  return (
    <section id="success-stories" className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-secondary/10 rounded-full mb-4">
            <Heart className="h-4 w-4 text-secondary fill-secondary" />
            <span className="text-sm font-medium text-secondary">
              Real Couples, Real Stories
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4">
            Success Stories
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Celebrating the beautiful unions made through our platform
          </p>
        </div>

        {/* Masonry Grid */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-4 space-y-4">
          {stories.map((story) => (
            <div
              key={story.id}
              className="break-inside-avoid cursor-pointer group"
              onClick={() => setSelectedStory(story)}
            >
              <div className="relative overflow-hidden rounded-xl shadow-elegant hover:shadow-hover transition-all duration-300">
                <img
                  src={story.image}
                  alt={`${story.groomName} & ${story.brideName}`}
                  className="w-full h-auto group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6 text-white">
                    <div className="flex items-center gap-2 mb-2">
                      <Heart className="h-4 md:h-5 w-4 md:w-5 fill-secondary text-secondary" />
                      <h3 className="text-lg md:text-xl font-heading font-semibold">
                        {story.groomName} & {story.brideName}
                      </h3>
                    </div>
                    <div className="flex items-center gap-2 text-xs md:text-sm text-white/90 mb-2 md:mb-3">
                      <Calendar className="h-3 md:h-4 w-3 md:w-4" />
                      {story.marriageDate}
                    </div>
                    <p className="text-xs md:text-sm text-white/80 leading-relaxed">
                      {truncateText(story.description, 120)}
                      {story.description.length > 120 && (
                        <span className="text-secondary font-medium ml-1">Read more</span>
                      )}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Story Detail Dialog */}
      <Dialog open={!!selectedStory} onOpenChange={() => setSelectedStory(null)}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          {selectedStory && (
            <div className="space-y-4">
              <img
                src={selectedStory.image}
                alt={`${selectedStory.groomName} & ${selectedStory.brideName}`}
                className="w-full h-64 md:h-96 object-cover rounded-lg"
              />
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Heart className="h-6 w-6 fill-secondary text-secondary" />
                  <h3 className="text-2xl font-heading font-bold">
                    {selectedStory.groomName} & {selectedStory.brideName}
                  </h3>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Calendar className="h-4 w-4" />
                  <span>{selectedStory.marriageDate}</span>
                </div>
                <p className="text-foreground/90 leading-relaxed">
                  {selectedStory.description}
                </p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};
