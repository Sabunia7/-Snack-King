import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import MenuHighlights from "@/components/MenuHighlights";
import HowItWorks from "@/components/HowItWorks";
import Reviews from "@/components/Reviews";
import Gallery from "@/components/Gallery";
import Location from "@/components/Location";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import StickyCallBar from "@/components/StickyCallBar";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <MenuHighlights />
      <HowItWorks />
      <div id="reviews"><Reviews /></div>
      <Gallery />
      <div id="location"><Location /></div>
      <div id="contact"><Contact /></div>
      <Footer />
      <StickyCallBar />
    </div>
  );
};

export default Index;
