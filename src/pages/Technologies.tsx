import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Zap, Wind, Target, Rocket, Shield, Feather } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { technologies as techData } from "@/data/products";

const Technologies = () => {
  const fullTechnologies = [
    {
      id: "vibefoam",
      name: "VibeFoam Pro",
      tagline: "Maksymalny zwrot energii",
      description: "Nasza flagowa technologia amortyzacji wykorzystuje innowacyjną strukturę komórkową, która absorbuje uderzenia i zwraca energię przy każdym kroku.",
      features: ["85% zwrot energii", "40% lżejsza od tradycyjnej pianki", "Trwałość ponad 1000 km"],
      icon: Zap,
      color: "from-av-gold to-av-gold-muted",
    },
    {
      id: "aeromesh",
      name: "AeroMesh",
      tagline: "360° wentylacja",
      description: "Wielowarstwowa konstrukcja mesh z perforacjami strategicznie rozmieszczonymi w strefach intensywnego pocenia się.",
      features: ["Ultra-oddychająca siatka", "Szybkie odprowadzanie wilgoci", "Lekka konstrukcja"],
      icon: Wind,
      color: "from-av-brown to-av-brown-light",
    },
    {
      id: "dynamicfit",
      name: "DynamicFit",
      tagline: "Adaptacyjne dopasowanie",
      description: "Elastyczna konstrukcja cholewki dopasowuje się do indywidualnego kształtu stopy, zapewniając perfekcyjne trzymanie.",
      features: ["Anatomiczny kształt", "Bezszwowa konstrukcja", "Eliminacja punktów ucisku"],
      icon: Target,
      color: "from-av-brown-light to-av-beige",
    },
    {
      id: "carbonplate",
      name: "CarbonPlate",
      tagline: "Wyścigowa technologia",
      description: "Pełnowymiarowa płytka z włókna węglowego zamontowana w międzypodeszwie zwiększa sztywność i propulsję.",
      features: ["Zwiększona propulsja", "Optymalna sztywność", "Profesjonalna wydajność"],
      icon: Rocket,
      color: "from-av-black to-av-brown",
    },
    {
      id: "trailgrip",
      name: "TrailGrip",
      tagline: "Pewność na szlaku",
      description: "Wielokierunkowe rzeźbienie podeszwy z mieszanki gumy o wysokiej przyczepności dla doskonałej trakcji.",
      features: ["Agresywny bieżnik", "Samoczyszcząca konstrukcja", "Trakcja na każdej nawierzchni"],
      icon: Shield,
      color: "from-av-brown to-av-black",
    },
    {
      id: "ultralight",
      name: "UltraLight",
      tagline: "Lekkość bez kompromisów",
      description: "Zaawansowane materiały kompozytowe redukują wagę buta bez utraty wsparcia i wytrzymałości.",
      features: ["30% redukcja wagi", "Pełne wsparcie", "Zwiększona responsywność"],
      icon: Feather,
      color: "from-av-beige to-av-cream",
    },
  ];

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-20">
        {/* Hero */}
        <section className="relative bg-gradient-cta text-av-cream py-20 md:py-32 overflow-hidden">
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] 
                          bg-av-gold/30 rounded-full blur-3xl" />
          </div>
          <div className="container-wide relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-3xl mx-auto text-center"
            >
              <span className="text-av-gold font-medium tracking-wider text-sm">INNOWACJE</span>
              <h1 className="font-display text-6xl md:text-7xl lg:text-8xl mt-4 mb-6">
                TECHNOLOGIA<br />NA KAŻDY KROK
              </h1>
              <p className="text-av-beige/80 text-xl leading-relaxed">
                Każdy but ActiveVibe to połączenie najnowszych technologii i lat badań. 
                Poznaj innowacje, które czynią nasze obuwie wyjątkowym.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Technologies Grid */}
        <section className="section-padding bg-background">
          <div className="container-wide">
            <div className="space-y-24">
              {fullTechnologies.map((tech, index) => (
                <motion.div
                  key={tech.id}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className={`grid lg:grid-cols-2 gap-12 items-center ${
                    index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                  }`}
                >
                  {/* Content */}
                  <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                    <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br ${tech.color} mb-6`}>
                      <tech.icon className="w-8 h-8 text-av-cream" />
                    </div>
                    <h2 className="font-display text-4xl md:text-5xl text-foreground mb-2">
                      {tech.name}
                    </h2>
                    <p className="text-av-gold font-medium tracking-wider text-sm mb-4">
                      {tech.tagline}
                    </p>
                    <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                      {tech.description}
                    </p>
                    <ul className="space-y-3">
                      {tech.features.map((feature) => (
                        <li key={feature} className="flex items-center gap-3">
                          <div className="w-2 h-2 rounded-full bg-av-gold" />
                          <span className="text-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Visual */}
                  <div className={`relative ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                    <div className={`aspect-square rounded-3xl bg-gradient-to-br ${tech.color} p-12 flex items-center justify-center`}>
                      <tech.icon className="w-32 h-32 text-av-cream/30" />
                    </div>
                    <div className="absolute -bottom-4 -right-4 bg-card p-4 rounded-xl shadow-av-elevated">
                      <div className="font-display text-2xl text-av-brown">{tech.name}</div>
                      <div className="text-sm text-muted-foreground">ActiveVibe Technology</div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* R&D Section */}
        <section className="section-padding bg-av-beige-light">
          <div className="container-wide">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <span className="text-av-gold font-medium tracking-wider text-sm">R&D</span>
                <h2 className="font-display text-5xl text-foreground mt-2 mb-6">
                  NIEUSTANNY ROZWÓJ
                </h2>
                <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                  Nasz zespół badawczo-rozwojowy nieustannie pracuje nad nowymi rozwiązaniami. 
                  Współpracujemy z najlepszymi sportowcami i biomechanikami, by tworzyć obuwie 
                  przyszłości.
                </p>
                <div className="grid grid-cols-2 gap-6">
                  <div className="bg-card p-6 rounded-xl">
                    <div className="font-display text-4xl text-av-brown mb-2">25+</div>
                    <div className="text-muted-foreground text-sm">Inżynierów w zespole</div>
                  </div>
                  <div className="bg-card p-6 rounded-xl">
                    <div className="font-display text-4xl text-av-brown mb-2">12</div>
                    <div className="text-muted-foreground text-sm">Patentów technologicznych</div>
                  </div>
                  <div className="bg-card p-6 rounded-xl">
                    <div className="font-display text-4xl text-av-brown mb-2">5000+</div>
                    <div className="text-muted-foreground text-sm">Godzin testów rocznie</div>
                  </div>
                  <div className="bg-card p-6 rounded-xl">
                    <div className="font-display text-4xl text-av-brown mb-2">50+</div>
                    <div className="text-muted-foreground text-sm">Sportowców-testerów</div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-av-brown text-av-cream p-8 rounded-2xl"
              >
                <h3 className="font-display text-2xl mb-6">Proces Tworzenia</h3>
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="w-8 h-8 rounded-full bg-av-gold text-av-black flex items-center justify-center font-bold flex-shrink-0">1</div>
                    <div>
                      <h4 className="font-medium mb-1">Badania i Analiza</h4>
                      <p className="text-av-beige/70 text-sm">Analiza biomechaniczna i potrzeb użytkowników</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-8 h-8 rounded-full bg-av-gold text-av-black flex items-center justify-center font-bold flex-shrink-0">2</div>
                    <div>
                      <h4 className="font-medium mb-1">Projektowanie</h4>
                      <p className="text-av-beige/70 text-sm">Tworzenie prototypów i testowanie materiałów</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-8 h-8 rounded-full bg-av-gold text-av-black flex items-center justify-center font-bold flex-shrink-0">3</div>
                    <div>
                      <h4 className="font-medium mb-1">Testowanie</h4>
                      <p className="text-av-beige/70 text-sm">Intensywne testy z profesjonalnymi sportowcami</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-8 h-8 rounded-full bg-av-gold text-av-black flex items-center justify-center font-bold flex-shrink-0">4</div>
                    <div>
                      <h4 className="font-medium mb-1">Produkcja</h4>
                      <p className="text-av-beige/70 text-sm">Precyzyjna produkcja z kontrolą jakości</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="section-padding bg-background">
          <div className="container-wide text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="font-display text-5xl text-foreground mb-6">
                DOŚWIADCZ RÓŻNICY
              </h2>
              <p className="text-muted-foreground text-lg max-w-xl mx-auto mb-8">
                Wypróbuj nasze technologie w praktyce. Znajdź buty idealne dla Twojego stylu aktywności.
              </p>
              <Link to="/produkty">
                <Button className="btn-hero group">
                  ZOBACZ PRODUKTY
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Technologies;
