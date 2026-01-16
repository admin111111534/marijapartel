import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useEffect, useState, useCallback } from "react";
import Lightbox from "../components/ui/lightbox";

type Img = { src: string; alt: string };

const gallerySets: Record<string, { title: string; images: Img[] }> = {
  "enterijer": {
    title: "Enterijer",
    images: [
      { src: "https://images.squarespace-cdn.com/content/v1/6778264a1f03db765b497955/6fc7b801-8a38-42c5-b335-2eb18efdd197/BM_0004.jpg?format=1000w", alt: "Enterijer 1" },
      { src: "https://images.squarespace-cdn.com/content/v1/6778264a1f03db765b497955/7b2889b7-61f3-4589-b3ad-eb959346f197/BM_0010.jpg?format=1000w", alt: "Enterijer 2" },
      { src: "https://images.squarespace-cdn.com/content/v1/6778264a1f03db765b497955/9141993d-9af9-43ed-9dce-e6b4534eb2cd/BM_0016.jpg?format=1000w", alt: "Enterijer 3" },
      { src: "https://images.squarespace-cdn.com/content/v1/6778264a1f03db765b497955/036e502b-5409-4d17-beef-dd75351a7a65/BM_0015.jpg?format=1000w", alt: "Enterijer 4" },
      { src: "https://images.squarespace-cdn.com/content/v1/6778264a1f03db765b497955/8744d5bf-f11c-4a9d-8574-09deb707649b/BM_0070.jpg?format=1000w", alt: "Enterijer 5" },
      { src: "https://images.squarespace-cdn.com/content/v1/6778264a1f03db765b497955/3d3cafe6-19b9-414d-9e09-f5135e6b2a28/BM_0075.jpg?format=1000w", alt: "Enterijer 6" },
      { src: "https://images.squarespace-cdn.com/content/v1/6778264a1f03db765b497955/c3cb77f6-4a73-4b82-beef-693d8a1c3f53/BM_0085.jpg?format=1000w", alt: "Enterijer 7" },
    ],
  },
  "vina": {
    title: "Vina",
    images: [
      { src: "https://images.squarespace-cdn.com/content/v1/6778264a1f03db765b497955/92200295-9ac7-4cdf-8962-5b022c5467fb/BM_0018.jpg?format=1000w", alt: "Vino 1" },
      { src: "https://images.squarespace-cdn.com/content/v1/6778264a1f03db765b497955/a679c445-889e-4989-9db1-11f05f8362d0/BM_0068.jpg?format=1000w", alt: "Vino 2" },
      { src: "https://images.squarespace-cdn.com/content/v1/6778264a1f03db765b497955/9f4faf24-a1ea-4d28-8116-b173de32d0d1/BM_0069.jpg?format=1000w", alt: "Vino 3" },
      { src: "https://images.squarespace-cdn.com/content/v1/6778264a1f03db765b497955/d38cd794-52f8-4115-9816-aace9894a7aa/BM_0094.jpg?format=1000w", alt: "Vino 4" },
      { src: "https://images.squarespace-cdn.com/content/v1/6778264a1f03db765b497955/5a98daf2-8802-4e26-a531-4b1d4fc4f7f3/BM_0036.jpg?format=1000w", alt: "Vino 5" },
    ],
  },
  "atmosfera": {
    title: "Atmosfera",
    images: [
      { src: "https://images.squarespace-cdn.com/content/v1/6778264a1f03db765b497955/708ddeef-692b-4d97-a9b0-b60b5422744d/BM_0048.jpg?format=1000w", alt: "Atmosfera 1" },
      { src: "https://images.squarespace-cdn.com/content/v1/6778264a1f03db765b497955/6385ac04-c543-45fd-a0a7-44b2922da913/BM_0046.jpg?format=1000w", alt: "Atmosfera 2" },
      { src: "https://images.squarespace-cdn.com/content/v1/6778264a1f03db765b497955/9aa4cf6d-a3ec-4eb0-b3b1-bdb0eb197e65/BM_0114.jpg?format=1000w", alt: "Atmosfera 3" },
      { src: "https://images.squarespace-cdn.com/content/v1/6778264a1f03db765b497955/023a2f2d-9fea-4e82-9bcb-784f7e336d84/BM_0113.jpg?format=1000w", alt: "Atmosfera 4" },
      { src: "https://images.squarespace-cdn.com/content/v1/6778264a1f03db765b497955/bedd8929-fdc2-4b3b-b762-813f4f5d4a48/BM_0100.jpg?format=1000w", alt: "Atmosfera 5" },
    ],
  },
  "cokoladna-sfera": {
    title: "Čokoladna sfera",
    images: [
      { src: "https://images.squarespace-cdn.com/content/v1/6778264a1f03db765b497955/6effc9ed-8719-48ce-9317-d61237513fb7/BM_0072.jpg?format=1000w", alt: "Čokoladna sfera 1" },
      { src: "https://images.squarespace-cdn.com/content/v1/6778264a1f03db765b497955/0f6b55e5-3a23-4306-b889-364a33fc9bd4/BM_0073.jpg?format=1000w", alt: "Čokoladna sfera 2" },
      { src: "https://images.squarespace-cdn.com/content/v1/6778264a1f03db765b497955/27c35fcd-f264-4aa0-a0f3-b4b872c6c050/BM_0009.jpg?format=1000w", alt: "Čokoladna sfera 3" },
    ],
  },
  "filet-mignon": {
    title: "Filet Mignon",
    images: [
      { src: "https://images.squarespace-cdn.com/content/v1/6778264a1f03db765b497955/27c35fcd-f264-4aa0-a0f3-b4b872c6c050/BM_0009.jpg?format=1000w", alt: "Filet Mignon" },
    ],
  },
  "lounge-bar": {
    title: "Lounge bar",
    images: [
      { src: "https://images.squarespace-cdn.com/content/v1/6778264a1f03db765b497955/036e502b-5409-4d17-beef-dd75351a7a65/BM_0015.jpg?format=1000w", alt: "Lounge 1" },
      { src: "https://images.squarespace-cdn.com/content/v1/6778264a1f03db765b497955/28f07f16-664a-4f30-8af7-e4f94fb2ca46/BM_0078.jpg?format=1000w", alt: "Lounge 2" },
      { src: "https://images.squarespace-cdn.com/content/v1/6778264a1f03db765b497955/f6213b9b-2e32-474a-b260-897ca8c25c88/BM_0080.jpg?format=1000w", alt: "Lounge 3" },
      { src: "https://images.squarespace-cdn.com/content/v1/6778264a1f03db765b497955/7dc5bfcc-af55-460a-81cd-de499677254d/BM_0099.jpg?format=1000w", alt: "Lounge 4" },
      { src: "https://images.squarespace-cdn.com/content/v1/6778264a1f03db765b497955/936b523b-1617-40ad-bd7c-0e740d793ec9/BM_0101.jpg?format=1000w", alt: "Lounge 5" },
      { src: "https://images.squarespace-cdn.com/content/v1/6778264a1f03db765b497955/f498464a-608f-429f-b16c-cb4326c6d0bf/BM_0105.jpg?format=1000w", alt: "Lounge 6" },
    ],
  },
  "virtualni-ambience": {
    title: "Virtualni Ambience",
    images: [
      { src: "https://images.squarespace-cdn.com/content/v1/6778264a1f03db765b497955/433a0cca-d9be-461b-9962-ca81fe9c906e/BM_0001.jpg?format=1000w", alt: "Virtualni Ambience" },
    ],
  },
};

