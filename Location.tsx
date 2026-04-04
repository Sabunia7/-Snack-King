import { Phone, Clock, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const Contact = () => {
  return (
    <section className="py-20 px-4 bg-background">
      <div className="max-w-5xl mx-auto">
        <h2 className="font-display text-3xl md:text-5xl text-foreground text-center mb-4">
          Get in <span className="text-primary">Touch</span>
        </h2>
        <p className="text-muted-foreground text-center text-lg mb-14 max-w-xl mx-auto">
          Have a question or want to place a large order? Reach out — we'd love to hear from you!
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Call CTA */}
          <div className="flex flex-col items-center justify-center text-center bg-primary rounded-2xl p-10 text-primary-foreground">
            <Phone className="h-12 w-12 mb-4" />
            <h3 className="text-2xl font-bold mb-2">Call Us Now</h3>
            <a href="tel:+17023030380" className="text-3xl md:text-4xl font-bold hover:underline mb-6">
              (702) 303-0380
            </a>
            <div className="flex flex-wrap justify-center gap-4 text-sm opacity-90">
              <span className="flex items-center gap-1"><Clock className="h-4 w-4" /> Fast Response</span>
              <span className="flex items-center gap-1"><Shield className="h-4 w-4" /> Trusted Local</span>
            </div>
          </div>

          {/* Visual-only form */}
          <form onSubmit={(e) => e.preventDefault()} className="space-y-5">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-foreground mb-1.5">Name</label>
              <Input id="name" placeholder="Your name" />
            </div>
            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-1.5">Phone</label>
              <Input id="phone" type="tel" placeholder="(702) 555-0123" />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-foreground mb-1.5">Message</label>
              <Textarea id="message" placeholder="How can we help?" rows={4} />
            </div>
            <Button type="submit" size="lg" className="w-full rounded-full py-6 text-lg">
              Send Message
            </Button>
            <p className="text-xs text-muted-foreground text-center">
              This form is for display purposes. Please call us for the fastest response.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
