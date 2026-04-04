import { Phone, MapPin, Smile } from "lucide-react";

const steps = [
  { icon: Phone, title: "Order", desc: "Call us or walk in — your order is prepared fresh." },
  { icon: MapPin, title: "Pick Up", desc: "Swing by our Maryland Parkway spot — fast & easy." },
  { icon: Smile, title: "Enjoy", desc: "Savor the bold, authentic flavors of Snack King." },
];

const HowItWorks = () => {
  return (
    <section className="py-20 px-4 bg-background">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="font-display text-3xl md:text-5xl text-foreground mb-14">
          How It <span className="text-primary">Works</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {steps.map((step, i) => (
            <div key={step.title} className="flex flex-col items-center">
              <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mb-5">
                <step.icon className="h-9 w-9 text-primary" />
              </div>
              <div className="text-sm font-bold text-primary mb-2">Step {i + 1}</div>
              <h3 className="text-xl font-bold text-foreground mb-2">{step.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
