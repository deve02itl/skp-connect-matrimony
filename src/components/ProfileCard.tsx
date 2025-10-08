import { Heart, MapPin, Ruler, Weight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface ProfileCardProps {
  name: string;
  age: number;
  height: string;
  weight: string;
  location: string;
  image: string;
  onViewProfile?: () => void;
}

export const ProfileCard = ({ name, age, height, weight, location, image, onViewProfile }: ProfileCardProps) => {
  return (
    <Card className="overflow-hidden hover:shadow-hover transition-all duration-300 group border-2 hover:border-primary/20 h-full">
      <div className="flex flex-col h-full">
        {/* Image Section */}
        <div className="relative w-full h-56 overflow-hidden bg-gradient-card">
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          />
          <div className="absolute top-2 right-2">
            <button className="bg-background/80 backdrop-blur-sm p-2 rounded-full hover:bg-background transition-colors">
              <Heart className="h-4 w-4 text-secondary" />
            </button>
          </div>
        </div>

        {/* Info Section */}
        <div className="flex-1 p-4 space-y-3 flex flex-col">
          <div>
            <h3 className="text-lg font-heading font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-1">
              {name}
            </h3>
            <p className="text-xs text-muted-foreground flex items-center gap-1">
              <MapPin className="h-3 w-3 flex-shrink-0" />
              <span className="line-clamp-1">{location}</span>
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="space-y-1">
              <p className="text-xs text-muted-foreground">Age</p>
              <p className="text-sm font-semibold">{age}</p>
            </div>
            <div className="space-y-1">
              <p className="text-xs text-muted-foreground">Height</p>
              <p className="text-sm font-semibold">{height}</p>
            </div>
            <div className="space-y-1">
              <p className="text-xs text-muted-foreground">Weight</p>
              <p className="text-sm font-semibold">{weight}</p>
            </div>
          </div>

          <Button 
            className="w-full bg-gradient-hero mt-auto" 
            size="sm"
            onClick={onViewProfile}
          >
            View Profile
          </Button>
        </div>
      </div>
    </Card>
  );
};
