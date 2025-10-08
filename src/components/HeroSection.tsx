import { useState } from "react";
import { Heart, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { RegistrationDialog } from "./RegistrationDialog";

export const HeroSection = () => {
  const [lookingFor, setLookingFor] = useState("");
  const [ageFrom, setAgeFrom] = useState("");
  const [ageTo, setAgeTo] = useState("");
  const [registerOpen, setRegisterOpen] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setRegisterOpen(true);
  };

  const ages = Array.from({ length: 46 }, (_, i) => (i + 20).toString());

  return (
    <section id="home" className="relative overflow-hidden">
      {/* Background with gradient */}
      <div className="absolute inset-0 bg-gradient-hero opacity-10" />
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNnoiIHN0cm9rZT0iIzAwMCIgc3Ryb2tlLW9wYWNpdHk9Ii4wNSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9nPjwvc3ZnPg==')] opacity-5" />
      
      <div className="container mx-auto px-4 py-20 relative">
        <div className="max-w-4xl mx-auto text-center space-y-12">
          {/* Title */}
          <div className="space-y-4 animate-fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-secondary/10 rounded-full mb-4">
              <Heart className="h-4 w-4 text-secondary fill-secondary" />
              <span className="text-sm font-medium text-secondary">
                Trusted by thousands of families
              </span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold font-heading text-foreground leading-tight">
              Find Your <span className="text-transparent bg-clip-text bg-gradient-hero">Perfect Match</span> Now
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Join SKP Family Matrimony and discover your life partner from our trusted community
            </p>
          </div>

          {/* Search Form */}
          <div className="bg-card rounded-2xl shadow-elegant p-8 border backdrop-blur-sm">
            <form onSubmit={handleSearch} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Looking For */}
                <div className="space-y-2">
                  <Label htmlFor="lookingFor" className="text-base font-medium">
                    I'm looking for a
                  </Label>
                  <Select value={lookingFor} onValueChange={setLookingFor} required>
                    <SelectTrigger id="lookingFor" className="h-12">
                      <SelectValue placeholder="Select" />
                    </SelectTrigger>
                    <SelectContent className="bg-card">
                      <SelectItem value="woman">Woman</SelectItem>
                      <SelectItem value="man">Man</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Age Range */}
                <div className="space-y-2">
                  <Label className="text-base font-medium">Age</Label>
                  <div className="flex items-center gap-2">
                    <Select value={ageFrom} onValueChange={setAgeFrom} required>
                      <SelectTrigger className="h-12">
                        <SelectValue placeholder="From" />
                      </SelectTrigger>
                      <SelectContent className="bg-card max-h-60">
                        {ages.map((age) => (
                          <SelectItem key={age} value={age}>
                            {age}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <span className="text-muted-foreground">to</span>
                    <Select value={ageTo} onValueChange={setAgeTo} required>
                      <SelectTrigger className="h-12">
                        <SelectValue placeholder="To" />
                      </SelectTrigger>
                      <SelectContent className="bg-card max-h-60">
                        {ages.map((age) => (
                          <SelectItem key={age} value={age}>
                            {age}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Submit Button */}
                <div className="flex items-end">
                  <Button
                    type="submit"
                    size="lg"
                    className="w-full h-12 bg-gradient-hero hover:shadow-hover transition-all font-semibold"
                  >
                    <Search className="h-5 w-5 mr-2" />
                    Find Now
                  </Button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>

      <RegistrationDialog open={registerOpen} onOpenChange={setRegisterOpen} />
    </section>
  );
};
