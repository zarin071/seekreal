import { Building2, Target, Award, Users } from "lucide-react";

const AboutSection = () => {
  const features = [
    {
      icon: Building2,
      title: "Industry Leader",
      description: "Over 25 years of experience supplying premium construction materials to projects of all sizes.",
    },
    {
      icon: Target,
      title: "Quality Focused",
      description: "Every product meets rigorous quality standards and industry certifications.",
    },
    {
      icon: Award,
      title: "Certified Excellence",
      description: "ISO certified operations ensuring consistent quality and reliable delivery.",
    },
    {
      icon: Users,
      title: "Expert Team",
      description: "Dedicated specialists ready to help you find the right materials for your project.",
    },
  ];

  return (
    <section id="about" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Content */}
          <div>
            <span className="inline-block px-4 py-2 bg-accent/10 text-accent rounded-full text-sm font-semibold mb-4">
              About BuildCore
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-foreground mb-6">
              What We <span className="text-accent">Do</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-6">
              BuildCore is a leading supplier of building and construction materials, serving contractors, 
              developers, and construction companies across the nation. We provide comprehensive solutions 
              for residential, commercial, and industrial projects.
            </p>
            <p className="text-lg text-muted-foreground mb-8">
              From structural materials like cement and steel to finishing products and specialized 
              equipment, we offer everything you need to bring your construction vision to life.
            </p>

            {/* Key Stats */}
            <div className="grid grid-cols-2 gap-6">
              <div className="p-4 bg-secondary rounded-lg">
                <p className="text-2xl font-display font-bold text-accent">10,000+</p>
                <p className="text-muted-foreground">Products Available</p>
              </div>
              <div className="p-4 bg-secondary rounded-lg">
                <p className="text-2xl font-display font-bold text-accent">48hrs</p>
                <p className="text-muted-foreground">Average Delivery</p>
              </div>
            </div>
          </div>

          {/* Features Grid */}
          <div className="grid sm:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <div
                key={feature.title}
                className="p-6 bg-card rounded-xl shadow-card hover:shadow-elevated transition-all duration-300 group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                  <feature.icon className="w-6 h-6 text-accent" />
                </div>
                <h3 className="text-lg font-display font-bold text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground text-sm">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
