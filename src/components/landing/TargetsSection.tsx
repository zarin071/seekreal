import { Building, Home, Factory, Landmark, Truck, Wrench } from "lucide-react";

const TargetsSection = () => {
  const targets = [
    {
      icon: Building,
      title: "Commercial Builders",
      description: "Offices, malls, and commercial complexes",
    },
    {
      icon: Home,
      title: "Residential Contractors",
      description: "Houses, apartments, and residential projects",
    },
    {
      icon: Factory,
      title: "Industrial Projects",
      description: "Factories, warehouses, and industrial facilities",
    },
    {
      icon: Landmark,
      title: "Government Projects",
      description: "Public infrastructure and government buildings",
    },
    {
      icon: Truck,
      title: "Civil Contractors",
      description: "Roads, bridges, and civil engineering works",
    },
    {
      icon: Wrench,
      title: "Renovation Specialists",
      description: "Remodeling and renovation projects",
    },
  ];

  return (
    <section className="py-20 md:py-28 bg-primary">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-accent/20 text-accent rounded-full text-sm font-semibold mb-4">
            Who We Serve
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-primary-foreground mb-6">
            Our Target <span className="text-accent">Markets</span>
          </h2>
          <p className="text-lg text-primary-foreground/70 max-w-2xl mx-auto">
            We cater to diverse construction sectors, providing tailored solutions 
            for every type of building project.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {targets.map((target, index) => (
            <div
              key={target.title}
              className="group p-6 bg-primary-foreground/5 backdrop-blur-sm rounded-xl border border-primary-foreground/10 hover:bg-primary-foreground/10 hover:border-accent/30 transition-all duration-300"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-14 h-14 bg-accent/20 rounded-xl flex items-center justify-center mb-4 group-hover:bg-accent/30 transition-colors">
                <target.icon className="w-7 h-7 text-accent" />
              </div>
              <h3 className="text-xl font-display font-bold text-primary-foreground mb-2">
                {target.title}
              </h3>
              <p className="text-primary-foreground/70">
                {target.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TargetsSection;
