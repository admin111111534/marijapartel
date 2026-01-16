import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Instagram, Facebook } from "lucide-react";

const Footer = () => {
  return (
    <footer id="kontakt" className="bg-espresso border-t border-champagne/10">
      {/* Main Footer */}
      <div className="container mx-auto px-6 lg:px-12 py-16 lg:py-24">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <h3 className="font-display text-3xl text-foreground mb-4">
              Maria <span className="text-champagne">Partel</span>
            </h3>
            <p className="font-body text-sm text-muted-foreground line-height-luxury mb-6">
              Gde se umetnost susreće sa ukusom. Više od restorana – doživljaj koji ostaje.
            </p>
              <div className="flex gap-4">
              <a
                href="https://www.instagram.com/cafemariapartel/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 border border-champagne/30 flex items-center justify-center text-muted-foreground hover:text-champagne hover:border-champagne transition-all duration-300"
              >
                <Instagram size={18} />
              </a>
              <a
                href="https://www.facebook.com/cafemariapartel/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 border border-champagne/30 flex items-center justify-center text-muted-foreground hover:text-champagne hover:border-champagne transition-all duration-300"
              >
                <Facebook size={18} />
              </a>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-xl text-foreground mb-6">Kontakt</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-champagne mt-0.5 flex-shrink-0" />
                <span className="font-body text-sm text-muted-foreground hover:text-champagne transition-colors">
                  NOVOSADSKA 2<br />
                  TC SLOBODA III/I INĐIJA
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-champagne flex-shrink-0" />
                <a href="tel:+381111234567" className="font-body text-sm text-muted-foreground hover:text-champagne transition-colors">
                  +381 11 123 4567
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-champagne flex-shrink-0" />
                <a href="mailto:mariapartel@yahoo.com" className="font-body text-sm text-muted-foreground hover:text-champagne transition-colors">
                  mariapartel@yahoo.com
                </a>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-display text-xl text-foreground mb-6">Radno vreme</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <Clock size={18} className="text-champagne mt-0.5 flex-shrink-0" />
                <div>
                  <span className="font-body text-sm text-foreground block">Ponedeljak - Četvrtak</span>
                  <span className="font-body text-sm text-muted-foreground">12:00 - 23:00</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Clock size={18} className="text-champagne mt-0.5 flex-shrink-0 opacity-0" />
                <div>
                  <span className="font-body text-sm text-foreground block">Petak - Subota</span>
                  <span className="font-body text-sm text-muted-foreground">12:00 - 01:00</span>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Clock size={18} className="text-champagne mt-0.5 flex-shrink-0 opacity-0" />
                <div>
                  <span className="font-body text-sm text-foreground block">Nedelja</span>
                  <span className="font-body text-sm text-muted-foreground">12:00 - 22:00</span>
                </div>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-xl text-foreground mb-6">Brzi linkovi</h4>
            <ul className="space-y-3">
              {[
                { href: "#meni", label: "Meni" },
                { href: "#events", label: "Događaji" },
                { href: "#galerija", label: "Galerija" },
                { href: "#rezervacija", label: "Rezervacije" },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="font-body text-sm text-muted-foreground hover:text-champagne transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-champagne/10">
        <div className="container mx-auto px-6 lg:px-12 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="font-body text-xs text-muted-foreground tracking-wider">
              © 2026 Maria Partel. Sva prava zadržana.
            </p>
            <div className="flex gap-6">
              <a href="#" className="font-body text-xs text-muted-foreground hover:text-champagne transition-colors">
                Politika privatnosti
              </a>
              <a href="#" className="font-body text-xs text-muted-foreground hover:text-champagne transition-colors">
                Uslovi korišćenja
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
