import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const FAQ = () => {
  const faqCategories = [
    {
      name: "Zamówienia",
      questions: [
        {
          q: "Jak złożyć zamówienie?",
          a: "Aby złożyć zamówienie, wybierz produkt, dodaj go do koszyka, a następnie przejdź do realizacji zamówienia. Wypełnij dane dostawy i płatności. Po zatwierdzeniu otrzymasz potwierdzenie na e-mail.",
        },
        {
          q: "Jak sprawdzić status zamówienia?",
          a: "Status zamówienia możesz sprawdzić logując się do swojego konta w zakładce 'Moje zamówienia' lub klikając link śledzenia w e-mailu z potwierdzeniem wysyłki.",
        },
        {
          q: "Czy mogę zmienić lub anulować zamówienie?",
          a: "Zmiana lub anulowanie zamówienia jest możliwe do momentu wysyłki. Skontaktuj się z nami jak najszybciej przez formularz kontaktowy lub telefonicznie.",
        },
        {
          q: "Jakie metody płatności akceptujecie?",
          a: "Akceptujemy płatności kartą (Visa, Mastercard), BLIK, przelewy bankowe, PayPal oraz płatność przy odbiorze (za dodatkową opłatą 10 zł).",
        },
      ],
    },
    {
      name: "Dostawa",
      questions: [
        {
          q: "Ile kosztuje dostawa?",
          a: "Dostawa kurierem kosztuje 15,99 zł. Przy zamówieniach powyżej 300 zł dostawa jest bezpłatna. Dostawa do paczkomatu InPost kosztuje 12,99 zł.",
        },
        {
          q: "Jaki jest czas dostawy?",
          a: "Standardowy czas dostawy to 2-4 dni robocze. Zamówienia złożone przed 14:00 są wysyłane tego samego dnia. Dostawa ekspresowa (24h) dostępna za dodatkową opłatą.",
        },
        {
          q: "Czy wysyłacie za granicę?",
          a: "Tak, realizujemy wysyłki do krajów UE. Czas dostawy to 5-10 dni roboczych. Koszt wysyłki zależy od kraju docelowego.",
        },
      ],
    },
    {
      name: "Zwroty i reklamacje",
      questions: [
        {
          q: "Jak dokonać zwrotu?",
          a: "Masz 30 dni na zwrot towaru bez podawania przyczyny. Wypełnij formularz zwrotu w zakładce 'Zwroty', zapakuj produkt i nadaj przesyłkę. Zwrot środków nastąpi w ciągu 14 dni od otrzymania przesyłki.",
        },
        {
          q: "Czy zwrot jest darmowy?",
          a: "Tak, pierwszy zwrot w danym zamówieniu jest bezpłatny. Przy kolejnych zwrotach z tego samego zamówienia pobieramy opłatę 15,99 zł.",
        },
        {
          q: "Jak zgłosić reklamację?",
          a: "Reklamację możesz zgłosić przez formularz kontaktowy lub wysyłając e-mail na reklamacje@activevibe.pl. Dołącz zdjęcia produktu i opis problemu. Rozpatrujemy reklamacje w ciągu 14 dni.",
        },
        {
          q: "Jaka jest gwarancja na produkty?",
          a: "Wszystkie produkty ActiveVibe objęte są 2-letnią gwarancją producenta na wady materiałowe i wykonawcze. Gwarancja nie obejmuje naturalnego zużycia.",
        },
      ],
    },
    {
      name: "Rozmiary",
      questions: [
        {
          q: "Jak dobrać odpowiedni rozmiar?",
          a: "Skorzystaj z naszej tabeli rozmiarów dostępnej na stronie każdego produktu. Zmierz długość stopy wieczorem (stopy są wtedy największe) i porównaj z tabelą. W razie wątpliwości zalecamy większy rozmiar.",
        },
        {
          q: "Czy rozmiary są standardowe?",
          a: "Nasze rozmiary odpowiadają standardowym rozmiarom europejskim. Niektóre modele (np. do biegania) mogą wymagać pół rozmiaru większego dla komfortu.",
        },
        {
          q: "Co zrobić, jeśli buty nie pasują?",
          a: "Możesz je bezpłatnie zwrócić lub wymienić na inny rozmiar w ciągu 30 dni. Wymiana jest darmowa i priorytetowo realizowana.",
        },
      ],
    },
    {
      name: "Konto i prywatność",
      questions: [
        {
          q: "Jak założyć konto?",
          a: "Kliknij 'Zaloguj się' w prawym górnym rogu i wybierz 'Załóż konto'. Możesz także utworzyć konto podczas składania pierwszego zamówienia.",
        },
        {
          q: "Jak zmienić hasło?",
          a: "Zaloguj się na swoje konto, przejdź do 'Ustawienia konta' i wybierz 'Zmień hasło'. Możesz też użyć opcji 'Zapomniałem hasła' na stronie logowania.",
        },
        {
          q: "Jak usunąć konto?",
          a: "Aby usunąć konto, skontaktuj się z naszym działem obsługi klienta. Pamiętaj, że usunięcie konta jest nieodwracalne.",
        },
        {
          q: "Jak chronione są moje dane?",
          a: "Stosujemy najwyższe standardy bezpieczeństwa (SSL, szyfrowanie danych). Twoje dane są przechowywane zgodnie z RODO i nigdy nie są udostępniane osobom trzecim bez Twojej zgody.",
        },
      ],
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
              <span className="text-av-gold font-medium tracking-wider text-sm">POMOC</span>
              <h1 className="font-display text-6xl md:text-7xl text-foreground mt-4 mb-6">
                CZĘSTO ZADAWANE<br />PYTANIA
              </h1>
              <p className="text-muted-foreground text-xl">
                Znajdź odpowiedzi na najczęściej zadawane pytania.
              </p>
            </motion.div>
          </div>
        </section>

        {/* FAQ Content */}
        <section className="section-padding bg-background">
          <div className="container-wide max-w-4xl">
            <div className="space-y-12">
              {faqCategories.map((category, catIndex) => (
                <motion.div
                  key={category.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: catIndex * 0.1 }}
                >
                  <h2 className="font-display text-2xl text-foreground mb-6">{category.name}</h2>
                  <Accordion type="single" collapsible className="space-y-4">
                    {category.questions.map((item, index) => (
                      <AccordionItem
                        key={index}
                        value={`${category.name}-${index}`}
                        className="bg-card rounded-xl border-none shadow-av-card"
                      >
                        <AccordionTrigger className="px-6 py-4 hover:no-underline">
                          <span className="text-left font-medium">{item.q}</span>
                        </AccordionTrigger>
                        <AccordionContent className="px-6 pb-4 text-muted-foreground">
                          {item.a}
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section className="section-padding bg-av-brown text-av-cream">
          <div className="container-wide text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="font-display text-4xl mb-4">NIE ZNALAZŁEŚ ODPOWIEDZI?</h2>
              <p className="text-av-beige/80 mb-8">
                Skontaktuj się z naszym zespołem obsługi klienta. Chętnie pomożemy!
              </p>
              <a
                href="/kontakt"
                className="inline-block px-8 py-4 bg-av-gold text-av-black rounded-lg font-display 
                         tracking-wider hover:bg-av-gold-muted transition-colors"
              >
                SKONTAKTUJ SIĘ
              </a>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default FAQ;
