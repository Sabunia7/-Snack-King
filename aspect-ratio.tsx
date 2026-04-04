import { Star, Shield } from "lucide-react";

const reviews = [
  {
    name: "Maria G.",
    localGuide: true,
    stars: 5,
    text: "Best tamales in Las Vegas, hands down! The mangonada is incredible too. My whole family loves this place.",
  },
  {
    name: "Carlos R.",
    localGuide: true,
    stars: 5,
    text: "Authentic flavors that remind me of home. The esquites are perfectly seasoned, and the smoothies are so fresh!",
  },
  {
    name: "Jennifer L.",
    localGuide: false,
    stars: 5,
    text: "Hidden gem on Maryland Parkway! Great prices, friendly staff, and everything tastes homemade. Highly recommend.",
  },
  {
    name: "David M.",
    localGuide: true,
    stars: 5,
    text: "The churros are crispy perfection. Fast service and the aguas frescas are the real deal. My go-to spot now!",
  },
  {
    name: "Ana S.",
    localGuide: false,
    stars: 4,
    text: "Love the variety! Tried the mangonada and tamales — both amazing. Will definitely be back for more.",
  },
];

const Reviews = () => {
  return (
    <section className="py-20 px-4 bg-muted">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-primary/10 rounded-full px-5 py-2 mb-6">
            <span className="text-yellow-500 text-xl">★</span>
            <span className="text-2xl font-bold text-foreground">4.9</span>
            <span className="text-muted-foreground font-medium">· 16 Reviews</span>
          </div>
          <h2 className="font-display text-3xl md:text-5xl text-foreground mb-4">
            What Our <span className="text-primary">Customers</span> Say
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((r) => (
            <div key={r.name} className="bg-card rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center gap-1 mb-3">
                {Array.from({ length: r.stars }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                ))}
                {Array.from({ length: 5 - r.stars }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 text-muted-foreground/30" />
                ))}
              </div>
              <p className="text-foreground leading-relaxed mb-4 text-sm">"{r.text}"</p>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-sm">
                  {r.name[0]}
                </div>
                <div>
                  <div className="font-semibold text-foreground text-sm">{r.name}</div>
                  {r.localGuide && (
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Shield className="h-3 w-3" /> Local Guide
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;
