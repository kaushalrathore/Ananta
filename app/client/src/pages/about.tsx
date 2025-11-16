import { useInView } from "react-intersection-observer";
import { Award, Target, Heart, Zap } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function About() {
  const { ref: storyRef, inView: storyInView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const { ref: valuesRef, inView: valuesInView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const { ref: timelineRef, inView: timelineInView } = useInView({ triggerOnce: true, threshold: 0.1 });

  const values = [
    {
      icon: Award,
      title: "Quality Excellence",
      description: "We never compromise on quality. Every piece undergoes rigorous quality checks to ensure it meets our high standards.",
    },
    {
      icon: Target,
      title: "Customer Focus",
      description: "Your satisfaction is our mission. We work closely with you to understand and deliver exactly what you envision.",
    },
    {
      icon: Heart,
      title: "Craftsmanship",
      description: "Our skilled artisans bring years of experience and passion to create furniture that's both beautiful and functional.",
    },
    {
      icon: Zap,
      title: "Innovation",
      description: "We embrace modern techniques and materials while respecting traditional craftsmanship values.",
    },
  ];

  const timeline = [
    { year: "2015", title: "Foundation", description: "Ananta was established with a vision to revolutionize furniture design" },
    { year: "2018", title: "Expansion", description: "Opened our state-of-the-art manufacturing facility" },
    { year: "2021", title: "Innovation", description: "Introduced eco-friendly PVC and UPVC furniture line" },
    { year: "2025", title: "Excellence", description: "Serving 500+ happy customers with 1000+ completed projects" },
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative py-24 bg-gradient-to-br from-primary/5 via-background to-background">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="inline-block px-4 py-1 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <span className="text-sm font-accent font-medium text-primary uppercase tracking-wider">About Us</span>
          </div>
          <h1 className="font-serif text-5xl md:text-6xl font-bold mb-6">
            Crafting Excellence,
            <br />
            <span className="text-primary">Building Dreams</span>
          </h1>
          <p className="text-muted-foreground text-lg max-w-3xl mx-auto leading-relaxed">
            Your Space, Our Signature. At Ananta, we transform visions into reality through exceptional craftsmanship and innovative design.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section ref={storyRef} className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className={`grid md:grid-cols-2 gap-12 items-center transition-all duration-1000 ${storyInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div>
              <h2 className="font-serif text-4xl font-bold mb-6">Our Story</h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Founded with a passion for excellence and a commitment to quality, Ananta has grown from a small workshop to a leading name in PVC and UPVC furniture manufacturing.
                </p>
                <p>
                  Our journey began with a simple belief: every home deserves furniture that's not just functional, but also a reflection of its owner's personality and style. This philosophy continues to guide us as we craft each piece with meticulous attention to detail.
                </p>
                <p>
                  Today, we're proud to serve hundreds of satisfied customers, transforming their spaces into beautiful, functional environments they love to call home.
                </p>
              </div>
            </div>
            <div className="aspect-[4/3] bg-gradient-to-br from-primary/20 to-primary/5 rounded-lg"></div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section ref={valuesRef} className="py-24 bg-card">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="inline-block px-4 py-1 rounded-full bg-primary/10 border border-primary/20 mb-4">
              <span className="text-sm font-accent font-medium text-primary uppercase tracking-wider">Our Values</span>
            </div>
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4">
              What We Stand For
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>

          <div className={`grid md:grid-cols-2 gap-8 transition-all duration-1000 delay-200 ${valuesInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            {values.map((value, index) => (
              <Card key={index} className="hover-elevate transition-all duration-300">
                <CardContent className="p-8">
                  <div className="flex items-start gap-4">
                    <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <value.icon className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-serif text-xl font-bold mb-2">{value.title}</h3>
                      <p className="text-muted-foreground leading-relaxed">{value.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section ref={timelineRef} className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <div className="inline-block px-4 py-1 rounded-full bg-primary/10 border border-primary/20 mb-4">
              <span className="text-sm font-accent font-medium text-primary uppercase tracking-wider">Our Journey</span>
            </div>
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4">
              Milestones We've Achieved
            </h2>
          </div>

          <div className={`max-w-4xl mx-auto transition-all duration-1000 delay-200 ${timelineInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="space-y-8">
              {timeline.map((item, index) => (
                <div key={index} className="flex gap-8 items-start group">
                  <div className="flex-shrink-0 w-24">
                    <div className="font-accent font-bold text-3xl text-primary">{item.year}</div>
                  </div>
                  <div className="flex-1 pb-8 border-l-2 border-border pl-8 relative group-hover:border-primary transition-colors">
                    <div className="absolute -left-[9px] top-0 h-4 w-4 rounded-full bg-primary"></div>
                    <h3 className="font-serif text-2xl font-bold mb-2">{item.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
