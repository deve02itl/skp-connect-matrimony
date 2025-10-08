import { Users, Heart, Award, Star } from "lucide-react";
import { Card } from "@/components/ui/card";

const stats = [
  {
    icon: Users,
    value: "50,000+",
    label: "Registered Users",
    color: "text-primary",
  },
  {
    icon: Heart,
    value: "5,000+",
    label: "Successful Marriages",
    color: "text-secondary",
  },
  {
    icon: Award,
    value: "15+",
    label: "Years of Trust",
    color: "text-accent",
  },
  {
    icon: Star,
    value: "4.9/5",
    label: "User Rating",
    color: "text-yellow-500",
  },
];

export const Statistics = () => {
  return (
    <section id="about" className="py-16 bg-gradient-card">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <Card
              key={index}
              className="p-6 text-center hover:shadow-hover transition-all duration-300 hover:-translate-y-2 border-2 hover:border-primary/20"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-card mb-4">
                <stat.icon className={`h-8 w-8 ${stat.color}`} />
              </div>
              <h3 className="text-3xl font-bold font-heading mb-2">{stat.value}</h3>
              <p className="text-muted-foreground">{stat.label}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
