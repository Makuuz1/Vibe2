import { motion } from "framer-motion";
import { ArrowRight, Truck, RotateCcw, Shield, Gift } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const benefits = [
  {
    icon: Truck,
    title: "Darmowa Dostawa",
    description: "Przy zamówieniach powyżej 300 zł",
  },
  {
    icon: RotateCcw,
    title: "30 Dni na Zwrot",
    description: "Bez podawania przyczyny",
  },
  {
    icon: Shield,
    title: "2 Lata Gwarancji",
    description: "Na wszystkie produkty",
  },
  {
    icon: Gift,
    title: "Program Lojalnościowy",
    description: "Zbieraj punkty za zakupy",
  },
];

const CTASection = () => {
  return (
    <section className="section-padding bg-av-black text-av-cream relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] 
                        bg-av-brown/10 rounded-full blur-3xl" />
      </div>

      <div className="container-wide relative z-10">
        {/* Benefits */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-center"
            >
              <div className="w-14 h-14 rounded-full bg-av-gold/20 flex items-center justify-center mx-auto mb-4">
                <benefit.icon className="w-7 h-7 text-av-gold" />
              </div>
              <h3 className="font-display text-lg mb-1">{benefit.title}</h3>
              <p className="text-av-beige/60 text-sm">{benefit.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Main CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto"
        >
          <h2 className="font-display text-5xl md:text-6xl lg:text-7xl mb-6">
            GOTOWY NA<br />
            <span className="text-av-gold">AKTYWNOŚĆ?</span>
          </h2>
          <p className="text-av-beige/80 text-lg mb-8 max-w-xl mx-auto">
            Dołącz do społeczności ActiveVibe. Znajdź buty idealne dla Twojego stylu życia 
            i zacznij przekraczać swoje granice już dziś.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/produkty">
              <Button className="bg-av-gold text-av-black hover:bg-av-gold-muted font-display 
                               tracking-wider text-lg px-8 py-6 group">
                ROZPOCZNIJ ZAKUPY
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link to="/kontakt">
              <Button variant="outline" className="border-av-beige/30 text-av-cream hover:bg-av-beige/10 
                                                   font-display tracking-wider text-lg px-8 py-6">
                SKONTAKTUJ SIĘ
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
