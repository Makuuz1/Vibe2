import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

import shoeRunning from "@/assets/shoe-running-1.png";
import shoeTraining from "@/assets/shoe-training-1.png";
import shoeLifestyle from "@/assets/shoe-lifestyle-1.png";
import shoeOutdoor from "@/assets/shoe-outdoor-1.png";

const categories = [
  {
    id: "running",
    name: "BIEGANIE",
    description: "Maksymalna wydajność",
    image: shoeRunning,
    href: "/produkty/bieganie",
    count: "24 modele",
  },
  {
    id: "training",
    name: "TRENING",
    description: "Wszechstronność na siłowni",
    image: shoeTraining,
    href: "/produkty/trening",
    count: "18 modeli",
  },
  {
    id: "lifestyle",
    name: "LIFESTYLE",
    description: "Sportowy styl na co dzień",
    image: shoeLifestyle,
    href: "/produkty/lifestyle",
    count: "32 modele",
  },
  {
    id: "outdoor",
    name: "OUTDOOR",
    description: "Na każdą przygodę",
    image: shoeOutdoor,
    href: "/produkty/outdoor",
    count: "15 modeli",
  },
];

const CategoriesSection = () => {
  return (
    <section className="section-padding bg-av-beige-light">
      <div className="container-wide">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-av-gold font-medium tracking-wider text-sm">KATEGORIE</span>
          <h2 className="font-display text-5xl md:text-6xl text-foreground mt-2">
            ZNAJDŹ SWÓJ STYL
          </h2>
        </motion.div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Link
                to={category.href}
                className="group block relative bg-card rounded-2xl overflow-hidden h-80 shadow-av-card
                           transition-all duration-500 hover:shadow-av-elevated"
              >
                {/* Background gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-av-black/80 via-av-black/20 to-transparent z-10" />
                
                {/* Image */}
                <div className="absolute inset-0 flex items-center justify-center p-8">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-contain transition-all duration-700 
                               group-hover:scale-110 group-hover:rotate-[-5deg]"
                  />
                </div>

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-6 z-20">
                  <span className="text-av-beige/70 text-sm">{category.count}</span>
                  <h3 className="font-display text-3xl text-av-cream mb-1">{category.name}</h3>
                  <p className="text-av-beige/80 text-sm mb-4">{category.description}</p>
                  
                  <div className="flex items-center gap-2 text-av-gold font-medium text-sm
                                  group-hover:gap-4 transition-all">
                    SPRAWDŹ
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoriesSection;
