import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Target, Eye, Award, Users, ArrowRight } from "lucide-react";
import installationImage from "@/assets/installation-team.jpg";

const About = () => {
  const values = [
    {
      icon: Target,
      title: "Our Mission",
      description: "To bring sustainable, affordable energy solutions to every home and business in Zimbabwe, solving power challenges with innovative solar technology.",
    },
    {
      icon: Eye,
      title: "Our Vision",
      description: "A Zimbabwe powered by clean, renewable energy where load shedding is a thing of the past and every family has access to reliable electricity.",
    },
    {
      icon: Award,
      title: "Our Commitment",
      description: "We are committed to quality, transparency, and customer satisfaction. Every installation is backed by our guarantee of excellence.",
    },
    {
      icon: Users,
      title: "Our Community",
      description: "As a proud Zimbabwean company, we understand local challenges and are dedicated to empowering our communities with energy independence.",
    },
  ];

  const stats = [
    { number: "2,000+", label: "Installations" },
    { number: "5,000+", label: "Happy Customers" },
    { number: "10+", label: "Years Experience" },
    { number: "50+", label: "Expert Technicians" },
  ];

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">About Savanna Energy</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Zimbabwe's trusted partner in solar energy solutions
          </p>
        </div>

        {/* Story Section */}
        <div className="mb-16">
          <Card className="overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="aspect-video lg:aspect-auto">
                <img
                  src={installationImage}
                  alt="Savanna Energy team"
                  className="w-full h-full object-cover"
                />
              </div>
              <CardContent className="p-8 lg:p-12 flex flex-col justify-center">
                <h2 className="text-3xl font-bold mb-6">Our Story</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    Founded in Harare, Zimbabwe, Savanna Energy was born from a simple yet powerful mission: to solve Zimbabwe's persistent power challenges with clean, affordable solar energy.
                  </p>
                  <p>
                    As Zimbabweans ourselves, we understand the frustration of load shedding and unreliable power supply. We've experienced firsthand how it affects families, disrupts businesses, and holds back our nation's potential.
                  </p>
                  <p>
                    Today, we're proud to be one of Zimbabwe's leading solar energy providers, having installed over 2,000 solar systems across the country. From small residential setups to large commercial installations, we've helped thousands of Zimbabweans take control of their energy future.
                  </p>
                  <p>
                    Our team of certified technicians brings years of experience and a commitment to excellence in every installation. We use only premium-quality products and provide comprehensive support to ensure your solar system performs optimally for decades to come.
                  </p>
                </div>
              </CardContent>
            </div>
          </Card>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => (
            <Card key={index} className="text-center p-6 hover-lift">
              <CardContent className="p-0">
                <div className="text-4xl font-bold text-primary mb-2">{stat.number}</div>
                <div className="text-muted-foreground">{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Values */}
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="hover-lift">
                <CardHeader>
                  <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                    <value.icon className="w-8 h-8 text-primary" />
                  </div>
                  <CardTitle className="text-2xl">{value.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Why Choose Us */}
        <div className="mb-16 p-8 rounded-2xl bg-muted">
          <h2 className="text-3xl font-bold text-center mb-8">Why Choose Savanna Energy?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-4xl mb-3">🇿🇼</div>
              <h3 className="font-semibold mb-2">Local Expertise</h3>
              <p className="text-sm text-muted-foreground">
                We understand Zimbabwe's unique energy challenges and climate
              </p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-3">✅</div>
              <h3 className="font-semibold mb-2">Quality Guaranteed</h3>
              <p className="text-sm text-muted-foreground">
                Premium products with comprehensive warranties
              </p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-3">🔧</div>
              <h3 className="font-semibold mb-2">Professional Service</h3>
              <p className="text-sm text-muted-foreground">
                Certified technicians and excellent customer support
              </p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-3">💰</div>
              <h3 className="font-semibold mb-2">Affordable Pricing</h3>
              <p className="text-sm text-muted-foreground">
                Competitive rates with flexible payment options
              </p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-3">📱</div>
              <h3 className="font-semibold mb-2">Easy Payments</h3>
              <p className="text-sm text-muted-foreground">
                Accept EcoCash, OneMoney, InnBucks, and bank transfers
              </p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-3">🌍</div>
              <h3 className="font-semibold mb-2">Eco-Friendly</h3>
              <p className="text-sm text-muted-foreground">
                Helping Zimbabwe transition to clean, renewable energy
              </p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="p-8 rounded-2xl gradient-hero text-center">
          <h2 className="text-3xl font-bold mb-4 text-primary-foreground">
            Join Thousands of Satisfied Customers
          </h2>
          <p className="text-lg mb-6 text-primary-foreground/90 max-w-2xl mx-auto">
            Experience the Savanna Energy difference. Get your free consultation today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" asChild>
              <Link to="/contact">
                Get Free Quote <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="bg-background/10 backdrop-blur text-primary-foreground border-primary-foreground hover:bg-background hover:text-foreground" asChild>
              <Link to="/products">View Products</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
