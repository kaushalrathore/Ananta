import { useState } from "react";
import { useInView } from "react-intersection-observer";
import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { galleryData } from "@/data/furniture-items";

export default function Gallery() {
  const { ref: galleryRef, inView: galleryInView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const slides = galleryData.map(item => ({
    src: item.imageUrl,
    title: item.title,
  }));

  const openLightbox = (index: number) => {
    setCurrentIndex(index);
    setLightboxOpen(true);
  };

  const categories = Array.from(new Set(galleryData.map(item => item.category).filter(Boolean)));

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative py-24 bg-gradient-to-br from-primary/5 via-background to-background">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="inline-block px-4 py-1 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <span className="text-sm font-accent font-medium text-primary uppercase tracking-wider">Project Gallery</span>
          </div>
          <h1 className="font-serif text-5xl md:text-6xl font-bold mb-6">
            Our Completed
            <br />
            <span className="text-primary">Projects</span>
          </h1>
          <p className="text-muted-foreground text-lg max-w-3xl mx-auto leading-relaxed">
            Explore our portfolio of stunning furniture installations. Each project showcases our commitment to quality and design excellence.
          </p>
        </div>
      </section>

      {/* Category Filters */}
      <section className="py-8 bg-card border-y border-border">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-wrap gap-3 justify-center">
            <Badge variant="outline" className="hover-elevate cursor-pointer px-4 py-2 text-sm" data-testid="badge-all">
              All Projects
            </Badge>
            {categories.map(category => (
              <Badge key={category} variant="outline" className="hover-elevate cursor-pointer px-4 py-2 text-sm" data-testid={`badge-${category?.toLowerCase()}`}>
                {category}
              </Badge>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section ref={galleryRef} className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 transition-all duration-1000 ${galleryInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            {galleryData.map((item, index) => (
              <Card
                key={item.id}
                className="group overflow-hidden cursor-pointer hover-elevate transition-all duration-300"
                onClick={() => openLightbox(index)}
                style={{ transitionDelay: `${index * 50}ms` }}
                data-testid={`card-gallery-${item.id}`}
              >
                <div className="aspect-[4/3] bg-muted relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                    <h3 className="font-serif text-xl font-bold text-white mb-2">{item.title}</h3>
                    {item.category && (
                      <Badge variant="outline" className="border-white/30 text-white">
                        {item.category}
                      </Badge>
                    )}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      <Lightbox
        open={lightboxOpen}
        close={() => setLightboxOpen(false)}
        index={currentIndex}
        slides={slides}
      />

      {/* Stats Section */}
      <section className="py-24 bg-card">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="font-serif text-5xl font-bold text-primary mb-2">1000+</div>
              <p className="text-muted-foreground">Projects Completed</p>
            </div>
            <div>
              <div className="font-serif text-5xl font-bold text-primary mb-2">500+</div>
              <p className="text-muted-foreground">Happy Clients</p>
            </div>
            <div>
              <div className="font-serif text-5xl font-bold text-primary mb-2">100%</div>
              <p className="text-muted-foreground">Satisfaction Rate</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
