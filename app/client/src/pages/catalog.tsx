import { useState, useMemo } from "react";
import { useInView } from "react-intersection-observer";
import { Link } from "wouter";
import { Filter, Download, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { useFurnitureItems } from "@/hooks/use-furniture-items";

export default function Catalog() {
  const { ref: catalogRef, inView: catalogInView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [sortBy, setSortBy] = useState<string>("name");

  const { data: furnitureItems, isLoading, isError } = useFurnitureItems();

  const categories = useMemo(() => {
    if (!furnitureItems) return ["all"];
    return ["all", ...Array.from(new Set(furnitureItems.map(item => item.category)))];
  }, [furnitureItems]);

  const filteredItems = useMemo(() => {
    if (!furnitureItems) return [];
    return furnitureItems
      .filter(item => selectedCategory === "all" || item.category === selectedCategory)
      .sort((a, b) => {
        if (sortBy === "name") return a.name.localeCompare(b.name);
        if (sortBy === "price-low") return parseFloat(a.pricePerSqft) - parseFloat(b.pricePerSqft);
        if (sortBy === "price-high") return parseFloat(b.pricePerSqft) - parseFloat(a.pricePerSqft);
        return 0;
      });
  }, [furnitureItems, selectedCategory, sortBy]);

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative py-24 bg-gradient-to-br from-primary/5 via-background to-background">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="inline-block px-4 py-1 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <span className="text-sm font-accent font-medium text-primary uppercase tracking-wider">Product Catalog</span>
          </div>
          <h1 className="font-serif text-5xl md:text-6xl font-bold mb-6">
            Explore Our
            <br />
            <span className="text-primary">Furniture Collection</span>
          </h1>
          <p className="text-muted-foreground text-lg max-w-3xl mx-auto leading-relaxed">
            Browse through our extensive range of premium PVC and UPVC furniture designed to elevate your living spaces.
          </p>
        </div>
      </section>

      {/* Filters Section */}
      <section className="py-8 bg-card border-y border-border sticky top-20 z-40 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="flex items-center gap-3 w-full md:w-auto">
              <Filter className="h-5 w-5 text-muted-foreground" />
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-full md:w-[200px]" data-testid="select-category">
                  <SelectValue placeholder="All Categories" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map(category => (
                    <SelectItem key={category} value={category}>
                      {category === "all" ? "All Categories" : category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-full md:w-[200px]" data-testid="select-sort">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="name">Name</SelectItem>
                  <SelectItem value="price-low">Price: Low to High</SelectItem>
                  <SelectItem value="price-high">Price: High to Low</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Button variant="outline" className="w-full md:w-auto font-accent" data-testid="button-download-catalog">
              <Download className="mr-2 h-4 w-4" />
              Download Catalog PDF
            </Button>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section ref={catalogRef} className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          {isLoading ? (
            <div className="flex justify-center items-center py-16">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          ) : isError ? (
            <div className="text-center py-16">
              <p className="text-muted-foreground text-lg">Unable to load products. Please try again later.</p>
            </div>
          ) : (
            <div className={`grid md:grid-cols-2 lg:grid-cols-3 gap-8 transition-all duration-1000 ${catalogInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              {filteredItems.map((item, index) => (
              <Card key={item.id} className="hover-elevate transition-all duration-300 group overflow-hidden" style={{ transitionDelay: `${index * 50}ms` }} data-testid={`card-product-${item.id}`}>
                <div className="aspect-[4/3] bg-muted relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  {item.featured === 1 && (
                    <Badge className="absolute top-4 right-4 bg-primary text-primary-foreground">
                      Featured
                    </Badge>
                  )}
                  <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Link href="/get-estimate">
                      <Button className="w-full bg-primary/90 backdrop-blur-sm" data-testid={`button-estimate-${item.id}`}>
                        Get Estimate
                      </Button>
                    </Link>
                  </div>
                </div>
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-serif text-xl font-bold mb-1">{item.name}</h3>
                      <Badge variant="outline" className="text-xs">{item.category}</Badge>
                    </div>
                    <div className="text-right">
                      <div className="font-accent font-bold text-primary text-lg">₹{item.pricePerSqft}</div>
                      <div className="text-xs text-muted-foreground">per sqft</div>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground mt-3 line-clamp-2">{item.description}</p>
                </CardContent>
              </Card>
              ))}
            </div>
          )}

          {!isLoading && filteredItems.length === 0 && (
            <div className="text-center py-16">
              <p className="text-muted-foreground text-lg">No products found in this category.</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-card">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6">
            Need Custom Furniture?
          </h2>
          <p className="text-muted-foreground text-lg mb-8">
            Can't find what you're looking for? We specialize in custom furniture solutions tailored to your exact needs.
          </p>
          <Link href="/contact">
            <Button size="lg" className="bg-primary text-primary-foreground font-accent font-semibold" data-testid="button-catalog-cta-contact">
              Contact Us for Custom Design
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
