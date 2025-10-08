import { Calendar, ArrowRight } from "lucide-react";
import { useEffect, useRef } from "react";

interface NewsItem {
  id: number;
  title: string;
  description: string;
  date: string;
  image: string;
}

const news: NewsItem[] = [
  {
    id: 1,
    title: "SKP Family Matrimony Celebrates 5000+ Successful Marriages",
    description: "We are thrilled to announce this milestone achievement in our journey of bringing families together. Thank you for trusting us with your future.",
    date: "March 15, 2024",
    image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=300&h=200&fit=crop",
  },
  {
    id: 2,
    title: "New Mobile App Features Released",
    description: "Experience enhanced profile matching with our AI-powered recommendations and real-time chat features now available on mobile.",
    date: "March 10, 2024",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=300&h=200&fit=crop",
  },
  {
    id: 3,
    title: "Community Meetup Event in Ahmedabad",
    description: "Join us for an exclusive matrimony meetup where you can connect with potential matches and their families in person.",
    date: "March 5, 2024",
    image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=300&h=200&fit=crop",
  },
  {
    id: 4,
    title: "Enhanced Security Features Added",
    description: "Your privacy and security are our top priorities. We've implemented advanced verification processes to ensure authentic profiles.",
    date: "February 28, 2024",
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=300&h=200&fit=crop",
  },
];

export const NewsSection = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const isPausedRef = useRef(false);

  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return;

    let scrollAmount = 0;
    const scrollStep = 0.5;

    const scroll = () => {
      if (scrollContainer && !isPausedRef.current) {
        scrollAmount += scrollStep;
        if (scrollAmount >= scrollContainer.scrollHeight / 2) {
          scrollAmount = 0;
        }
        scrollContainer.scrollTop = scrollAmount;
      }
    };

    const intervalId = setInterval(scroll, 30);

    return () => clearInterval(intervalId);
  }, []);

  const handleMouseEnter = () => {
    isPausedRef.current = true;
  };

  const handleMouseLeave = () => {
    isPausedRef.current = false;
  };

  return (
    <section className="py-16 bg-gradient-card">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4">
            Latest News & Updates
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Stay informed about our latest features and community events
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div
            ref={scrollRef}
            className="h-[600px] overflow-hidden space-y-4"
            style={{ scrollBehavior: "auto" }}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            {/* Duplicate news for seamless loop */}
            {[...news, ...news].map((item, index) => (
              <div
                key={`${item.id}-${index}`}
                className="bg-card rounded-xl shadow-elegant hover:shadow-hover transition-all duration-300 overflow-hidden border group cursor-pointer"
              >
                <div className="flex gap-4 p-4">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-32 h-24 object-cover rounded-lg flex-shrink-0 group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="flex-1 space-y-2">
                    <h3 className="font-heading font-semibold text-lg group-hover:text-primary transition-colors line-clamp-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {item.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Calendar className="h-3 w-3" />
                        {item.date}
                      </div>
                      <ArrowRight className="h-4 w-4 text-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
