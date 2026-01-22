import { useState, useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Filter, Grid3X3, LayoutList, SlidersHorizontal, ChevronDown, X } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ProductCard from "@/components/ui/ProductCard";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { products, categories } from "@/data/products";

const Products = () => {
  const { category } = useParams();
  const [priceRange, setPriceRange] = useState([0, 1500]);
  const [selectedSubcategories, setSelectedSubcategories] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState("popular");
  const [gridView, setGridView] = useState<"grid" | "list">("grid");

  const currentCategory = categories.find((c) => c.slug === category);

  const filteredProducts = useMemo(() => {
    let filtered = [...products];

    // Filter by category
    if (category) {
      if (category === "wyprzedaz") {
        filtered = filtered.filter((p) => p.originalPrice);
      } else if (category === "nowa-kolekcja") {
        filtered = filtered.filter((p) => p.isNew || p.category === "seasonal");
      } else {
        filtered = filtered.filter((p) => p.category === currentCategory?.id);
      }
    }

    // Filter by subcategory
    if (selectedSubcategories.length > 0) {
      filtered = filtered.filter((p) => selectedSubcategories.includes(p.subcategory));
    }

    // Filter by price
    filtered = filtered.filter((p) => p.price >= priceRange[0] && p.price <= priceRange[1]);

    // Sort
    switch (sortBy) {
      case "price-asc":
        filtered.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        filtered.sort((a, b) => b.price - a.price);
        break;
      case "newest":
        filtered.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
        break;
      case "rating":
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      default:
        filtered.sort((a, b) => b.reviews - a.reviews);
    }

    return filtered;
  }, [category, currentCategory, selectedSubcategories, priceRange, sortBy]);

  const toggleSubcategory = (subcategorySlug: string) => {
    setSelectedSubcategories((prev) =>
      prev.includes(subcategorySlug)
        ? prev.filter((s) => s !== subcategorySlug)
        : [...prev, subcategorySlug]
    );
  };

  const FilterSidebar = () => (
    <div className="space-y-8">
      {/* Categories */}
      <div>
        <h3 className="font-display text-lg mb-4">KATEGORIE</h3>
        <ul className="space-y-2">
          {categories.map((cat) => (
            <li key={cat.id}>
              <Link
                to={`/produkty/${cat.slug}`}
                className={`block py-2 px-3 rounded-lg transition-colors ${
                  category === cat.slug
                    ? "bg-av-brown text-av-cream"
                    : "hover:bg-muted"
                }`}
              >
                {cat.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* Subcategories */}
      {currentCategory && (
        <div>
          <h3 className="font-display text-lg mb-4">PODKATEGORIE</h3>
          <div className="space-y-3">
            {currentCategory.subcategories.map((sub) => (
              <label key={sub.id} className="flex items-center gap-3 cursor-pointer">
                <Checkbox
                  checked={selectedSubcategories.includes(sub.slug)}
                  onCheckedChange={() => toggleSubcategory(sub.slug)}
                />
                <span className="text-sm">{sub.name}</span>
              </label>
            ))}
          </div>
        </div>
      )}

      {/* Price Range */}
      <div>
        <h3 className="font-display text-lg mb-4">CENA</h3>
        <Slider
          value={priceRange}
          onValueChange={setPriceRange}
          min={0}
          max={1500}
          step={50}
          className="mb-4"
        />
        <div className="flex justify-between text-sm text-muted-foreground">
          <span>{priceRange[0]} zł</span>
          <span>{priceRange[1]} zł</span>
        </div>
      </div>

      {/* Clear Filters */}
      {(selectedSubcategories.length > 0 || priceRange[0] > 0 || priceRange[1] < 1500) && (
        <Button
          variant="outline"
          className="w-full"
          onClick={() => {
            setSelectedSubcategories([]);
            setPriceRange([0, 1500]);
          }}
        >
          <X className="w-4 h-4 mr-2" />
          Wyczyść filtry
        </Button>
      )}
    </div>
  );

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-20">
        {/* Header */}
        <section className="bg-av-beige-light py-12 md:py-20">
          <div className="container-wide">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              {/* Breadcrumb */}
              <nav className="text-sm text-muted-foreground mb-4">
                <Link to="/" className="hover:text-av-brown">Strona główna</Link>
                <span className="mx-2">/</span>
                <Link to="/produkty" className="hover:text-av-brown">Produkty</Link>
                {currentCategory && (
                  <>
                    <span className="mx-2">/</span>
                    <span className="text-foreground">{currentCategory.name}</span>
                  </>
                )}
              </nav>

              <h1 className="font-display text-5xl md:text-6xl text-foreground">
                {currentCategory?.name || "WSZYSTKIE PRODUKTY"}
              </h1>
              {currentCategory && (
                <p className="text-muted-foreground mt-4 max-w-xl">
                  {currentCategory.description}
                </p>
              )}
            </motion.div>
          </div>
        </section>

        {/* Products Section */}
        <section className="section-padding">
          <div className="container-wide">
            <div className="flex flex-col lg:flex-row gap-8">
              {/* Sidebar - Desktop */}
              <aside className="hidden lg:block w-64 flex-shrink-0">
                <FilterSidebar />
              </aside>

              {/* Products */}
              <div className="flex-1">
                {/* Toolbar */}
                <div className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-6 border-b border-border">
                  <p className="text-muted-foreground">
                    Znaleziono <span className="font-bold text-foreground">{filteredProducts.length}</span> produktów
                  </p>

                  <div className="flex items-center gap-4">
                    {/* Mobile Filter */}
                    <Sheet>
                      <SheetTrigger asChild>
                        <Button variant="outline" className="lg:hidden">
                          <SlidersHorizontal className="w-4 h-4 mr-2" />
                          Filtry
                        </Button>
                      </SheetTrigger>
                      <SheetContent side="left">
                        <SheetHeader>
                          <SheetTitle>Filtry</SheetTitle>
                        </SheetHeader>
                        <div className="mt-6">
                          <FilterSidebar />
                        </div>
                      </SheetContent>
                    </Sheet>

                    {/* Sort */}
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-muted-foreground hidden sm:inline">Sortuj:</span>
                      <select
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value)}
                        className="bg-background border border-input rounded-md px-3 py-2 text-sm"
                      >
                        <option value="popular">Najpopularniejsze</option>
                        <option value="newest">Najnowsze</option>
                        <option value="price-asc">Cena: rosnąco</option>
                        <option value="price-desc">Cena: malejąco</option>
                        <option value="rating">Najlepiej oceniane</option>
                      </select>
                    </div>

                    {/* View Toggle */}
                    <div className="hidden sm:flex border border-input rounded-md overflow-hidden">
                      <button
                        onClick={() => setGridView("grid")}
                        className={`p-2 ${gridView === "grid" ? "bg-av-brown text-av-cream" : "hover:bg-muted"}`}
                      >
                        <Grid3X3 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => setGridView("list")}
                        className={`p-2 ${gridView === "list" ? "bg-av-brown text-av-cream" : "hover:bg-muted"}`}
                      >
                        <LayoutList className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Products Grid */}
                {filteredProducts.length > 0 ? (
                  <div className={`grid gap-6 ${
                    gridView === "grid" 
                      ? "grid-cols-1 sm:grid-cols-2 xl:grid-cols-3" 
                      : "grid-cols-1"
                  }`}>
                    {filteredProducts.map((product, index) => (
                      <ProductCard key={product.id} product={product} index={index} />
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-16">
                    <p className="text-muted-foreground text-lg">
                      Brak produktów spełniających wybrane kryteria.
                    </p>
                    <Button
                      variant="outline"
                      className="mt-4"
                      onClick={() => {
                        setSelectedSubcategories([]);
                        setPriceRange([0, 1500]);
                      }}
                    >
                      Wyczyść filtry
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Products;
