import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, Zap, DollarSign, Leaf, Shield, Star, CheckCircle2 } from "lucide-react";
import heroImage from "@/assets/hero-solar.jpg";
import familyImage from "@/assets/happy-family.jpg";
import inverterImage from "@/assets/product-inverter.jpg";
import batteryImage from "@/assets/product-battery.jpg";
import panelImage from "@/assets/product-panel.jpg";

const Home = () => {
  const benefits = [
    {
      icon: DollarSign,
      title: "Save Money",
      description: "Reduce your electricity bills by up to 80% with solar energy",
    },
    {
      icon: Zap,
      title: "Reliable Power",
      description: "Never worry about load shedding again with our backup solutions",
    },
    {
      icon: Leaf,
      title: "Eco-Friendly",
      description: "Reduce your carbon footprint and help protect our environment",
    },
    {
      icon: Shield,
      title: "Quality Guaranteed",
      description: "Premium products with warranties and professional installation",
    },
  ];

  const featuredProducts = [
    {
      name: "Solar Panels",
      description: "High-efficiency monocrystalline panels",
      image: panelImage,
      link: "/products",
    },
    {
      name: "Inverters",
      description: "Smart inverters for home & business",
      image: inverterImage,
      link: "/products",
    },
    {
      name: "Batteries",
      description: "Long-lasting lithium storage systems",
      image: batteryImage,
      link: "/products",
    },
  ];

  const testimonials = [
    {
      name: "Tendai Moyo",
      location: "Borrowdale, Harare",
      rating: 5,
      text: "Savanna Energy transformed our home! No more load shedding worries. Professional installation and excellent service.",
    },
    {
      name: "Ruvimbo Ndlovu",
      location: "Avondale, Harare",
      rating: 5,
      text: "Best investment we ever made. Our electricity bills dropped by 70%. The team was knowledgeable and efficient.",
    },
    {
      name: "Takudzwa Chimbga",
      location: "Mount Pleasant, Harare",
      rating: 5,
      text: "Outstanding quality products and service. They guided us through everything. Highly recommend Savanna Energy!",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[600px] md:h-[700px] flex items-center">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-foreground/90 to-foreground/50" />
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-2xl text-background animate-fade-in">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Power Your Future with Clean, Affordable Solar Energy
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-background/90">
              Leading solar solutions in Zimbabwe. Say goodbye to load shedding and high electricity bills.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="gradient-hero text-lg" asChild>
                <Link to="/products">
                  Shop Solar Products <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="bg-background/10 backdrop-blur text-background border-background hover:bg-background hover:text-foreground text-lg" asChild>
                <Link to="/contact">Request a Quote</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Solar Section */}
      <section className="py-20 gradient-subtle">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose Solar in Zimbabwe?</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Join thousands of Zimbabweans who are taking control of their energy future
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => (
              <Card key={index} className="hover-lift border-2 hover:border-primary transition-all">
                <CardHeader>
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                    <benefit.icon className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl">{benefit.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">{benefit.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured Solar Products</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Premium quality products from trusted manufacturers
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredProducts.map((product, index) => (
              <Card key={index} className="overflow-hidden hover-lift">
                <div className="aspect-square overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <CardHeader>
                  <CardTitle className="text-2xl">{product.name}</CardTitle>
                  <CardDescription className="text-base">{product.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button className="w-full" variant="outline" asChild>
                    <Link to={product.link}>
                      View Products <ArrowRight className="ml-2 w-4 h-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-10">
            <Button size="lg" className="gradient-hero" asChild>
              <Link to="/products">
                View All Products <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Social Proof Section */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src={familyImage}
                alt="Happy family using solar energy"
                className="rounded-2xl shadow-2xl"
              />
            </div>
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Trusted by Zimbabwean Families & Businesses
              </h2>
              <div className="space-y-4 mb-8">
                <div className="flex items-start space-x-3">
                  <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <p className="text-lg">Over 2,000 successful installations across Zimbabwe</p>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <p className="text-lg">10-year warranty on all solar panels</p>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <p className="text-lg">Professional installation by certified technicians</p>
                </div>
                <div className="flex items-start space-x-3">
                  <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <p className="text-lg">Flexible payment options including EcoCash & OneMoney</p>
                </div>
              </div>
              <Button size="lg" asChild>
                <Link to="/about">Learn More About Us <ArrowRight className="ml-2 w-5 h-5" /></Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">What Our Customers Say</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Real experiences from real Zimbabwean customers
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="hover-lift">
                <CardHeader>
                  <div className="flex items-center space-x-1 mb-2">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-secondary text-secondary" />
                    ))}
                  </div>
                  <CardTitle>{testimonial.name}</CardTitle>
                  <CardDescription>{testimonial.location}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{testimonial.text}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 gradient-hero">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-primary-foreground">
            Ready to Switch to Solar?
          </h2>
          <p className="text-xl mb-8 text-primary-foreground/90 max-w-2xl mx-auto">
            Get a free consultation and quote today. Our experts are ready to help you find the perfect solar solution.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" className="text-lg" asChild>
              <Link to="/contact">Get Free Quote <ArrowRight className="ml-2 w-5 h-5" /></Link>
            </Button>
            <Button size="lg" variant="outline" className="bg-background/10 backdrop-blur text-primary-foreground border-primary-foreground hover:bg-background hover:text-foreground text-lg" asChild>
              <Link to="/products">Browse Products</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
