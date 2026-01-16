import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { Calendar, Clock, Users, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import Reservation from "@/components/sections/Reservation";

const BookingSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [formData, setFormData] = useState({
    date: "",
    time: "",
    guests: "",
    name: "",
    phone: "",
  });

  // Listen for openBooking events to optionally prefill the form and focus
  useEffect(() => {
    const handler = (e: Event) => {
      // event might be a CustomEvent with detail containing { dateISO, date, time, artist }
      const custom = e as CustomEvent<Record<string, any>>;
      const detail = custom?.detail as any;
      if (!detail) return;
      setFormData((prev) => ({ ...prev, date: detail.dateISO ?? prev.date, time: detail.time ?? prev.time }));

      const bookingEl = document.getElementById("rezervacija");
      if (bookingEl) {
        bookingEl.scrollIntoView({ behavior: "smooth", block: "start" });
        setTimeout(() => {
          const focusEl = bookingEl.querySelector("input, select, button") as HTMLElement | null;
          focusEl?.focus();
        }, 500);
      }
    };

    window.addEventListener("openBooking", handler as EventListener);
    return () => window.removeEventListener("openBooking", handler as EventListener);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log("Booking submitted:", formData);
  };

  return (
    <section id="rezervacija" className="py-24 lg:py-32 bg-background">
      <div ref={ref} className="container mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16 lg:mb-20"
        >
          <span className="font-body text-xs uppercase tracking-[0.3em] text-champagne mb-4 block">
            Vaš ekskluzivni doživljaj
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-foreground mb-6">
            Rezervišite <span className="text-gold-gradient">Sto</span>
          </h2>
          <div className="luxury-divider max-w-xs mx-auto" />
        </motion.div>

        {/* Booking Form - replaced by luxury Reservation component */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-3xl mx-auto"
        >
          <Reservation />
        </motion.div>
      </div>
    </section>
  );
};

export default BookingSection;
