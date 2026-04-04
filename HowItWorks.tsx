import { Heart, MapPin, Users } from "lucide-react";

const badges = [
  { icon: Users, label: "Family-Friendly" },
  { icon: MapPin, label: "Local Favorite" },
  { icon: Heart, label: "Made with Love" },
];

const About = () => {
  return (
    <section id="about" className="py-20 px-4 bg-background">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="font-display text-3xl md:text-5xl text-foreground mb-6">
          A Taste of Home in <span className="text-primary">Las Vegas</span>
        </h2>
        <p className="text-muted-foreground text-lg md:text-xl leading-relaxed mb-10 max-w-2xl mx-auto">
          Snack King brings the bold, authentic flavors of Mexican street food right to Maryland Parkway.
          From our handmade tamales to our signature mangonadas, every item is prepared fresh daily
          using family recipes and the finest ingredients. We're not just a restaurant — we're your neighborhood spot.
        </p>

        <div className="flex flex-wrap justify-center gap-6">
          {badges.map((b) => (
            <div key={b.label} className="flex items-center gap-3 bg-muted rounded-full px-6 py-3">
              <b.icon className="h-5 w-5 text-primary" />
              <span className="font-medium text-foreground">{b.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
