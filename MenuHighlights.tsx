import { Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-foreground text-background py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="font-display text-2xl mb-3">Snack King</h3>
            <p className="text-background/70 text-sm leading-relaxed">
              Fresh, authentic Mexican snacks & smoothies in the heart of Las Vegas.
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-3">Contact</h4>
            <div className="space-y-2 text-sm text-background/70">
              <a href="tel:+17023030380" className="flex items-center gap-2 hover:text-background transition-colors">
                <Phone className="h-4 w-4" /> (702) 303-0380
              </a>
              <div className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-0.5 shrink-0" />
                <span>2660 S Maryland Pkwy #20<br />Las Vegas, NV 89169</span>
              </div>
            </div>
          </div>
          <div>
            <h4 className="font-bold mb-3">Hours</h4>
            <div className="text-sm text-background/70 space-y-1">
              <p>Mon–Sat: 9:00 AM – 8:00 PM</p>
              <p>Sunday: 10:00 AM – 6:00 PM</p>
            </div>
          </div>
        </div>
        <div className="border-t border-background/20 pt-6 text-center text-sm text-background/50">
          © {new Date().getFullYear()} Snack King. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
