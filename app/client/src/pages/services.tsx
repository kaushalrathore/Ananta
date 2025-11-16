import { useInView } from "react-intersection-observer";
import { Link } from "wouter";
import { ArrowRight, Sofa, Armchair, ChefHat, Home, UtensilsCrossed, Pencil } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function Services() {
  const { ref: servicesRef, inView: servicesInView } = useInView({ triggerOnce: true, threshold: 0.1 });

  const services = [
    {
      icon: Sofa,
      title: "PVC Furniture",
      description: "Premium quality PVC furniture that combines durability with elegant design. Perfect for modern homes seeking low-maintenance, long-lasting solutions.",
      features: ["Water-resistant", "Easy to clean", "Termite-proof", "Eco-friendly"],
    },
    {
      icon: Armchair,
      title: "UPVC Furniture",
      description: "Superior UPVC furniture with exceptional finish and strength. Ideal for both residential and commercial spaces requiring premium aesthetics.",
      features: ["UV resistant", "Zero maintenance", "Premium finish", "Long-lasting"],
    },
    {
      icon: ChefHat,
      title: "Kitchen Loft",
      description: "Space-saving kitchen loft designs that maximize storage while maintaining a sleek, modern appearance. Perfect for contemporary kitchen setups.",
      features: ["Customizable storage", "Space optimization", "Modern designs", "Easy access"],
    },
    {
      icon: Home,
      title: "Ceiling POP",
      description: "Beautiful ceiling POP designs that add elegance to any room. Transform your spaces with our artistic and durable ceiling solutions.",
      features: ["Artistic designs", "Durable finish", "Fire-resistant", "Easy installation"],
    },
    {
      icon: UtensilsCrossed,
      title: "Crockery Units",
      description: "Elegant crockery display units that showcase your finest pieces while providing organized storage. A perfect blend of form and function.",
      features: ["Glass displays", "LED lighting", "Secure storage", "Custom sizes"],
    },
    {
      icon: Pencil,
      title: "Custom Design Solutions",
      description: "Tailored furniture solutions designed specifically for your unique needs. Our experts work with you to bring your vision to life.",
      features: ["Personalized design", "Expert consultation", "Premium materials", "On-time delivery"],
    },
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative py-24 bg-gradient-to-br from-primary/5 via-background to-background">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="inline-block px-4 py-1 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <span className="text-sm font-accent font-medium text-primary uppercase tracking-wider">Our Services</span>
          </div>
          <h1 className="font-serif text-5xl md:text-6xl font-bold mb-6">
            Comprehensive Furniture
            <br />
            <span className="text-primary">Solutions</span>
          </h1>
          <p className="text-muted-foreground text-lg max-w-3xl mx-auto leading-relaxed">
            From concept to installation, we offer complete furniture solutions tailored to your unique style and requirements.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section ref={servicesRef} className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className={`grid md:grid-cols-2 lg:grid-cols-3 gap-8 transition-all duration-1000 ${servicesInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            {services.map((service, index) => (
              <Card key={index} className="hover-elevate transition-all duration-300 group" style={{ transitionDelay: `${index * 100}ms` }} data-testid={`card-service-${index}`}>
                <CardContent className="p-8">
                  <div className="h-16 w-16 rounded-lg bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                    <service.icon className="h-8 w-8 text-primary" />
                  </div>
                  
                  <h3 className="font-serif text-2xl font-bold mb-3">{service.title}</h3>
                  <p className="text-muted-foreground mb-6 leading-relaxed">{service.description}</p>
                  
                  <div className="space-y-2 mb-6">
                    {service.features.map((feature, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <div className="h-1.5 w-1.5 rounded-full bg-primary"></div>
                        <span className="text-sm text-muted-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <Link href="/get-estimate">
                    <Button variant="outline" className="w-full font-accent" data-testid={`button-estimate-service-${index}`}>
                      Request Estimate
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 bg-card">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="inline-block px-4 py-1 rounded-full bg-primary/10 border border-primary/20 mb-4">
              <span className="text-sm font-accent font-medium text-primary uppercase tracking-wider">Our Process</span>
            </div>
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4">
              How We Work
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              A seamless journey from consultation to installation
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Consultation", desc: "Discuss your vision and requirements" },
              { step: "02", title: "Design", desc: "Create custom designs tailored to your space" },
              { step: "03", title: "Crafting", desc: "Expert craftsmen bring designs to life" },
              { step: "04", title: "Installation", desc: "Professional installation and setup" },
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 mb-4">
                  <span className="font-accent text-2xl font-bold text-primary">{item.step}</span>
                </div>
                <h3 className="font-serif text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-muted-foreground text-lg mb-8">
            Let's discuss your furniture needs and create something amazing together.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/get-estimate">
              <Button size="lg" className="bg-primary text-primary-foreground font-accent font-semibold" data-testid="button-services-cta-estimate">
                Get Free Estimation
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/contact">
              <Button size="lg" variant="outline" className="font-accent font-semibold" data-testid="button-services-cta-contact">
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
