import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import dish1 from "@/assets/dish-1.jpg";
import dish2 from "@/assets/dish-2.jpg";
import wine from "@/assets/wine.jpg";
import breakfast from "@/assets/breakfast.jpg";

const categories = [
  { id: "dorucak", label: "Doručak" },
  { id: "sendvici", label: "Sendviči" },
  { id: "predjela", label: "Predjela" },
  { id: "supe", label: "Supe" },
  { id: "salate", label: "Salate" },
  { id: "pizza", label: "Pica" },
  { id: "paste", label: "Paste & Njoke" },
  { id: "rizota", label: "Rižota" },
  { id: "curetina", label: "Ćuretina" },
  { id: "piletina", label: "Piletina" },
  { id: "gurmanska", label: "Gurmanska jela" },
  { id: "biftek", label: "Biftek" },
  { id: "riba", label: "Riba & Morski plodovi" },
  { id: "prilozi", label: "Prilozi" },
  { id: "poslastice", label: "Poslastice" },
  { id: "palacinke", label: "Palačinke" },
  { id: "deciji", label: "Dečiji meni" },
  { id: "vina", label: "Vinska karta" },
];

interface MenuItem {
  name: string;
  description: string;
  price: string;
  featured?: boolean;
}

const menuItems: Record<string, MenuItem[]> = {
  dorucak: [
    { name: "Breakfast (Served until 1 PM)", description: "", price: "" },
    { name: "Boiled Eggs in a Golden Crust", description: "eggs, sausage, fries, tartar sauce", price: "680" },
    { name: "Maria Partel Breakfast", description: "small flatbreads, sausage, eggs, feta cheese, sour cream, ajvar", price: "770" },
    { name: "Fried Eggs with Grilled Bacon", description: "3 eggs, feta cheese, freshly baked bread", price: "770" },
    { name: "Italian Omelet", description: "tortilla, eggs, Gouda cheese, ham, fries, tomato", price: "610" },
    { name: "Omelet (3 eggs, Gouda, sour cream, freshly baked bread)", description: "with prosciutto / with bacon / with ham / with cheese and mushrooms / with vegetables", price: "610" },
    { name: "Sweet Flatbreads", description: "served with jam and Nutella", price: "490" },
    { name: "Traditional Breakfast for Two", description: "French toast, fried eggs, boiled eggs, grilled sausages, bacon, ajvar, cream, mozzarella sticks, tartar sauce", price: "1150" },
  ],
  sendvici: [
    { name: "Crispy Chicken Sandwich", description: "chicken fillet breaded in panko crumbs, Gouda, salsa", price: "670" },
    { name: "Traditional Sandwich", description: "eggs, grilled bacon, sour cream, iceberg lettuce, tomato", price: "640" },
    { name: "Tuna Sandwich", description: "arugula, tomato, fasting mayo", price: "610" },
    { name: "Philadelphia Sandwich", description: "pork fillet, cheddar cheese, Worcestershire sauce, dressing, mixed green salad", price: "750" },
    { name: "Turkey Sandwich", description: "sour cream, melted cheese, smoked cheese, iceberg lettuce, fries", price: "690" },
    { name: "Tortilla Sandwich", description: "grilled chicken fillet, Gouda, mushrooms, sour cream", price: "690" },
  ],
  predjela: [
    { name: "Maria Partel Appetizer for Two", description: "selection of cured meats with assorted cheeses", price: "1900" },
    { name: "Zucchini Rolls & Stuffed Mushrooms", description: "zucchini, feta cheese, tartar sauce, arugula, pine nuts", price: "750" },
    { name: "Bruschetta with Prosciutto", description: "arugula, cherry tomatoes, mozzarella", price: "790" },
    { name: "Bruschetta with Salmon", description: "arugula, cherry tomatoes, fasting mayo", price: "950" },
    { name: "Freshly Baked Flatbreads", description: "served with Njeguši prosciutto, kaymak, and sour cream", price: "750" },
    { name: "Warm Fasting Appetizer", description: "rice balls, crispy rolls", price: "630" },
    { name: "Focaccia with Herbs", description: "", price: "230" },
    { name: "Grilled Miroč Cheese & Dried Plums Wrapped in Bacon (for 2)", description: "", price: "1150" },
    { name: "Breaded Pancakes", description: "pizza ham, sour cream, Gouda, mayonnaise, fries", price: "590" },
    { name: "Beef Carpaccio", description: "beef fillet, arugula, cherry tomatoes, Parmesan, pine nuts", price: "1550" },
  ],
  supe: [
    { name: "Creamy Chicken Soup", description: "", price: "410" },
    { name: "Tomato Potage", description: "", price: "370" },
  ],
  salate: [
    { name: "Caesar Salad", description: "iceberg lettuce, tomato, chicken fillet, bacon, Parmesan, dressing, olives", price: "990" },
    { name: "Shrimp Salad", description: "quinoa, feta cheese, garlic, red onion, cherry tomato, iceberg lettuce, fasting mayonnaise", price: "1100" },
    { name: "Beefsteak Salad", description: "mixed greens, onion, cherry tomato", price: "1150" },
    { name: "Turkey Salad", description: "grilled turkey fillet, mixed greens, honey–mustard dressing, mozzarella sticks", price: "1050" },
    { name: "Tuna Salad", description: "corn, red beans, pepper, onion, mixed greens", price: "780" },
    { name: "Greek Salad", description: "cucumber, tomato, pepper, onion, feta cheese, olives, basil", price: "590" },
  ],
  pizza: [
    { name: "Capricciosa", description: "tomato sauce, Gouda cheese, ham, mushrooms, olives", price: "970" },
    { name: "Maria Partel Pizza", description: "tomato sauce, Gouda, tomato, gorgonzola, prosciutto, arugula, mozzarella, olives", price: "1190" },
    { name: "Margherita", description: "tomato sauce, Gouda cheese, olives", price: "890" },
    { name: "Vegetarian Pizza", description: "tomato sauce, mushrooms, peppers, red onion, tomato, fasting cheese", price: "890" },
  ],
  paste: [
    { name: "Penne Four Cheese", description: "", price: "970" },
    { name: "Gnocchi with Chicken and Bacon", description: "", price: "1050" },
    { name: "Pesto Gnocchi with Turkey", description: "", price: "1120" },
    { name: "Tagliatelle with Beefsteak", description: "in cheddar cheese sauce with pine nuts", price: "1630" },
  ],
  rizota: [
    { name: "Shrimp Risotto", description: "", price: "1210" },
    { name: "Beefsteak Risotto", description: "", price: "1290" },
    { name: "Chicken and Zucchini Risotto", description: "", price: "1090" },
  ],
  curetina: [
    { name: "Grilled Turkey Fillet with Blueberry Sauce", description: "served with mashed potatoes", price: "1410" },
    { name: "Orly Turkey", description: "turkey fillet breaded in orly batter, tartar sauce, coleslaw salad", price: "1490" },
    { name: "Rolled Turkey Fillet with Smoked Cheese", description: "served with seasoned potatoes", price: "1450" },
    { name: "Turkey with Flat Pasta and Prosciutto in a Clay Pot", description: "neutral sour cream and Gouda cheese", price: "1390" },
  ],
  piletina: [
    { name: "Maria Partel Chicken", description: "chicken fillet marinated in pesto and yogurt, wrapped in prosciutto, served with gnocchi in mascarpone sauce", price: "1390" },
    { name: "Chicken Stuffed with Prosciutto and Cheese", description: "chicken fillet, prosciutto, Gouda, fries, Parmesan", price: "1390" },
    { name: "Chicken Toscana", description: "rolled chicken fillet with feta and spinach, served on mashed potatoes", price: "1390" },
    { name: "Natural Chicken", description: "chicken fillet, grilled vegetables, fries", price: "1090" },
    { name: "Grilled Drumstick with Honey and Curry", description: "served with arborio rice", price: "990" },
    { name: "Chicken Fillet in Tortilla", description: "mozzarella sticks, fries, sauces", price: "920" },
  ],
  gurmanska: [
    { name: "Rump Steak", description: "served on truffle mashed potatoes", price: "1850" },
    { name: "Serbian Platter (for 2)", description: "mixed grilled specialties, served with seasoned potatoes", price: "2600" },
    { name: "Homemade Burger", description: "with roasted pepper, mashed potatoes, and crispy bacon chips", price: "1150" },
    { name: "Ćevapi", description: "fresh flatbread, fries, onion, kaymak", price: "1350" },
    { name: "Stuffed Pork Fillet", description: "pork fillet, prosciutto, cheese, Swiss chard, fries, mushroom sauce", price: "1690" },
    { name: "Pork Fillet with Dried Plums", description: "stuffed with dried plums and feta cheese, served with mashed potatoes and madeira sauce", price: "1690" },
    { name: "Grilled Ribs", description: "marinated in dark beer and selected spices", price: "1490" },
    { name: "Pulled Slow-Roasted Pork Neck", description: "served with mashed potatoes and coleslaw salad", price: "1450" },
    { name: "Beef Goulash with Gnocchi", description: "", price: "1290" },
    { name: "Smoked Pork Knuckle", description: "served with flat pasta and horseradish in a clay pot", price: "1390" },
  ],
  biftek: [
    { name: "Beefsteak", description: "Choice of Sauce: Four Cheese / Gorgonzola / Mushroom. Choice of Side: Truffle Mashed Potatoes / Seasoned Potatoes / French Fries / Grilled Vegetables", price: "2990" },
    { name: "Tagliata Beefsteak", description: "served with tagliatelle — with Mushroom Sauce / with Four Cheese Sauce", price: "2990" },
    { name: "Beefsteak Rolls", description: "stuffed with pepper and cheddar cheese, served with seasoned potatoes and sauce", price: "2590" },
  ],
  riba: [
    { name: "Grilled Squid", description: "served with Dalmatian vegetable stew", price: "1750" },
    { name: "Tempura Shrimp", description: "grilled vegetables, sweet chili, tartar sauce", price: "1590" },
    { name: "Crispy Squid", description: "breaded squid served with Dalmatian vegetable stew and spices", price: "1590" },
    { name: "Mediterranean Plate", description: "smoked salmon, seafood — octopus, squid, mussels, shrimp — mixed greens, Dalmatian stew", price: "1610" },
    { name: "Trout Fillets", description: "with spinach purée", price: "1290" },
  ],
  prilozi: [
    { name: "French Fries", description: "", price: "320" },
    { name: "Seasoned Potatoes", description: "", price: "370" },
    { name: "Dalmatian Stew", description: "", price: "380" },
    { name: "Grilled Mushrooms", description: "", price: "410" },
    { name: "Grilled Vegetables", description: "", price: "480" },
    { name: "Bread", description: "", price: "180" },
    { name: "Kaymak (clotted cream)", description: "", price: "290" },
  ],
  poslastice: [
    { name: "Lava Cake", description: "", price: "590" },
    { name: "Drunken Pears", description: "", price: "510" },
    { name: "Sweet Wheat with Whipped Cream", description: "", price: "490" },
    { name: "Flower Pot Cake (pistachio, raspberry, Oreo)", description: "", price: "650" },
    { name: "Fruit Cup", description: "sour cherry, raspberry, banana", price: "550" },
    { name: "Fried Ice Cream", description: "vanilla ice cream, pistachio, Nutella, Plazma biscuit", price: "510" },
  ],
  palacinke: [
    { name: "Fruit Pancakes", description: "filled with Nutella, served with ice cream and whipped cream — cherry • raspberry • forest fruit • banana", price: "610" },
    { name: "Nutella Pancakes", description: "", price: "470" },
    { name: "Apricot Jam Pancakes", description: "", price: "430" },
    { name: "Nutella & Plazma Pancakes", description: "", price: "540" },
    { name: "Honey & Walnut Pancakes", description: "", price: "460" },
    { name: "Pistachio Pancake (Nutella, pistachio cream)", description: "", price: "490" },
    { name: "Ice Cream Scoop", description: "", price: "160" },
  ],
  deciji: [
    { name: "Mini Pizza", description: "", price: "440" },
    { name: "Ćevapi with Fries", description: "", price: "490" },
    { name: "Crispy Chicken with Fries", description: "", price: "490" },
    { name: "Nutella Pancake", description: "", price: "230" },
  ],
  vina: [
    { name: "Château Margaux 2015", description: "Bordeaux, Francuska • Cabernet Sauvignon, Merlot", price: "45000" },
    { name: "Sassicaia 2018", description: "Toskana, Italija • Cabernet Sauvignon blend", price: "38000" },
    { name: "Opus One 2019", description: "Napa Valley, SAD • Bordeaux blend", price: "52000" },
    { name: "Prokupac Reserve", description: "Župa, Srbija • Autohtona sorta", price: "4500" },
    { name: "Dom Pérignon 2012", description: "Champagne, Francuska • Chardonnay, Pinot Noir", price: "42000" },
    { name: "Aleksandrović Trijumf", description: "Šumadija, Srbija • Prokupac, Cabernet", price: "6800" },
  ],
};

