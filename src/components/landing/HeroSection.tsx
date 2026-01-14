import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle } from "lucide-react";
import heroImage from "@/assets/hero-construction.jpg";

const HeroSection = () => {
  const highlights = [
    "Premium Quality Materials",
    "Nationwide Delivery",
    "Expert Support 24/7",
  ];

  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Construction site with building materials"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-hero-gradient opacity-85" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl">
          <div className="animate-fade-in" style={{ animationDelay: "0.1s" }}>
            <span className="inline-block px-4 py-2 bg-accent/20 text-accent rounded-full text-sm font-semibold mb-6 border border-accent/30">
              Trusted by 500+ Construction Companies
            </span>
          </div>

          <h1
            className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-primary-foreground mb-6 leading-tight animate-fade-in"
            style={{ animationDelay: "0.2s" }}
          >
            Building Tomorrow's{" "}
            <span className="text-accent">Infrastructure</span> Today
          </h1>

          <p
            className="text-lg md:text-xl text-primary-foreground/80 mb-8 max-w-2xl animate-fade-in"
            style={{ animationDelay: "0.3s" }}
          >
            Your trusted partner for high-quality building and construction materials. 
            We supply everything from cement and steel to complete project solutions.
          </p>

          {/* Highlights */}
          <div
            className="flex flex-wrap gap-4 mb-10 animate-fade-in"
            style={{ animationDelay: "0.4s" }}
          >
            {highlights.map((highlight) => (
              <div
                key={highlight}
                className="flex items-center gap-2 text-primary-foreground/90"
              >
                <CheckCircle className="w-5 h-5 text-accent" />
                <span className="font-medium">{highlight}</span>
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div
            className="flex flex-col sm:flex-row gap-4 animate-fade-in"
            style={{ animationDelay: "0.5s" }}
          >
            <Button variant="hero" size="xl" asChild>
              <a href="#products">
                Explore Products
                <ArrowRight className="w-5 h-5" />
              </a>
            </Button>
            <Button variant="heroOutline" size="xl" asChild>
              <a href="#contact">Request a Quote</a>
            </Button>
          </div>

          {/* Stats */}
          <div
            className="grid grid-cols-3 gap-8 mt-16 pt-10 border-t border-primary-foreground/20 animate-fade-in"
            style={{ animationDelay: "0.6s" }}
          >
            <div>
              <p className="text-3xl md:text-4xl font-display font-bold text-accent">25+</p>
              <p className="text-primary-foreground/70 font-medium">Years Experience</p>
            </div>
            <div>
              <p className="text-3xl md:text-4xl font-display font-bold text-accent">500+</p>
              <p className="text-primary-foreground/70 font-medium">Projects Completed</p>
            </div>
            <div>
              <p className="text-3xl md:text-4xl font-display font-bold text-accent">50+</p>
              <p className="text-primary-foreground/70 font-medium">Product Categories</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
