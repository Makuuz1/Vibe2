import { Link } from "react-router-dom";
import { Facebook, Instagram, Twitter, Youtube, Mail, Phone, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const Footer = () => {
  const footerLinks = {
    produkty: [
      { name: "Buty do Biegania", href: "/produkty/bieganie" },
      { name: "Buty Treningowe", href: "/produkty/trening" },
      { name: "Buty Lifestyle", href: "/produkty/lifestyle" },
      { name: "Buty Outdoor", href: "/produkty/outdoor" },
      { name: "Nowa Kolekcja", href: "/produkty/nowa-kolekcja" },
      { name: "Wyprzedaż", href: "/produkty/wyprzedaz" },
    ],
    marka: [
      { name: "O ActiveVibe", href: "/o-nas" },
      { name: "Technologie", href: "/technologie" },
      { name: "Zrównoważony Rozwój", href: "/o-nas#zrownowazony-rozwoj" },
      { name: "Kariera", href: "/kariera" },
      { name: "Blog", href: "/blog" },
    ],
    pomoc: [
      { name: "FAQ", href: "/faq" },
      { name: "Kontakt", href: "/kontakt" },
      { name: "Dostawa i Zwroty", href: "/dostawa" },
      { name: "Tabela Rozmiarów", href: "/rozmiary" },
      { name: "Śledzenie Zamówienia", href: "/sledzenie" },
    ],
    legal: [
      { name: "Polityka Prywatności", href: "/prywatnosc" },
      { name: "Regulamin", href: "/regulamin" },
      { name: "Cookies", href: "/cookies" },
    ],
  };

  const socialLinks = [
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Youtube, href: "#", label: "YouTube" },
  ];

  return (
    <footer className="bg-av-black text-av-cream">
      {/* Newsletter Section */}
      <div className="border-b border-av-brown/20">
        <div className="container-wide py-12">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <div>
              <h3 className="font-display text-3xl mb-2">DOŁĄCZ DO ACTIVEVIBE</h3>
              <p className="text-av-beige/80">
                Zapisz się do newslettera i otrzymaj 10% rabatu na pierwsze zamówienie.
              </p>
            </div>
            <div className="flex gap-2 w-full lg:w-auto">
              <Input
                type="email"
                placeholder="Twój adres e-mail"
                className="bg-av-brown/20 border-av-brown/30 text-av-cream placeholder:text-av-beige/50 w-full lg:w-80"
              />
              <Button className="bg-av-gold text-av-black hover:bg-av-gold-muted font-display tracking-wider">
                ZAPISZ SIĘ
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container-wide py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-4 lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-av-beige rounded-full flex items-center justify-center">
                <span className="text-av-black font-display text-xl">AV</span>
              </div>
              <span className="font-display text-2xl tracking-wider">ACTIVEVIBE</span>
            </Link>
            <p className="text-av-beige/70 mb-6 text-sm leading-relaxed">
              Każda aktywność to krok ku lepszej wersji siebie. Tworzymy obuwie, które 
              łączy niezawodność, komfort i nowoczesny design.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 rounded-full bg-av-brown/20 flex items-center justify-center
                           hover:bg-av-gold hover:text-av-black transition-colors"
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-display text-lg tracking-wider mb-4">PRODUKTY</h4>
            <ul className="space-y-2">
              {footerLinks.produkty.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-av-beige/70 hover:text-av-gold transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Brand */}
          <div>
            <h4 className="font-display text-lg tracking-wider mb-4">MARKA</h4>
            <ul className="space-y-2">
              {footerLinks.marka.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-av-beige/70 hover:text-av-gold transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Help */}
          <div>
            <h4 className="font-display text-lg tracking-wider mb-4">POMOC</h4>
            <ul className="space-y-2">
              {footerLinks.pomoc.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-av-beige/70 hover:text-av-gold transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-lg tracking-wider mb-4">KONTAKT</h4>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-av-beige/70 text-sm">
                <Phone className="w-4 h-4 text-av-gold" />
                +48 800 123 456
              </li>
              <li className="flex items-center gap-3 text-av-beige/70 text-sm">
                <Mail className="w-4 h-4 text-av-gold" />
                kontakt@activevibe.pl
              </li>
              <li className="flex items-start gap-3 text-av-beige/70 text-sm">
                <MapPin className="w-4 h-4 text-av-gold mt-0.5" />
                <span>
                  ul. Sportowa 42<br />
                  00-001 Warszawa
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-av-brown/20">
        <div className="container-wide py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-av-beige/50 text-sm">
              © 2025 ActiveVibe. Wszystkie prawa zastrzeżone.
            </p>
            <div className="flex gap-6">
              {footerLinks.legal.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  className="text-av-beige/50 hover:text-av-gold transition-colors text-sm"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