const categoryImages: Record<string, string> = {
  dorucak: breakfast,
  sendvici: dish1,
  predjela: dish2,
  supe: dish2,
  salate: dish1,
  pizza: dish2,
  paste: dish1,
  rizota: dish1,
  curetina: dish1,
  piletina: dish1,
  gurmanska: dish1,
  biftek: dish1,
  riba: dish1,
  prilozi: dish2,
  poslastice: dish2,
  palacinke: breakfast,
  deciji: breakfast,
  vina: wine,
};

const MenuSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeCategory, setActiveCategory] = useState("dorucak");
  const [showCategories, setShowCategories] = useState(false);
  const navigate = useNavigate();

  // close dropdown on outside click or Escape
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (!ref.current) return;
      // @ts-ignore
      if (ref.current.contains && !ref.current.contains(e.target)) setShowCategories(false);
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setShowCategories(false);
    };
    document.addEventListener("click", handleClick);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("click", handleClick);
      document.removeEventListener("keydown", handleKey);
    };
  }, []);

  return (
    <section id="meni" className="py-24 lg:py-32 bg-gradient-to-b from-background to-secondary/30">
      <div ref={ref} className="container mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16 lg:mb-20"
        >
          <span className="font-body text-xs uppercase tracking-[0.3em] text-champagne mb-4 block">
            Kulinarska umetnost
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-foreground mb-6">
            Naš <span className="text-gold-gradient">Meni</span>
          </h2>
          <div className="luxury-divider max-w-xs mx-auto" />
        </motion.div>

        {/* Single 'Meni' button that toggles categories (works on all screen sizes)
            dropdown lays out vertically on mobile and horizontally on desktop */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex justify-center mb-16"
        >
          <div className="flex items-center gap-4">
            <div className="relative" ref={ref as any}>
            <button
              onClick={() => setShowCategories((s) => !s)}
              aria-expanded={showCategories}
              className="inline-flex items-center gap-3 font-body text-sm uppercase tracking-[0.15em] px-6 py-3 transition-all duration-300 border bg-transparent text-muted-foreground border-champagne/30 hover:border-champagne/60 hover:text-champagne"
            >
              <motion.span
                initial={false}
                animate={showCategories ? { rotate: 90 } : { rotate: 0 }}
                transition={{ duration: 0.18 }}
                className="flex flex-col justify-between w-6 h-4"
              >
                <span className="block h-[2px] bg-champagne" />
                <span className="block h-[2px] bg-champagne" />
                <span className="block h-[2px] bg-champagne" />
              </motion.span>
              <span>Meni</span>
            </button>

            {showCategories && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.18 }}
                className="absolute z-50 mt-3 w-72 left-1/2 -translate-x-1/2 bg-espresso border border-champagne/20 rounded shadow-lg p-3 grid gap-2 lg:flex lg:flex-row lg:gap-3 lg:w-auto lg:left-0 lg:right-0 lg:mx-auto"
              >
                {categories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => {
                      setActiveCategory(category.id);
                      setShowCategories(false);
                    }}
                    className={`text-left lg:text-center font-body text-sm uppercase tracking-[0.12em] px-3 py-2 transition-colors duration-200 rounded-sm w-full lg:w-auto ${
                      activeCategory === category.id
                        ? "bg-champagne text-primary-foreground border-champagne"
                        : "bg-transparent text-muted-foreground hover:text-champagne"
                    }`}
                  >
                    {category.label}
                  </button>
                ))}
              </motion.div>
            )}
            </div>

            {/* Jelovnik button placed beside dropdown */}
            <button
              onClick={() => navigate('/jelovnik')}
              className="inline-flex items-center gap-2 font-body text-sm uppercase tracking-[0.15em] px-5 py-3 transition-all duration-300 border border-champagne/20 text-champagne bg-transparent hover:bg-espresso/6 hover:border-champagne/60 rounded"
            >
              Jelovnik
            </button>
          </div>
        </motion.div>
        {/* desktop tabs removed — single dropdown used for all sizes */}

        {/* Menu Content */}
        <div className="grid lg:grid-cols-5 gap-12 lg:gap-10 items-start max-w-7xl mx-auto">
          {/* Image */}
          <motion.div
            key={activeCategory + "-image"}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="relative aspect-[3/4] lg:col-span-2 lg:sticky lg:top-32"
          >
            <div className="absolute inset-0 border border-champagne/20 -translate-x-4 -translate-y-4" />
            <img
              src={categoryImages[activeCategory as keyof typeof categoryImages]}
              alt={activeCategory}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <span className="font-body text-[10px] uppercase tracking-[0.3em] text-champagne/80 block mb-2">
                {categories.find(c => c.id === activeCategory)?.label}
              </span>
              <div className="w-12 h-px bg-champagne/40" />
            </div>
          </motion.div>

          {/* Menu Items - Two Column Grid */}
          <motion.div
            key={activeCategory + "-items"}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-3 grid grid-cols-1 xl:grid-cols-2 gap-x-8 gap-y-1"
          >
            {menuItems[activeCategory].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className={`group py-5 relative cursor-pointer transition-all duration-300 ${
                  item.featured ? 'bg-champagne/5 -mx-4 px-4 rounded-sm' : '-mx-4 px-4'
                } hover:bg-cocoa/30`}
              >
                {/* Gold border effect on hover */}
                <div className="absolute inset-0 border border-transparent group-hover:border-champagne/40 transition-all duration-500 rounded-sm pointer-events-none">
                  {/* Corner accents */}
                  <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-champagne opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-champagne opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-champagne opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-champagne opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
                
                {item.featured && (
                  <span className="absolute -top-2 right-0 font-body text-[10px] uppercase tracking-[0.2em] text-champagne bg-espresso px-3 py-1 border border-champagne/30">
                    ✦ Preporuka kuhinje
                  </span>
                )}
                <div className="flex justify-between items-start gap-3 mb-1.5">
                  <h3 className={`font-display text-lg lg:text-xl transition-colors duration-300 ${
                    item.featured ? 'text-champagne' : 'text-foreground group-hover:text-champagne'
                  }`}>
                    {item.name}
                  </h3>
                  <span className="font-display text-base lg:text-lg text-champagne whitespace-nowrap">
                    {item.price} <span className="text-xs text-muted-foreground">RSD</span>
                  </span>
                </div>
                <p className="font-body text-xs text-muted-foreground line-height-luxury pr-8">
                  {item.description}
                </p>
                
                {/* Bottom divider line */}
                <div className="absolute bottom-0 left-4 right-4 h-px bg-champagne/10" />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default MenuSection;
 
