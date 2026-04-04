import interiorImg from "@/assets/gallery-interior.jpg";
import spreadImg from "@/assets/gallery-spread.jpg";
import tamalesImg from "@/assets/menu-tamales.jpg";
import mangonadaImg from "@/assets/menu-mangonada.jpg";

const images = [
  { src: interiorImg, alt: "Snack King restaurant interior", w: 800, h: 600 },
  { src: spreadImg, alt: "Mexican food spread", w: 800, h: 600 },
  { src: tamalesImg, alt: "Fresh tamales", w: 640, h: 640 },
  { src: mangonadaImg, alt: "Mangonada drink", w: 640, h: 640 },
];

const Gallery = () => {
  return (
    <section className="py-20 px-4 bg-background">
      <div className="max-w-6xl mx-auto">
        <h2 className="font-display text-3xl md:text-5xl text-foreground text-center mb-14">
          <span className="text-primary">Gallery</span>
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {images.map((img, i) => (
            <div key={i} className={`overflow-hidden rounded-xl ${i === 0 ? "col-span-2 row-span-2" : ""}`}>
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                width={img.w}
                height={img.h}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
