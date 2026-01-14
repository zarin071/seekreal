import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const ProductsSection = () => {
  const productCategories = [
    {
      title: "Cement & Concrete",
      description: "OPC, PPC, Ready-mix concrete, specialty cements",
      items: ["Portland Cement", "Fly Ash Cement", "White Cement", "Ready-Mix Concrete"],
      colorClass: "bg-primary",
    },
    {
      title: "Steel & Metal",
      description: "TMT bars, structural steel, MS sheets, wires",
      items: ["TMT Rebars", "Structural Steel", "MS Plates", "Binding Wire"],
      colorClass: "bg-primary/90",
    },
    {
      title: "Bricks & Blocks",
      description: "Clay bricks, AAC blocks, concrete blocks",
      items: ["Red Bricks", "AAC Blocks", "Fly Ash Bricks", "Concrete Blocks"],
      colorClass: "bg-accent",
    },
    {
      title: "Sand & Aggregates",
      description: "River sand, M-sand, gravel, crushed stone",
      items: ["River Sand", "M-Sand", "Coarse Aggregate", "Stone Chips"],
      colorClass: "bg-muted-foreground",
    },
    {
      title: "Waterproofing",
      description: "Membranes, coatings, sealants, admixtures",
      items: ["Waterproof Coatings", "Sealants", "Membranes", "Admixtures"],
      colorClass: "bg-primary/80",
    },
    {
      title: "Finishing Materials",
      description: "Tiles, paints, adhesives, putty",
      items: ["Ceramic Tiles", "Wall Paints", "Tile Adhesives", "Wall Putty"],
      colorClass: "bg-accent/80",
    },
  ];

  return (
    <section id="products" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-accent/10 text-accent rounded-full text-sm font-semibold mb-4">
            Product Catalog
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-foreground mb-6">
            Premium <span className="text-accent">Materials</span> for Every Need
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore our extensive range of construction materials. 
            Quality products from leading manufacturers at competitive prices.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {productCategories.map((category, index) => (
            <div
              key={category.title}
              className="group relative overflow-hidden rounded-xl bg-card shadow-card hover:shadow-elevated transition-all duration-300"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Header */}
              <div className={`${category.colorClass} p-6`}>
                <h3 className="text-xl font-display font-bold text-primary-foreground mb-2">
                  {category.title}
                </h3>
                <p className="text-primary-foreground/80 text-sm">
                  {category.description}
                </p>
              </div>

              {/* Content */}
              <div className="p-6">
                <p className="text-sm text-muted-foreground mb-4">Popular Products:</p>
                <ul className="space-y-2 mb-6">
                  {category.items.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-foreground">
                      <div className="w-1.5 h-1.5 bg-accent rounded-full" />
                      {item}
                    </li>
                  ))}
                </ul>
                <Button variant="outline" className="w-full group-hover:border-accent group-hover:text-accent transition-colors">
                  View All Products
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-4">
            Can't find what you're looking for? We source specialized materials on request.
          </p>
          <Button variant="cta" size="lg" asChild>
            <a href="#contact">
              Request Custom Quote
              <ArrowRight className="w-5 h-5" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;
