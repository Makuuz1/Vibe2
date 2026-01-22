import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import heroShoe from "@/assets/hero-shoe.png";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-av-beige-light via-background to-av-beige/30">
      {/* Diagonal accent */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-av-beige/20 -skew-x-12 translate-x-1/4" />
        <div className="absolute bottom-0 left-0 w-1/3 h-1/2 bg-av-brown/5 skew-x-12 -translate-x-1/4" />
      </div>

      <div className="container-wide relative z-10 pt-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[calc(100vh-5rem)]">
          {/* Text Content */}
          <div className="order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span className="inline-block px-4 py-2 bg-av-gold/20 text-av-brown rounded-full 
                             text-sm font-medium tracking-wider mb-6">
                NOWA KOLEKCJA 2025
              </span>

              <h1 className="font-display text-6xl md:text-7xl lg:text-8xl xl:text-9xl leading-none mb-6">
                <span className="text-foreground">PRZEKROCZ</span>
                <br />
                <span className="text-foreground">SWOJE</span>
                <br />
                <span className="text-av-brown">GRANICE</span>
              </h1>

              <p className="text-lg md:text-xl text-muted-foreground max-w-xl mb-8 leading-relaxed">
                W ActiveVibe wierzymy, że każda aktywność to krok ku lepszej wersji siebie.
                Nasze obuwie łączy niezawodność, komfort i nowoczesny design, wspierając
                Twoją pasję i pomagając przekraczać granice.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/produkty">
                  <Button className="btn-hero group">
                    ODKRYJ KOLEKCJĘ
                    <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
                <Button variant="outline" className="btn-outline-hero group">
                  <Play className="mr-2 w-5 h-5" />
                  ZOBACZ FILM
                </Button>
              </div>

              {/* Stats */}
              <div className="flex gap-8 mt-12 pt-8 border-t border-border">
                <div>
                  <div className="font-display text-4xl text-av-brown">150K+</div>
                  <div className="text-sm text-muted-foreground">Zadowolonych klientów</div>
                </div>
                <div>
                  <div className="font-display text-4xl text-av-brown">50+</div>
                  <div className="text-sm text-muted-foreground">Modeli butów</div>
                </div>
                <div>
                  <div className="font-display text-4xl text-av-brown">10</div>
                  <div className="text-sm text-muted-foreground">Lat doświadczenia</div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Hero Image */}
          <div className="order-1 lg:order-2 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 1, delay: 0.3 }}
              className="relative"
            >
              {/* Glow effect */}
              <div className="absolute inset-0 bg-av-gold/20 blur-3xl rounded-full scale-75" />

              {/* Main shoe image */}
              <img
                src={heroShoe}
                alt="ActiveVibe Premium Running Shoe"
                className="relative z-10 w-full max-w-2xl mx-auto animate-float drop-shadow-2xl rounded-xl"
              />

              {/* Floating elements */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-10 right-10 bg-card p-4 rounded-lg shadow-av-card"
              >
                <div className="font-display text-2xl text-av-brown">4.9★</div>
                <div className="text-xs text-muted-foreground">Średnia ocena</div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="absolute bottom-20 left-0 bg-av-brown text-av-cream p-4 rounded-lg shadow-av-elevated"
              >
                <div className="font-display text-xl">VIBEFOAM PRO</div>
                <div className="text-xs text-av-beige/80">Technologia amortyzacji</div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="w-6 h-10 rounded-full border-2 border-av-brown/30 flex items-start justify-center p-2">
          <div className="w-1.5 h-3 bg-av-brown rounded-full animate-pulse" />
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
