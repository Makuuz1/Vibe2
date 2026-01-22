import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Heart, Users, Leaf, Lightbulb, Target, Award } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";

const About = () => {
  const values = [
    {
      icon: Heart,
      title: "Pasja do Ruchu",
      description: "Wierzymy, że aktywność fizyczna zmienia życie. Każdy krok, każdy trening, każdy bieg przybliża nas do lepszej wersji siebie.",
    },
    {
      icon: Lightbulb,
      title: "Innowacja",
      description: "Nieustannie rozwijamy nasze technologie. Inwestujemy w badania i rozwój, by oferować najlepsze rozwiązania.",
    },
    {
      icon: Users,
      title: "Społeczność",
      description: "Budujemy społeczność aktywnych ludzi, którzy wzajemnie się inspirują i motywują do działania.",
    },
    {
      icon: Leaf,
      title: "Zrównoważony Rozwój",
      description: "Dbamy o planetę. 30% naszych materiałów pochodzi z recyklingu, a do 2030 roku planujemy osiągnąć 100%.",
    },
  ];

  const milestones = [
    { year: "2015", title: "Założenie ActiveVibe", description: "Rozpoczęcie działalności w małym warsztacie w Warszawie." },
    { year: "2017", title: "VibeFoam Pro", description: "Wprowadzenie przełomowej technologii amortyzacji." },
    { year: "2019", title: "Ekspansja międzynarodowa", description: "Wejście na rynki europejskie." },
    { year: "2021", title: "100K klientów", description: "Osiągnięcie kamienia milowego." },
    { year: "2023", title: "Kolekcja Eco", description: "Pierwsza w pełni ekologiczna linia produktów." },
    { year: "2025", title: "Nowa era", description: "10 lat innowacji i 50+ modeli w ofercie." },
  ];

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-20">
        {/* Hero */}
        <section className="relative bg-av-brown text-av-cream py-20 md:py-32 overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-0 w-full h-full"
                 style={{ backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 10px, currentColor 10px, currentColor 11px)` }} />
          </div>
          <div className="container-wide relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-3xl"
            >
              <span className="text-av-gold font-medium tracking-wider text-sm">O NAS</span>
              <h1 className="font-display text-6xl md:text-7xl lg:text-8xl mt-4 mb-6">
                KAŻDY KROK<br />MA ZNACZENIE
              </h1>
              <p className="text-av-beige/80 text-xl leading-relaxed">
                W ActiveVibe wierzymy, że każda aktywność to krok ku lepszej wersji siebie. 
                Od 10 lat tworzymy obuwie, które łączy niezawodność, komfort i nowoczesny design.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Mission */}
        <section className="section-padding bg-background">
          <div className="container-wide">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <span className="text-av-gold font-medium tracking-wider text-sm">NASZA MISJA</span>
                <h2 className="font-display text-5xl text-foreground mt-2 mb-6">
                  INSPIRUJEMY DO RUCHU
                </h2>
                <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                  Naszą misją jest tworzenie obuwia, które nie tylko wygląda świetnie, ale przede 
                  wszystkim wspiera Twoje ciało podczas każdej aktywności. Dążymy do tego, by 
                  inspirować do aktywnego stylu życia.
                </p>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  Wierzymy, że każdy człowiek ma w sobie potencjał do osiągania niezwykłych rzeczy. 
                  Nasze buty mają Ci w tym pomóc - niezależnie od tego, czy biegniesz maraton, 
                  trenujesz na siłowni, czy po prostu spacorujesz po mieście.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="grid grid-cols-2 gap-4"
              >
                <div className="bg-av-beige-light p-8 rounded-2xl text-center">
                  <div className="font-display text-5xl text-av-brown mb-2">10</div>
                  <div className="text-muted-foreground">Lat doświadczenia</div>
                </div>
                <div className="bg-av-beige-light p-8 rounded-2xl text-center">
                  <div className="font-display text-5xl text-av-brown mb-2">50+</div>
                  <div className="text-muted-foreground">Modeli butów</div>
                </div>
                <div className="bg-av-beige-light p-8 rounded-2xl text-center">
                  <div className="font-display text-5xl text-av-brown mb-2">150K</div>
                  <div className="text-muted-foreground">Zadowolonych klientów</div>
                </div>
                <div className="bg-av-beige-light p-8 rounded-2xl text-center">
                  <div className="font-display text-5xl text-av-brown mb-2">15</div>
                  <div className="text-muted-foreground">Krajów</div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="section-padding bg-av-beige-light">
          <div className="container-wide">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <span className="text-av-gold font-medium tracking-wider text-sm">NASZE WARTOŚCI</span>
              <h2 className="font-display text-5xl text-foreground mt-2">CZYM SIĘ KIERUJEMY</h2>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((value, index) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-card p-8 rounded-2xl shadow-av-card"
                >
                  <div className="w-14 h-14 rounded-xl bg-av-brown flex items-center justify-center mb-6">
                    <value.icon className="w-7 h-7 text-av-cream" />
                  </div>
                  <h3 className="font-display text-xl text-foreground mb-3">{value.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{value.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Timeline */}
        <section className="section-padding bg-background">
          <div className="container-wide">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <span className="text-av-gold font-medium tracking-wider text-sm">NASZA HISTORIA</span>
              <h2 className="font-display text-5xl text-foreground mt-2">10 LAT INNOWACJI</h2>
            </motion.div>

            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-1/2 top-0 bottom-0 w-px bg-border hidden md:block" />
              
              <div className="space-y-12">
                {milestones.map((milestone, index) => (
                  <motion.div
                    key={milestone.year}
                    initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className={`flex items-center gap-8 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                  >
                    <div className={`flex-1 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                      <div className="bg-card p-6 rounded-xl shadow-av-card inline-block">
                        <div className="font-display text-3xl text-av-gold mb-2">{milestone.year}</div>
                        <h3 className="font-display text-xl text-foreground mb-2">{milestone.title}</h3>
                        <p className="text-muted-foreground">{milestone.description}</p>
                      </div>
                    </div>
                    <div className="hidden md:flex w-4 h-4 rounded-full bg-av-brown border-4 border-background" />
                    <div className="flex-1 hidden md:block" />
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Sustainability */}
        <section id="zrownowazony-rozwoj" className="section-padding bg-av-brown text-av-cream">
          <div className="container-wide">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <span className="text-av-gold font-medium tracking-wider text-sm">EKO</span>
                <h2 className="font-display text-5xl mt-2 mb-6">
                  ZRÓWNOWAŻONY ROZWÓJ
                </h2>
                <p className="text-av-beige/80 text-lg leading-relaxed mb-6">
                  Dbamy o planetę na każdym etapie produkcji. Nasze zobowiązania ekologiczne 
                  to nie tylko słowa - to konkretne działania.
                </p>
                <ul className="space-y-4">
                  <li className="flex items-start gap-4">
                    <Leaf className="w-6 h-6 text-av-gold flex-shrink-0" />
                    <span>30% materiałów pochodzi z recyklingu</span>
                  </li>
                  <li className="flex items-start gap-4">
                    <Target className="w-6 h-6 text-av-gold flex-shrink-0" />
                    <span>Cel: 100% materiałów ekologicznych do 2030</span>
                  </li>
                  <li className="flex items-start gap-4">
                    <Award className="w-6 h-6 text-av-gold flex-shrink-0" />
                    <span>Certyfikat B Corp w trakcie uzyskiwania</span>
                  </li>
                </ul>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-av-black/30 p-8 rounded-2xl"
              >
                <h3 className="font-display text-2xl mb-6">Nasze cele na 2030</h3>
                <div className="space-y-6">
                  <div>
                    <div className="flex justify-between mb-2">
                      <span>Materiały z recyklingu</span>
                      <span className="text-av-gold">100%</span>
                    </div>
                    <div className="h-2 bg-av-black rounded-full overflow-hidden">
                      <div className="h-full bg-av-gold w-[30%]" />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <span>Neutralność węglowa</span>
                      <span className="text-av-gold">100%</span>
                    </div>
                    <div className="h-2 bg-av-black rounded-full overflow-hidden">
                      <div className="h-full bg-av-gold w-[45%]" />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <span>Opakowania bez plastiku</span>
                      <span className="text-av-gold">100%</span>
                    </div>
                    <div className="h-2 bg-av-black rounded-full overflow-hidden">
                      <div className="h-full bg-av-gold w-[70%]" />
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
                DOŁĄCZ DO NAS
              </h2>
              <p className="text-muted-foreground text-lg max-w-xl mx-auto mb-8">
                Rozpocznij swoją przygodę z ActiveVibe. Znajdź buty idealne dla Twojego stylu życia.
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

export default About;
