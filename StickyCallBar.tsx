import { MapPin, Clock, Car, Navigation } from "lucide-react";
import { Button } from "@/components/ui/button";

const Location = () => {
  return (
    <section className="py-20 px-4 bg-muted">
      <div className="max-w-6xl mx-auto">
        <h2 className="font-display text-3xl md:text-5xl text-foreground text-center mb-14">
          Find <span className="text-primary">Us</span>
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="rounded-xl overflow-hidden shadow-lg h-80 lg:h-auto">
            <iframe
              title="Snack King location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3223.5!2d-115.1367!3d36.1447!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzbCsDA4JzQxLjAiTiAxMTXCsDA4JzEyLjEiVw!5e0!3m2!1sen!2sus!4v1700000000000"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: 320 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <div className="flex flex-col justify-center gap-8">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <MapPin className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-bold text-foreground text-lg mb-1">Address</h3>
                <p className="text-muted-foreground">2660 S Maryland Pkwy #20<br />Las Vegas, NV 89169</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <Clock className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-bold text-foreground text-lg mb-1">Hours</h3>
                <p className="text-muted-foreground">
                  Mon–Sat: 9:00 AM – 8:00 PM<br />
                  Sunday: 10:00 AM – 6:00 PM
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <Car className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-bold text-foreground text-lg mb-1">Parking</h3>
                <p className="text-muted-foreground">Free parking available in the plaza lot.</p>
              </div>
            </div>

            <Button asChild size="lg" className="rounded-full px-8 py-6 text-lg w-fit">
              <a href="https://www.google.com/maps/dir//2660+S+Maryland+Pkwy+%2320,+Las+Vegas,+NV+89169" target="_blank" rel="noopener noreferrer">
                <Navigation className="mr-2 h-5 w-5" />
                Get Directions
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Location;
