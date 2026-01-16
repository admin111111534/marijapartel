import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Instagram } from "lucide-react";
import { Link } from "react-router-dom";
const galleryImages = [
  { src: "https://images.squarespace-cdn.com/content/v1/6778264a1f03db765b497955/6fc7b801-8a38-42c5-b335-2eb18efdd197/BM_0004.jpg?format=1000w", alt: "Enterijer", span: "col-span-2 row-span-2" },
  { src: "https://images.squarespace-cdn.com/content/v1/6778264a1f03db765b497955/27c35fcd-f264-4aa0-a0f3-b4b872c6c050/BM_0009.jpg?format=1000w", alt: "Filet Mignon", span: "col-span-1 row-span-1" },
  { src: "https://images.squarespace-cdn.com/content/v1/6778264a1f03db765b497955/92200295-9ac7-4cdf-8962-5b022c5467fb/BM_0018.jpg?format=1000w", alt: "Vina", span: "col-span-1 row-span-1" },
  { src: "https://images.squarespace-cdn.com/content/v1/6778264a1f03db765b497955/036e502b-5409-4d17-beef-dd75351a7a65/BM_0015.jpg?format=1000w", alt: "Lounge bar", span: "col-span-1 row-span-2" },
  { src: "https://images.squarespace-cdn.com/content/v1/6778264a1f03db765b497955/6effc9ed-8719-48ce-9317-d61237513fb7/BM_0072.jpg?format=1000w", alt: "Čokoladna sfera", span: "col-span-1 row-span-1" },
  { src: "https://images.squarespace-cdn.com/content/v1/6778264a1f03db765b497955/708ddeef-692b-4d97-a9b0-b60b5422744d/BM_0048.jpg?format=1000w", alt: "Atmosfera", span: "col-span-1 row-span-1" },
  { src: "https://images.squarespace-cdn.com/content/v1/6778264a1f03db765b497955/433a0cca-d9be-461b-9962-ca81fe9c906e/BM_0001.jpg?format=1000w", alt: "Virtualni Ambience", span: "col-span-1 row-span-1" },
];

const GallerySection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const slugify = (text: string) =>
    text
      .toLowerCase()
      .normalize("NFD")
      .replace(/\p{Diacritic}/gu, "")
      .replace(/[^a-z0-9]+/gi, "-")
      .replace(/(^-|-$)/g, "");

  return (
    <section id="galerija" className="py-24 lg:py-32 bg-secondary/20">
      <div ref={ref} className="container mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16 lg:mb-20"
        >
          <span className="font-body text-xs uppercase tracking-[0.3em] text-champagne mb-4 block">
            Atmosfera
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-foreground mb-6">
            <span className="text-gold-gradient">Galerija</span>
          </h2>
          <div className="luxury-divider max-w-xs mx-auto" />
        </motion.div>

        {/* Masonry Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4 max-w-6xl mx-auto"
        >
          {galleryImages.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`${image.span} relative overflow-hidden group cursor-pointer`}
            >
              <div className="w-full h-full relative">
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <Link
                  to={`/gallery/${slugify(image.alt)}`}
                  className="absolute inset-0 bg-black/0 opacity-0 group-hover:bg-black/40 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center"
                >
                  <span className="font-display text-xl text-gold-gradient bg-black/30 px-4 py-2 rounded tracking-wide">
                    {image.alt}
                  </span>
                </Link>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Instagram Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center mt-20"
        >
          <a
            href="https://www.instagram.com/cafemariapartel/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 font-body text-sm uppercase tracking-[0.2em] text-muted-foreground hover:text-champagne transition-colors duration-300 group"
          >
            <Instagram size={20} className="group-hover:animate-pulse" />
            Pratite nas na Instagramu
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default GallerySection;
