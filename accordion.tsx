import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import tamalesImg from "@/assets/menu-tamales.jpg";
import smoothieImg from "@/assets/menu-smoothie.jpg";
import mangonadaImg from "@/assets/menu-mangonada.jpg";
import esquitesImg from "@/assets/menu-esquites.jpg";
import churrosImg from "@/assets/menu-churros.jpg";
import aguasImg from "@/assets/menu-aguas.jpg";

const items = [
  { name: "Tamales", desc: "Handmade corn masa stuffed with savory fillings, wrapped in corn husks.", img: tamalesImg },
  { name: "Fresh Smoothies", desc: "Tropical fruit blends made to order with real fruit and no artificial flavors.", img: smoothieImg },
  { name: "Mangonada", desc: "Our signature mango drink with chamoy, tajín, and fresh mango chunks.", img: mangonadaImg },
  { name: "Esquites", desc: "Mexican street corn in a cup with mayo, cotija cheese, lime, and chili.", img: esquitesImg },
  { name: "Churros", desc: "Golden, crispy churros dusted with cinnamon sugar, served with chocolate.", img: churrosImg },
  { name: "Aguas Frescas", desc: "Refreshing house-made drinks — watermelon, horchata, jamaica, and more.", img: aguasImg },
];

const MenuHighlights = () => {
  return (
    <section id="menu" className="py-20 px-4 bg-muted">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="font-display text-3xl md:text-5xl text-foreground mb-4">
            Our <span className="text-primary">Menu</span> Highlights
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Made fresh daily with authentic recipes and the boldest flavors.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item) => (
            <div key={item.name} className="bg-card rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow group">
              <div className="overflow-hidden h-56">
                <img
                  src={item.img}
                  alt={item.name}
                  loading="lazy"
                  width={640}
                  height={640}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-5">
                <h3 className="font-bold text-lg text-foreground mb-1">{item.name}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button asChild size="lg" className="rounded-full px-8 py-6 text-lg">
            <a href="tel:+17023030380">
              <Phone className="mr-2 h-5 w-5" />
              Call to Order
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default MenuHighlights;
