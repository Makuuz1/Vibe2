import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Heart, ShoppingBag, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Product } from "@/data/products";
import { useCart } from "@/contexts/CartContext";
import { toast } from "sonner";

import shoeRunning from "@/assets/shoe-running-1.png";
import shoeTraining from "@/assets/shoe-training-1.png";
import shoeLifestyle from "@/assets/shoe-lifestyle-1.png";
import shoeOutdoor from "@/assets/shoe-outdoor-1.png";

const imageMap: Record<string, string> = {
  "/shoe-running-1.png": shoeRunning,
  "/shoe-training-1.png": shoeTraining,
  "/shoe-lifestyle-1.png": shoeLifestyle,
  "/shoe-outdoor-1.png": shoeOutdoor,
};

interface ProductCardProps {
  product: Product;
  index?: number;
}

const ProductCard = ({ product, index = 0 }: ProductCardProps) => {
  const { addToCart } = useCart();
  const imageSrc = imageMap[product.image] || shoeRunning;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addToCart(product);
    toast.success(`${product.name} dodano do koszyka!`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className="group"
    >
      <Link to={`/produkt/${product.id}`} className="block">
        <div className="relative bg-gradient-card rounded-xl overflow-hidden shadow-av-card 
                        transition-all duration-500 hover:shadow-av-elevated hover:-translate-y-2">
          {/* Badge */}
          {product.badge && (
            <div className={`absolute top-4 left-4 z-10 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider
              ${product.badge === "Bestseller" ? "bg-av-gold text-av-black" : ""}
              ${product.badge === "Nowy" || product.badge === "Pro" ? "bg-av-brown text-av-cream" : ""}
              ${product.badge.includes("%") ? "bg-destructive text-destructive-foreground" : ""}
              ${product.badge === "Limitowany" || product.badge === "Signature" || product.badge === "Anniversary" || product.badge === "Premium" 
                ? "bg-av-black text-av-gold border border-av-gold" : ""}
            `}>
              {product.badge}
            </div>
          )}

          {/* Wishlist Button */}
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-4 right-4 z-10 bg-background/80 backdrop-blur-sm 
                       opacity-0 group-hover:opacity-100 transition-opacity hover:bg-background hover:text-destructive"
            onClick={(e) => {
              e.preventDefault();
              // Add to wishlist logic
            }}
          >
            <Heart className="w-5 h-5" />
          </Button>

          {/* Image */}
          <div className="relative h-64 p-6 flex items-center justify-center overflow-hidden">
            <img
              src={imageSrc}
              alt={product.name}
              className="w-full h-full object-contain transition-transform duration-500 
                         group-hover:scale-110 group-hover:rotate-[-5deg]"
            />
          </div>

          {/* Quick Add */}
          <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-card to-transparent
                          translate-y-full group-hover:translate-y-0 transition-transform duration-300">
            <Button
              className="w-full bg-av-brown text-av-cream hover:bg-av-black font-display tracking-wider"
              onClick={handleAddToCart}
            >
              <ShoppingBag className="w-4 h-4 mr-2" />
              DODAJ DO KOSZYKA
            </Button>
          </div>
        </div>

        {/* Product Info */}
        <div className="mt-4 space-y-2">
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 fill-av-gold text-av-gold" />
              <span className="text-sm font-medium">{product.rating}</span>
            </div>
            <span className="text-sm text-muted-foreground">({product.reviews} opinii)</span>
          </div>
          
          <h3 className="font-display text-xl text-foreground group-hover:text-av-brown transition-colors">
            {product.name}
          </h3>
          
          <div className="flex items-center gap-2">
            <span className="font-bold text-lg">{product.price} zł</span>
            {product.originalPrice && (
              <span className="text-muted-foreground line-through text-sm">
                {product.originalPrice} zł
              </span>
            )}
          </div>

          {/* Colors */}
          <div className="flex gap-1">
            {product.colors.slice(0, 4).map((color, i) => (
              <div
                key={i}
                className="w-4 h-4 rounded-full border border-border"
                style={{
                  backgroundColor: 
                    color === "Beżowy" ? "hsl(35, 30%, 78%)" :
                    color === "Brązowy" ? "hsl(30, 30%, 35%)" :
                    color === "Czarny" ? "hsl(30, 10%, 8%)" :
                    color === "Biały" ? "hsl(40, 30%, 95%)" :
                    color === "Szary" ? "hsl(30, 10%, 50%)" :
                    color === "Złoty" ? "hsl(38, 60%, 50%)" :
                    color === "Kremowy" ? "hsl(40, 25%, 90%)" :
                    "hsl(30, 20%, 70%)"
                }}
                title={color}
              />
            ))}
            {product.colors.length > 4 && (
              <span className="text-xs text-muted-foreground ml-1">+{product.colors.length - 4}</span>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default ProductCard;
