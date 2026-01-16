import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { ShoppingBag, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";

const AlidedaBanner = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section id="dostava" ref={ref} className="py-16 bg-gradient-to-r from-cocoa via-secondary to-cocoa border-y border-champagne/20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        className="container mx-auto px-6 lg:px-12"
      >
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
          {/* Text */}
          <div className="text-center lg:text-left">
            <div className="flex items-center justify-center lg:justify-start gap-3 mb-3">
              <ShoppingBag className="text-champagne" size={24} />
              <span className="font-display text-2xl lg:text-3xl text-foreground">
                Dostava na Vašu adresu
              </span>
            </div>
            <p className="font-body text-sm text-muted-foreground tracking-wide">
              Uživajte u našim specijalitetima u udobnosti svog doma
            </p>
          </div>

          {/* CTA */}
          <a
            href="https://www.alideda.rs/maria-partel-dostava-indjija"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button variant="goldOutline" size="xl" className="group">
              Naručite
              <ExternalLink size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </a>
        </div>
      </motion.div>
    </section>
  );
};

export default AlidedaBanner;
