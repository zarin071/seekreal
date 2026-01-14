import { Truck, ClipboardCheck, HeadphonesIcon, Calculator, Package, Shield } from "lucide-react";

const ServicesSection = () => {
  const services = [
    {
      icon: Package,
      title: "Material Supply",
      description: "Comprehensive range of construction materials sourced from trusted manufacturers.",
      features: ["Bulk Orders", "Custom Packaging", "Quality Assured"],
    },
    {
      icon: Truck,
      title: "Logistics & Delivery",
      description: "Reliable nationwide delivery with real-time tracking and flexible scheduling.",
      features: ["Same-day Dispatch", "GPS Tracking", "Site Delivery"],
    },
    {
      icon: ClipboardCheck,
      title: "Project Consultation",
      description: "Expert guidance on material selection and quantity estimation for your projects.",
      features: ["Free Consultation", "Material Planning", "Cost Optimization"],
    },
    {
      icon: Calculator,
      title: "Quantity Estimation",
      description: "Accurate material quantity calculations based on your project specifications.",
      features: ["BOQ Preparation", "Waste Calculation", "Budget Planning"],
    },
    {
      icon: HeadphonesIcon,
      title: "Technical Support",
      description: "24/7 technical assistance for product specifications and installation guidance.",
      features: ["Expert Advice", "Installation Support", "Product Training"],
    },
    {
      icon: Shield,
      title: "Quality Assurance",
      description: "Rigorous quality checks and certifications for all materials we supply.",
      features: ["ISO Certified", "Lab Testing", "Warranty Support"],
    },
  ];

  return (
    <section id="services" className="py-20 md:py-28 bg-secondary/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-accent/10 text-accent rounded-full text-sm font-semibold mb-4">
            Our Services
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-foreground mb-6">
            Complete <span className="text-accent">Solutions</span> for Your Projects
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Beyond just supply, we offer comprehensive services to ensure your 
            construction projects run smoothly from start to finish.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="group p-8 bg-card rounded-xl shadow-card hover:shadow-elevated transition-all duration-300"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-14 h-14 bg-accent/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-accent group-hover:scale-110 transition-all duration-300">
                <service.icon className="w-7 h-7 text-accent group-hover:text-accent-foreground transition-colors" />
              </div>
              <h3 className="text-xl font-display font-bold text-foreground mb-3">
                {service.title}
              </h3>
              <p className="text-muted-foreground mb-5">
                {service.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {service.features.map((feature) => (
                  <span
                    key={feature}
                    className="px-3 py-1 bg-secondary text-secondary-foreground text-sm rounded-full"
                  >
                    {feature}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
