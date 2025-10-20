import { useState } from "react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { ShoppingCart, ArrowRight } from "lucide-react";
import inverterImage from "@/assets/product-inverter.jpg";
import batteryImage from "@/assets/product-battery.jpg";
import panelImage from "@/assets/product-panel.jpg";

const Products = () => {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const categories = [
    { id: "all", name: "All Products" },
    { id: "panels", name: "Solar Panels" },
    { id: "inverters", name: "Inverters" },
    { id: "batteries", name: "Batteries" },
    { id: "kits", name: "Complete Kits" },
    { id: "accessories", name: "Accessories" },
  ];

  const products = [
    {
      id: 1,
      name: "550W Monocrystalline Solar Panel",
      category: "panels",
      image: panelImage,
      description: "High-efficiency solar panel with 25-year warranty",
      price: "From $180",
      badge: "Popular",
    },
    {
      id: 2,
      name: "5kW Hybrid Inverter",
      category: "inverters",
      image: inverterImage,
      description: "Smart inverter with MPPT technology",
      price: "From $850",
      badge: "Best Seller",
    },
    {
      id: 3,
      name: "200Ah Lithium Battery",
      category: "batteries",
      image: batteryImage,
      description: "Long-lasting lithium battery for energy storage",
      price: "From $650",
      badge: "New",
    },
    {
      id: 4,
      name: "3kW Home Solar Kit",
      category: "kits",
      image: panelImage,
      description: "Complete kit: 6x panels, inverter, batteries & cables",
      price: "$2,800",
      badge: "Complete Kit",
    },
    {
      id: 5,
      name: "10kW Inverter",
      category: "inverters",
      image: inverterImage,
      description: "Commercial-grade inverter for businesses",
      price: "From $1,450",
    },
    {
      id: 6,
      name: "400Ah Deep Cycle Battery",
      category: "batteries",
      image: batteryImage,
      description: "High-capacity battery for extended backup",
      price: "$980",
    },
    {
      id: 7,
      name: "450W Solar Panel",
      category: "panels",
      image: panelImage,
      description: "Reliable performance in all weather conditions",
      price: "From $165",
    },
    {
      id: 8,
      name: "Solar Mounting Kit",
      category: "accessories",
      image: inverterImage,
      description: "Complete mounting system for rooftop installation",
      price: "$180",
    },
    {
      id: 9,
      name: "5kW Business Solar Kit",
      category: "kits",
      image: panelImage,
      description: "Perfect for small businesses and shops",
      price: "$4,500",
      badge: "Business",
    },
  ];

  const filteredProducts = selectedCategory === "all" 
    ? products 
    : products.filter(p => p.category === selectedCategory);

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Solar Products</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Premium quality solar products for homes and businesses in Zimbabwe
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-3 justify-center mb-12">
          {categories.map((category) => (
            <Button
              key={category.id}
              variant={selectedCategory === category.id ? "default" : "outline"}
              onClick={() => setSelectedCategory(category.id)}
              className={selectedCategory === category.id ? "gradient-hero" : ""}
            >
              {category.name}
            </Button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => (
            <Card key={product.id} className="overflow-hidden hover-lift">
              <div className="relative aspect-square overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                />
                {product.badge && (
                  <Badge className="absolute top-4 right-4 gradient-hero">
                    {product.badge}
                  </Badge>
                )}
              </div>
              <CardHeader>
                <CardTitle className="text-xl">{product.name}</CardTitle>
                <CardDescription>{product.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold text-primary">{product.price}</p>
              </CardContent>
              <CardFooter className="flex gap-2">
                <Button variant="outline" className="flex-1" asChild>
                  <Link to="/contact">
                    Request Quote
                  </Link>
                </Button>
                <Button className="flex-1 gradient-hero" asChild>
                  <Link to="/contact">
                    <ShoppingCart className="w-4 h-4 mr-2" />
                    Order Now
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-16 p-8 rounded-2xl gradient-hero text-center">
          <h2 className="text-3xl font-bold mb-4 text-primary-foreground">
            Need Help Choosing the Right Products?
          </h2>
          <p className="text-lg mb-6 text-primary-foreground/90 max-w-2xl mx-auto">
            Our solar experts are here to help you find the perfect solution for your needs and budget.
          </p>
          <Button size="lg" variant="secondary" asChild>
            <Link to="/contact">
              Get Expert Advice <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Products;
