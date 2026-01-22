import { motion } from "framer-motion";
import { ArrowRight, Leaf, Heart, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const MissionSection = () => {
  const values = [
    {
      icon: Heart,
      title: "Pasja do Ruchu",
      description: "Wierzymy, że aktywność fizyczna zmienia życie na lepsze.",
    },
    {
      icon: Sparkles,
      title: "Innowacja",
      description: "Nieustannie rozwijamy technologie dla Twojego komfortu.",
    },
    {
      icon: Leaf,
      title: "Zrównoważony Rozwój",
      description: "Dbamy o planetę, używając ekologicznych materiałów.",
    },
  ];

  return (
    <section className="section-padding bg-av-beige-light relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-av-beige/50 -skew-x-12 translate-x-1/4" />
      
      <div className="container-wide relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left - Values */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-av-gold font-medium tracking-wider text-sm">NASZA MISJA</span>
            <h2 className="font-display text-5xl md:text-6xl text-foreground mt-2 mb-6">
              KAŻDY KROK<br />MA ZNACZENIE
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              W ActiveVibe wierzymy, że każda aktywność to krok ku lepszej wersji siebie. 
              Nasza misja to tworzenie obuwia, które łączy niezawodność, komfort i nowoczesny 
              design, wspierając Twoją pasję i pomagając przekraczać granice.
            </p>

            <div className="space-y-6 mb-8">
              {values.map((value, index) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex gap-4 items-start"
                >
                  <div className="w-12 h-12 rounded-lg bg-av-brown flex items-center justify-center flex-shrink-0">
                    <value.icon className="w-6 h-6 text-av-cream" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl text-foreground mb-1">{value.title}</h3>
                    <p className="text-muted-foreground">{value.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <Link to="/o-nas">
              <Button variant="outline" className="group">
                POZNAJ NAS LEPIEJ
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </motion.div>

          {/* Right - Image/Stats */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="bg-card rounded-2xl p-8 shadow-av-card">
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center p-6 bg-av-beige/50 rounded-xl">
                  <div className="font-display text-5xl text-av-brown mb-2">10</div>
                  <div className="text-muted-foreground text-sm">Lat na rynku</div>
                </div>
                <div className="text-center p-6 bg-av-beige/50 rounded-xl">
                  <div className="font-display text-5xl text-av-brown mb-2">50+</div>
                  <div className="text-muted-foreground text-sm">Modeli butów</div>
                </div>
                <div className="text-center p-6 bg-av-beige/50 rounded-xl">
                  <div className="font-display text-5xl text-av-brown mb-2">150K</div>
                  <div className="text-muted-foreground text-sm">Zadowolonych klientów</div>
                </div>
                <div className="text-center p-6 bg-av-beige/50 rounded-xl">
                  <div className="font-display text-5xl text-av-brown mb-2">30%</div>
                  <div className="text-muted-foreground text-sm">Materiałów z recyklingu</div>
                </div>
              </div>

              <div className="mt-8 p-6 bg-av-brown rounded-xl text-av-cream">
                <blockquote className="text-lg italic mb-4">
                  "Dążymy do tego, by inspirować do aktywnego stylu życia, niezależnie od celu 
                  czy wyzwań, które stawiasz przed sobą."
                </blockquote>
                <div className="text-av-beige/80 text-sm">— Założyciele ActiveVibe</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default MissionSection;
