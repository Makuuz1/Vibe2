import { motion } from "framer-motion";
import { ArrowRight, Zap, Wind, Target, Rocket } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const technologies = [
  {
    id: "vibefoam",
    name: "VibeFoam Pro",
    description: "Zaawansowana pianka amortyzująca z maksymalnym zwrotem energii do 85%.",
    icon: Zap,
    color: "bg-av-gold",
  },
  {
    id: "aeromesh",
    name: "AeroMesh",
    description: "Ultra-oddychająca siatka z 360° wentylacją dla suchych stóp.",
    icon: Wind,
    color: "bg-av-brown",
  },
  {
    id: "dynamicfit",
    name: "DynamicFit",
    description: "Adaptacyjny system dopasowania do indywidualnego kształtu stopy.",
    icon: Target,
    color: "bg-av-brown-light",
  },
  {
    id: "carbonplate",
    name: "CarbonPlate",
    description: "Płytka karbonowa zwiększająca propulsję i efektywność biegu.",
    icon: Rocket,
    color: "bg-av-black",
  },
];

const TechnologiesSection = () => {
  return (
    <section className="section-padding bg-av-brown text-av-cream relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-full h-full" 
             style={{ 
               backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 10px, currentColor 10px, currentColor 11px)` 
             }} 
        />
      </div>

      <div className="container-wide relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-av-gold font-medium tracking-wider text-sm">INNOWACJE</span>
            <h2 className="font-display text-5xl md:text-6xl lg:text-7xl mt-2 mb-6">
              TECHNOLOGIA<br />NA KAŻDY KROK
            </h2>
            <p className="text-av-beige/80 text-lg leading-relaxed mb-8 max-w-lg">
              Każdy but ActiveVibe to połączenie najnowszych technologii i lat badań. 
              Tworzymy obuwie, które nie tylko wygląda świetnie, ale przede wszystkim 
              wspiera Twoje ciało podczas każdej aktywności.
            </p>
            <Link to="/technologie">
              <Button className="bg-av-gold text-av-black hover:bg-av-gold-muted font-display tracking-wider group">
                POZNAJ NASZE TECHNOLOGIE
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </motion.div>

          {/* Right - Tech Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {technologies.map((tech, index) => (
              <motion.div
                key={tech.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-av-black/30 backdrop-blur-sm border border-av-beige/10 rounded-xl p-6
                           hover:bg-av-black/50 hover:border-av-gold/30 transition-all duration-300 group"
              >
                <div className={`w-12 h-12 ${tech.color} rounded-lg flex items-center justify-center mb-4
                                group-hover:scale-110 transition-transform`}>
                  <tech.icon className="w-6 h-6 text-av-cream" />
                </div>
                <h3 className="font-display text-xl mb-2">{tech.name}</h3>
                <p className="text-av-beige/70 text-sm leading-relaxed">{tech.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechnologiesSection;
