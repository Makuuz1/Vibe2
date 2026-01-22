import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import ProductCard from "@/components/ui/ProductCard";
import { products } from "@/data/products";

const BestsellersSection = () => {
  const bestsellers = products.filter((p) => p.isBestseller).slice(0, 4);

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
            <span className="text-av-gold font-medium tracking-wider text-sm">NAJPOPULARNIEJSZE</span>
            <h2 className="font-display text-5xl md:text-6xl text-foreground mt-2">BESTSELLERY</h2>
            <p className="text-muted-foreground mt-4 max-w-xl">
              Odkryj nasze najchętniej wybierane modele. Sprawdzone przez tysiące aktywnych ludzi.
            </p>
          </div>
          <Link to="/produkty?sort=bestseller">
            <Button variant="outline" className="group">
              ZOBACZ WSZYSTKIE
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </motion.div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {bestsellers.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default BestsellersSection;
