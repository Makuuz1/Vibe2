import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock, Send } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Wiadomość została wysłana! Odpowiemy w ciągu 24 godzin.");
    setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
  };

  const contactInfo = [
    {
      icon: Phone,
      title: "Telefon",
      content: "+48 800 123 456",
      subtitle: "Pon-Pt: 8:00 - 20:00",
    },
    {
      icon: Mail,
      title: "E-mail",
      content: "kontakt@activevibe.pl",
      subtitle: "Odpowiadamy w ciągu 24h",
    },
    {
      icon: MapPin,
      title: "Adres",
      content: "ul. Sportowa 42",
      subtitle: "00-001 Warszawa",
    },
    {
      icon: Clock,
      title: "Godziny otwarcia",
      content: "Pon-Pt: 8:00 - 20:00",
      subtitle: "Sob: 10:00 - 16:00",
    },
  ];

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-20">
        {/* Hero */}
        <section className="bg-av-beige-light py-16 md:py-24">
          <div className="container-wide">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center max-w-3xl mx-auto"
            >
              <span className="text-av-gold font-medium tracking-wider text-sm">KONTAKT</span>
              <h1 className="font-display text-6xl md:text-7xl text-foreground mt-4 mb-6">
                SKONTAKTUJ SIĘ<br />Z NAMI
              </h1>
              <p className="text-muted-foreground text-xl">
                Masz pytania? Chętnie pomożemy! Skontaktuj się z nami w dowolny sposób.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Contact Info */}
        <section className="py-16 bg-background">
          <div className="container-wide">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {contactInfo.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-card p-6 rounded-xl shadow-av-card text-center"
                >
                  <div className="w-12 h-12 rounded-full bg-av-brown flex items-center justify-center mx-auto mb-4">
                    <item.icon className="w-5 h-5 text-av-cream" />
                  </div>
                  <h3 className="font-display text-lg text-foreground mb-2">{item.title}</h3>
                  <p className="font-medium text-foreground">{item.content}</p>
                  <p className="text-sm text-muted-foreground">{item.subtitle}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Form */}
        <section className="section-padding bg-av-beige-light">
          <div className="container-wide">
            <div className="grid lg:grid-cols-2 gap-16">
              {/* Form */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="font-display text-4xl text-foreground mb-8">NAPISZ DO NAS</h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium mb-2">Imię i nazwisko *</label>
                      <Input
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required
                        className="bg-background"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">E-mail *</label>
                      <Input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        required
                        className="bg-background"
                      />
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium mb-2">Telefon</label>
                      <Input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="bg-background"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Temat *</label>
                      <select
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        required
                        className="w-full px-4 py-2 rounded-md border border-input bg-background"
                      >
                        <option value="">Wybierz temat</option>
                        <option value="zamowienie">Pytanie o zamówienie</option>
                        <option value="produkt">Pytanie o produkt</option>
                        <option value="zwrot">Zwrot lub reklamacja</option>
                        <option value="wspolpraca">Współpraca</option>
                        <option value="inne">Inne</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Wiadomość *</label>
                    <Textarea
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      required
                      rows={6}
                      className="bg-background resize-none"
                    />
                  </div>
                  <Button type="submit" className="btn-hero group">
                    <Send className="w-4 h-4 mr-2" />
                    WYŚLIJ WIADOMOŚĆ
                  </Button>
                </form>
              </motion.div>

              {/* Map placeholder */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-av-brown rounded-2xl p-8 flex flex-col justify-center"
              >
                <div className="text-av-cream mb-8">
                  <h3 className="font-display text-3xl mb-4">ODWIEDŹ NAS</h3>
                  <p className="text-av-beige/80 mb-6">
                    Zapraszamy do naszego flagowego sklepu w Warszawie. Nasi eksperci pomogą 
                    Ci dobrać idealne buty.
                  </p>
                  <div className="space-y-4">
                    <div className="flex items-start gap-4">
                      <MapPin className="w-5 h-5 text-av-gold flex-shrink-0 mt-1" />
                      <div>
                        <p className="font-medium">ActiveVibe Flagship Store</p>
                        <p className="text-av-beige/70">ul. Sportowa 42, 00-001 Warszawa</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <Clock className="w-5 h-5 text-av-gold flex-shrink-0 mt-1" />
                      <div>
                        <p className="font-medium">Godziny otwarcia</p>
                        <p className="text-av-beige/70">Pon-Pt: 10:00-21:00</p>
                        <p className="text-av-beige/70">Sob-Nd: 10:00-20:00</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="aspect-video bg-av-black/30 rounded-xl flex items-center justify-center">
                  <span className="text-av-beige/50 font-display text-xl">MAPA</span>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Contact;
