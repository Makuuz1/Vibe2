import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ShoppingBag, Heart, User, ChevronDown, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { categories } from "@/data/products";
import { useCart } from "@/contexts/CartContext";
import logo from "@/assets/LOGO.svg";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const location = useLocation();
  const { totalItems, setIsCartOpen } = useCart();

  const navLinks = [
    { name: "Nowa Kolekcja", href: "/produkty/nowa-kolekcja", highlight: false },
    { name: "Produkty", href: "/produkty", hasDropdown: true },
    { name: "Technologie", href: "/technologie" },
    { name: "O Nas", href: "/o-nas" },
    { name: "Blog", href: "/blog" },
    { name: "Kontakt", href: "/kontakt" },
    { name: "Wyprzedaż", href: "/produkty/wyprzedaz", highlight: true },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-md border-b border-border">
      <nav className="container-wide">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 flex items-center justify-center">
              <img src={logo} alt="Logo" />
            </div>
            <span className="font-display text-2xl tracking-wider text-foreground">
              ACTIVEVIBE
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <div
                key={link.name}
                className="relative"
                onMouseEnter={() => link.hasDropdown && setActiveDropdown(link.name)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <Link
                  to={link.href}
                  className={`font-display text-lg tracking-wider transition-colors flex items-center gap-1
                    ${link.highlight
                      ? "text-av-gold hover:text-av-gold-muted"
                      : "text-foreground hover:text-av-brown-light"
                    }
                    ${location.pathname === link.href ? "text-av-brown" : ""}
                  `}
                >
                  {link.name}
                  {link.hasDropdown && <ChevronDown className="w-4 h-4" />}
                </Link>

                {/* Dropdown */}
                <AnimatePresence>
                  {link.hasDropdown && activeDropdown === link.name && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute top-full left-0 mt-2 w-64 bg-card rounded-lg shadow-av-elevated border border-border p-4"
                    >
                      {categories.map((category) => (
                        <Link
                          key={category.id}
                          to={`/produkty/${category.slug}`}
                          className="block py-2 px-3 rounded-md hover:bg-muted transition-colors"
                        >
                          <span className="font-medium text-foreground">{category.name}</span>
                          <p className="text-sm text-muted-foreground">{category.description}</p>
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="hidden md:flex">
              <Search className="w-5 h-5" />
            </Button>
            <Button variant="ghost" size="icon" className="hidden md:flex">
              <User className="w-5 h-5" />
            </Button>
            <Button variant="ghost" size="icon" className="hidden md:flex">
              <Heart className="w-5 h-5" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="relative"
              onClick={() => setIsCartOpen(true)}
            >
              <ShoppingBag className="w-5 h-5" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-av-gold text-av-black text-xs rounded-full flex items-center justify-center font-bold">
                  {totalItems}
                </span>
              )}
            </Button>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden border-t border-border"
            >
              <div className="py-4 space-y-2">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    to={link.href}
                    onClick={() => setIsOpen(false)}
                    className={`block py-3 px-4 font-display text-lg tracking-wider rounded-md transition-colors
                      ${link.highlight
                        ? "text-av-gold bg-av-gold/10"
                        : "text-foreground hover:bg-muted"
                      }
                    `}
                  >
                    {link.name}
                  </Link>
                ))}
                <div className="flex gap-4 pt-4 px-4">
                  <Button variant="outline" className="flex-1">
                    <User className="w-4 h-4 mr-2" />
                    Zaloguj się
                  </Button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
};

export default Navbar;
