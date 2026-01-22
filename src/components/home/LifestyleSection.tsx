import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { products } from "@/data/products";
import ProductCard from "@/components/ui/ProductCard";

const LifestyleSection = () => {
  const newProducts = products.filter((p) => p.isNew).slice(0, 4);

  return (
    <section className="section-padding bg-background">
      <div className="container-wide">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
        >
          <div>
            <span className="text-av-gold font-medium tracking-wider text-sm">NOWE MODELE</span>
            <h2 className="font-display text-5xl md:text-6xl text-foreground mt-2">NOWOŚCI 2025</h2>
            <p className="text-muted-foreground mt-4 max-w-xl">
              Odkryj najnowsze modele z naszej kolekcji. Innowacyjne technologie i świeży design.
            </p>
          </div>
          <Link to="/produkty/nowa-kolekcja">
            <Button variant="outline" className="group">
              ZOBACZ WSZYSTKIE
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </motion.div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {newProducts.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>

        {/* Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 bg-gradient-cta rounded-2xl overflow-hidden"
        >
          <div className="grid lg:grid-cols-2 items-center">
            <div className="p-8 md:p-12 lg:p-16">
              <span className="inline-block px-3 py-1 bg-av-gold/20 text-av-gold rounded-full text-sm mb-4">
                KOLEKCJA LIMITOWANA
              </span>
              <h3 className="font-display text-4xl md:text-5xl text-av-cream mb-4">
                ACTIVEVIBE<br />NA KAŻDĄ DROGĘ
              </h3>
              <p className="text-av-beige/80 mb-6 max-w-md">
                Futurystyczny but sportowy w odcieniach beżu, zaprojektowany z myślą o 
                komforcie i zaawansowanej technologii. Limitowana edycja już dostępna.
              </p>
              <Link to="/produkty/limitowane">
                <Button className="bg-av-gold text-av-black hover:bg-av-gold-muted font-display tracking-wider">
                  ODKRYJ KOLEKCJĘ
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
            </div>
            <div className="relative h-64 lg:h-full min-h-[300px] bg-av-brown/20">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-48 h-48 rounded-full bg-av-gold/20 blur-3xl" />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default LifestyleSection;
