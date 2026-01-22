import { motion, AnimatePresence } from "framer-motion";
import { X, Plus, Minus, ShoppingBag, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/contexts/CartContext";
import { Link } from "react-router-dom";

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

const CartDrawer = () => {
  const { items, isCartOpen, setIsCartOpen, removeFromCart, updateQuantity, totalItems, totalPrice } = useCart();

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-card border-l border-border z-50 
                       flex flex-col shadow-av-elevated"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-border">
              <div className="flex items-center gap-3">
                <ShoppingBag className="w-6 h-6 text-av-brown" />
                <h2 className="font-display text-2xl tracking-wider">KOSZYK</h2>
                <span className="bg-av-gold text-av-black text-sm font-bold px-2 py-0.5 rounded-full">
                  {totalItems}
                </span>
              </div>
              <Button variant="ghost" size="icon" onClick={() => setIsCartOpen(false)}>
                <X className="w-6 h-6" />
              </Button>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto p-6">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center">
                  <ShoppingBag className="w-16 h-16 text-muted-foreground mb-4" />
                  <h3 className="font-display text-xl mb-2">Twój koszyk jest pusty</h3>
                  <p className="text-muted-foreground mb-6">
                    Dodaj produkty, aby rozpocząć zakupy
                  </p>
                  <Button 
                    onClick={() => setIsCartOpen(false)}
                    className="bg-av-brown text-av-cream hover:bg-av-black"
                    asChild
                  >
                    <Link to="/produkty">PRZEGLĄDAJ PRODUKTY</Link>
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  {items.map((item) => {
                    const imageSrc = imageMap[item.product.image] || shoeRunning;
                    return (
                      <motion.div
                        key={item.product.id}
                        layout
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: 100 }}
                        className="flex gap-4 bg-muted/50 rounded-lg p-4"
                      >
                        {/* Product Image */}
                        <div className="w-24 h-24 bg-gradient-card rounded-lg flex-shrink-0 overflow-hidden">
                          <img
                            src={imageSrc}
                            alt={item.product.name}
                            className="w-full h-full object-contain p-2"
                          />
                        </div>

                        {/* Product Info */}
                        <div className="flex-1 min-w-0">
                          <h4 className="font-display text-lg truncate">{item.product.name}</h4>
                          <p className="text-sm text-muted-foreground">{item.product.category}</p>
                          {item.size && (
                            <p className="text-sm text-muted-foreground">Rozmiar: {item.size}</p>
                          )}
                          <div className="flex items-center justify-between mt-2">
                            <span className="font-bold text-av-brown">{item.product.price} zł</span>
                            
                            {/* Quantity Controls */}
                            <div className="flex items-center gap-2">
                              <Button
                                variant="outline"
                                size="icon"
                                className="w-8 h-8"
                                onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                              >
                                <Minus className="w-4 h-4" />
                              </Button>
                              <span className="w-8 text-center font-medium">{item.quantity}</span>
                              <Button
                                variant="outline"
                                size="icon"
                                className="w-8 h-8"
                                onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                              >
                                <Plus className="w-4 h-4" />
                              </Button>
                            </div>
                          </div>
                        </div>

                        {/* Remove Button */}
                        <Button
                          variant="ghost"
                          size="icon"
                          className="text-muted-foreground hover:text-destructive flex-shrink-0"
                          onClick={() => removeFromCart(item.product.id)}
                        >
                          <Trash2 className="w-5 h-5" />
                        </Button>
                      </motion.div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t border-border p-6 space-y-4">
                {/* Subtotal */}
                <div className="space-y-2">
                  <div className="flex justify-between text-muted-foreground">
                    <span>Suma częściowa</span>
                    <span>{totalPrice.toFixed(2)} zł</span>
                  </div>
                  <div className="flex justify-between text-muted-foreground">
                    <span>Dostawa</span>
                    <span>{totalPrice >= 300 ? "GRATIS" : "19.99 zł"}</span>
                  </div>
                  <div className="flex justify-between font-display text-xl pt-2 border-t border-border">
                    <span>RAZEM</span>
                    <span className="text-av-brown">
                      {(totalPrice >= 300 ? totalPrice : totalPrice + 19.99).toFixed(2)} zł
                    </span>
                  </div>
                </div>

                {totalPrice < 300 && (
                  <p className="text-sm text-center text-muted-foreground">
                    Dodaj jeszcze za <span className="text-av-gold font-medium">{(300 - totalPrice).toFixed(2)} zł</span> do darmowej dostawy!
                  </p>
                )}

                {/* Checkout Button */}
                <Button 
                  className="w-full bg-av-brown text-av-cream hover:bg-av-black font-display text-lg tracking-wider py-6"
                  onClick={() => setIsCartOpen(false)}
                >
                  PRZEJDŹ DO KASY
                </Button>

                <Button
                  variant="outline"
                  className="w-full font-display tracking-wider"
                  onClick={() => setIsCartOpen(false)}
                  asChild
                >
                  <Link to="/produkty">KONTYNUUJ ZAKUPY</Link>
                </Button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartDrawer;
