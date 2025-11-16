"use client"
import { useRef } from "react";


import { Link } from "wouter";
import { useInView } from "react-intersection-observer";
import { ArrowRight, Sparkles, Award, Users, TrendingUp, Loader2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import { servicesData } from "@/data/furniture-items";
import { useFurnitureItems } from "@/hooks/use-furniture-items";
import { Button } from "@/components/ui/button";

export default function Home() {
  const { ref: aboutRef, inView: aboutInView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const { ref: servicesRef, inView: servicesInView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const { ref: featuresRef, inView: featuresInView } = useInView({ triggerOnce: true, threshold: 0.1 });

  const plugin = useRef(
    Autoplay({ delay: 4000, stopOnInteraction: true })
  );

  const { data: furnitureItems, isLoading: isLoadingItems, isError } = useFurnitureItems();
  const featuredItems = furnitureItems?.filter(item => item.featured === 1) || [];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background with dark overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-background via-background/95 to-background z-0">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1920')] bg-cover bg-center opacity-20"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent"></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <Sparkles className="h-4 w-4 text-primary" />
            <span className="text-sm font-accent font-medium text-primary">Premium Furniture Solutions</span>
          </div>
          
          <h1 className="font-serif text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Your Space,
            <br />
            <span className="text-primary">Our Signature</span>
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 leading-relaxed">
            Crafting premium PVC & UPVC furniture that transforms houses into dream homes. Experience elegance, durability, and unmatched craftsmanship.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/get-estimate">
              <Button size="lg" className="bg-primary text-primary-foreground font-accent font-semibold text-base px-8" data-testid="button-hero-get-estimate">
                Get Your Estimation
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/catalog">
              <Button size="lg" variant="outline" className="font-accent font-semibold text-base px-8 backdrop-blur-sm" data-testid="button-hero-view-catalog">
                View Catalog
              </Button>
            </Link>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-primary/50 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-primary rounded-full mt-2"></div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section ref={aboutRef} className="py-24 bg-card">
        <div className="max-w-7xl mx-auto px-6">
          <div className={`grid md:grid-cols-2 gap-12 items-center transition-all duration-1000 ${aboutInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div>
              <div className="inline-block px-4 py-1 rounded-full bg-primary/10 border border-primary/20 mb-4">
                <span className="text-sm font-accent font-medium text-primary uppercase tracking-wider">About Ananta</span>
              </div>
              <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6 leading-tight">
                Crafting Dreams Since Years
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                At Ananta, we believe furniture is more than just functionality—it's an expression of your personality and style. Our expert craftsmen combine traditional techniques with modern innovation to create pieces that stand the test of time.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8">
                With a commitment to quality, sustainability, and customer satisfaction, we've become a trusted name in PVC and UPVC furniture manufacturing.
              </p>
              <Link href="/about">
                <Button variant="outline" className="font-accent font-semibold" data-testid="button-learn-more">
                  Learn More About Us
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Card className="hover-elevate transition-all duration-300">
                <CardContent className="p-6 text-center">
                  <Award className="h-12 w-12 text-primary mx-auto mb-4" />
                  <h3 className="font-serif text-3xl font-bold mb-2">500+</h3>
                  <p className="text-sm text-muted-foreground">Happy Customers</p>
                </CardContent>
              </Card>
              <Card className="hover-elevate transition-all duration-300">
                <CardContent className="p-6 text-center">
                  <Users className="h-12 w-12 text-primary mx-auto mb-4" />
                  <h3 className="font-serif text-3xl font-bold mb-2">50+</h3>
                  <p className="text-sm text-muted-foreground">Expert Craftsmen</p>
                </CardContent>
              </Card>
              <Card className="hover-elevate transition-all duration-300 col-span-2">
                <CardContent className="p-6 text-center">
                  <TrendingUp className="h-12 w-12 text-primary mx-auto mb-4" />
                  <h3 className="font-serif text-3xl font-bold mb-2">1000+</h3>
                  <p className="text-sm text-muted-foreground">Projects Completed</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section ref={servicesRef} className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className={`text-center mb-16 transition-all duration-1000 ${servicesInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="inline-block px-4 py-1 rounded-full bg-primary/10 border border-primary/20 mb-4">
              <span className="text-sm font-accent font-medium text-primary uppercase tracking-wider">Our Services</span>
            </div>
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4">
              What We Offer
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Comprehensive furniture solutions tailored to your unique needs and style
            </p>
          </div>

          <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 transition-all duration-1000 delay-200 ${servicesInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            {servicesData.map((service, index) => (
              <Card key={service.id} className="hover-elevate transition-all duration-300 group" style={{ transitionDelay: `${index * 100}ms` }}>
                <CardContent className="p-8">
                  <div className="h-16 w-16 rounded-lg bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                    <div className="h-8 w-8 text-primary">
                      {/* Icon placeholder - you can add dynamic icons here */}
                      <div className="h-full w-full bg-primary/20 rounded"></div>
                    </div>
                  </div>
                  <h3 className="font-serif text-2xl font-bold mb-3">{service.title}</h3>
                  <p className="text-muted-foreground mb-4 leading-relaxed">{service.description}</p>
                  <Link href="/services">
                    <Button variant="ghost" className="p-0 h-auto font-accent hover:text-primary" data-testid={`button-service-${service.id}`}>
                      Learn More
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products Carousel */}
      <section ref={featuresRef} className="py-24 bg-card">
        <div className="max-w-7xl mx-auto px-6">
          <div className={`text-center mb-16 transition-all duration-1000 ${featuresInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="inline-block px-4 py-1 rounded-full bg-primary/10 border border-primary/20 mb-4">
              <span className="text-sm font-accent font-medium text-primary uppercase tracking-wider">Featured Collection</span>
            </div>
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4">
              Our Bestsellers
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Discover our most loved furniture pieces that combine style with functionality
            </p>
          </div>

          <div className={`transition-all duration-1000 delay-200 ${featuresInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            {isLoadingItems ? (
              <div className="flex justify-center items-center py-16">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
              </div>
            ) : isError ? (
              <div className="text-center py-16">
                <p className="text-muted-foreground">Unable to load featured products. Please try again later.</p>
              </div>
            ) : featuredItems.length > 0 ? (
              <Carousel
                plugins={[plugin.current]}
                className="w-full"
                opts={{
                  align: "start",
                  loop: true,
                }}
              >
                <CarouselContent>
                  {featuredItems.map((item) => (
                    <CarouselItem key={item.id} className="md:basis-1/2 lg:basis-1/3">
                      <Card className="hover-elevate transition-all duration-300 group overflow-hidden">
                        <div className="aspect-[4/3] bg-muted relative overflow-hidden">
                          <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                          <div className="absolute top-4 right-4 bg-primary text-primary-foreground px-3 py-1 rounded-full text-xs font-accent font-semibold">
                            Featured
                          </div>
                        </div>
                        <CardContent className="p-6">
                          <div className="flex justify-between items-start mb-2">
                            <h3 className="font-serif text-xl font-bold">{item.name}</h3>
                            <span className="text-primary font-accent font-bold">₹{item.pricePerSqft}/sqft</span>
                          </div>
                          <p className="text-sm text-muted-foreground mb-4">{item.description}</p>
                          <Link href="/get-estimate">
                            <Button variant="outline" className="w-full font-accent" data-testid={`button-product-${item.id}`}>
                              Get Estimate
                            </Button>
                          </Link>
                        </CardContent>
                      </Card>
                    </CarouselItem>
                  ))}
                </CarouselContent>
                <CarouselPrevious className="left-4" />
                <CarouselNext className="right-4" />
              </Carousel>
            ) : (
              <p className="text-center text-muted-foreground">No featured products available.</p>
            )}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-primary/10"></div>
        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6">
            Ready to Transform Your Space?
          </h2>
          <p className="text-muted-foreground text-lg mb-8">
            Get a free estimation for your dream furniture today. Our experts are ready to help you create the perfect space.
          </p>
          <Link href="/get-estimate">
            <Button size="lg" className="bg-primary text-primary-foreground font-accent font-semibold text-base px-8" data-testid="button-cta-estimate">
              Get Free Estimation
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
