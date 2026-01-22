import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Clock, Calendar } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { blogPosts } from "@/data/products";

const Blog = () => {
  const categories = ["Wszystkie", "Poradnik", "Trening", "Lifestyle", "Motywacja"];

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
              <span className="text-av-gold font-medium tracking-wider text-sm">BLOG</span>
              <h1 className="font-display text-6xl md:text-7xl text-foreground mt-4 mb-6">
                STREFA INSPIRACJI
              </h1>
              <p className="text-muted-foreground text-xl">
                Porady treningowe, trendy w modzie sportowej i motywacja do działania.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Categories */}
        <section className="border-b border-border sticky top-20 bg-background z-30">
          <div className="container-wide">
            <div className="flex gap-2 py-4 overflow-x-auto">
              {categories.map((cat) => (
                <button
                  key={cat}
                  className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors
                    ${cat === "Wszystkie" 
                      ? "bg-av-brown text-av-cream" 
                      : "bg-muted hover:bg-av-beige text-foreground"
                    }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Post */}
        <section className="section-padding bg-background">
          <div className="container-wide">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <Link to={`/blog/1`} className="group block">
                <div className="grid lg:grid-cols-2 gap-8 bg-card rounded-2xl overflow-hidden shadow-av-card
                              hover:shadow-av-elevated transition-all">
                  <div className="aspect-video lg:aspect-auto bg-av-beige relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-hero opacity-50" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="font-display text-6xl text-av-brown/30">ACTIVEVIBE</span>
                    </div>
                  </div>
                  <div className="p-8 lg:p-12 flex flex-col justify-center">
                    <span className="inline-block px-3 py-1 bg-av-gold/20 text-av-brown rounded-full 
                                   text-sm font-medium w-fit mb-4">
                      {blogPosts[0].category}
                    </span>
                    <h2 className="font-display text-3xl md:text-4xl text-foreground mb-4 
                                 group-hover:text-av-brown transition-colors">
                      {blogPosts[0].title}
                    </h2>
                    <p className="text-muted-foreground mb-6">{blogPosts[0].excerpt}</p>
                    <div className="flex items-center gap-6 text-sm text-muted-foreground">
                      <span className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        {new Date(blogPosts[0].date).toLocaleDateString('pl-PL')}
                      </span>
                      <span className="flex items-center gap-2">
                        <Clock className="w-4 h-4" />
                        {blogPosts[0].readTime}
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          </div>
        </section>

        {/* Posts Grid */}
        <section className="pb-24 bg-background">
          <div className="container-wide">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {blogPosts.slice(1).map((post, index) => (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Link to={`/blog/${post.id}`} className="group block">
                    <div className="bg-card rounded-xl overflow-hidden shadow-av-card hover:shadow-av-elevated 
                                  transition-all hover:-translate-y-1">
                      <div className="aspect-video bg-av-beige relative overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-card opacity-50" />
                        <div className="absolute inset-0 flex items-center justify-center">
                          <span className="font-display text-4xl text-av-brown/20">AV</span>
                        </div>
                      </div>
                      <div className="p-6">
                        <span className="inline-block px-2 py-1 bg-muted text-muted-foreground rounded 
                                       text-xs font-medium mb-3">
                          {post.category}
                        </span>
                        <h3 className="font-display text-xl text-foreground mb-2 
                                     group-hover:text-av-brown transition-colors">
                          {post.title}
                        </h3>
                        <p className="text-muted-foreground text-sm mb-4 line-clamp-2">{post.excerpt}</p>
                        <div className="flex items-center justify-between text-xs text-muted-foreground">
                          <span>{new Date(post.date).toLocaleDateString('pl-PL')}</span>
                          <span>{post.readTime}</span>
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Newsletter */}
        <section className="section-padding bg-av-brown text-av-cream">
          <div className="container-wide text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="max-w-2xl mx-auto"
            >
              <h2 className="font-display text-4xl mb-4">NIE PRZEGAP NOWYCH ARTYKUŁÓW</h2>
              <p className="text-av-beige/80 mb-8">
                Zapisz się do newslettera i otrzymuj najnowsze treści prosto na swoją skrzynkę.
              </p>
              <div className="flex gap-2 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="Twój adres e-mail"
                  className="flex-1 px-4 py-3 rounded-lg bg-av-black/30 border border-av-beige/20 
                           text-av-cream placeholder:text-av-beige/50"
                />
                <button className="px-6 py-3 bg-av-gold text-av-black rounded-lg font-display 
                                 tracking-wider hover:bg-av-gold-muted transition-colors">
                  ZAPISZ SIĘ
                </button>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Blog;