const GalleryDetail = () => {
  const { slug } = useParams();
  const set = slug ? gallerySets[slug] : undefined;
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const openLightbox = useCallback((index: number) => setLightboxIndex(index), []);
  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  useEffect(() => {
    if (!set) return;
    document.title = `${set.title} — Maria Partel`;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', `Galerija ${set.title} — Maria Partel: fotografije enterijera i specijaliteta.`);
    const og = document.querySelector('meta[property="og:title"]');
    if (og) og.setAttribute('content', `${set.title} | Maria Partel`);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', `Pogledajte galeriju ${set.title} u restoranu Maria Partel.`);
    const ogImage = document.querySelector('meta[property="og:image"]');
    if (ogImage && set.images[0]) ogImage.setAttribute('content', set.images[0].src);
  }, [set]);

  if (!set) {
    return (
      <div className="container mx-auto px-6 lg:px-12 py-24 text-center">
        <h2 className="font-display text-3xl mb-6">Galerija</h2>
        <p className="text-muted-foreground">Nema dostupnih slika za ovu kategoriju.</p>
        <div className="mt-8">
          <Link to="/" className="text-champagne underline">Nazad na početnu</Link>
        </div>
      </div>
    );
  }

  if (slug === "virtualni-ambience" && set) {
    const hero = set.images[0];
    return (
      <section className="min-h-screen bg-background flex items-center justify-center">
        <div className="absolute inset-0">
          <img src={hero.src} alt={hero.alt} className="w-full h-full object-cover blur-sm brightness-75" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background/80" />
        </div>
        <div className="relative z-10 max-w-4xl text-center px-6 py-24">
          <div className="mb-6">
            <span className="inline-block bg-champagne/10 text-champagne uppercase text-sm font-medium px-3 py-1 rounded tracking-wider">
              SOON — 360 PRIKAZ RESTORANA
            </span>
          </div>
          <h1 className="font-display text-5xl md:text-6xl text-champagne mb-4">Istražite svaki ugao</h1>
          <p className="font-body text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            Interaktivna 360° šetnja kroz restoran. Odaberite svoj omiljeni sto i osetite atmosferu naše elegancije.
          </p>
          <div className="mt-12">
            <Link to="/" className="inline-flex items-center px-6 py-3 border border-champagne/20 text-champagne hover:bg-espresso/10 hover:border-champagne rounded">Nazad</Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 lg:py-24 bg-secondary/10 min-h-screen">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="mb-8">
          <h1 className="font-display text-4xl text-foreground">{set.title}</h1>
          <p className="font-body text-sm text-muted-foreground">Galerija — {set.title}</p>
        </div>

        <motion.div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {set.images.map((img, i) => (
            <motion.button
              key={i}
              onClick={() => openLightbox(i)}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
              className={
                i === 0
                  ? "md:col-span-2 overflow-hidden rounded cursor-zoom-in"
                  : "overflow-hidden rounded cursor-zoom-in"
              }
              aria-label={`Otvori sliku ${img.alt}`}
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                decoding="async"
                className={i === 0 ? "w-full h-[54vh] md:h-[520px] object-cover" : "w-full h-64 md:h-80 object-cover"}
              />
            </motion.button>
          ))}
        </motion.div>

        {lightboxIndex !== null && set && (
          <Lightbox images={set.images} index={lightboxIndex} onClose={closeLightbox} />
        )}

        <div className="mt-8">
          <Link to="/" className="font-body text-sm text-muted-foreground hover:text-champagne">Nazad</Link>
        </div>
      </div>
    </section>
  );

};

export default GalleryDetail;
