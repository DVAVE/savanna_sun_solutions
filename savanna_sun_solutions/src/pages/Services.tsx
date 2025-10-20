import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { CheckCircle2, Wrench, HeadphonesIcon, ClipboardCheck, ArrowRight } from "lucide-react";
import installationImage from "@/assets/installation-team.jpg";

const Services = () => {
  const services = [
    {
      icon: ClipboardCheck,
      title: "Free Consultation",
      description: "Expert assessment of your energy needs and site evaluation",
      features: [
        "Energy consumption analysis",
        "Site inspection and feasibility study",
        "Customized solar solution design",
        "Detailed quotation with ROI calculation",
      ],
    },
    {
      icon: Wrench,
      title: "Professional Installation",
      description: "Certified technicians ensure safe, efficient installation",
      features: [
        "Experienced installation team",
        "Quality mounting and wiring",
        "System testing and commissioning",
        "Clean-up and site restoration",
      ],
    },
    {
      icon: HeadphonesIcon,
      title: "Maintenance & Support",
      description: "Ongoing support to keep your system running optimally",
      features: [
        "Regular system maintenance",
        "Performance monitoring",
        "Troubleshooting and repairs",
        "Warranty support and claims",
      ],
    },
  ];

  const installationSteps = [
    {
      step: 1,
      title: "Consultation",
      description: "We assess your needs and design the perfect solar solution",
    },
    {
      step: 2,
      title: "Site Survey",
      description: "Our team inspects your property and plans the installation",
    },
    {
      step: 3,
      title: "Installation",
      description: "Professional installation of panels, inverters, and batteries",
    },
    {
      step: 4,
      title: "Testing & Handover",
      description: "System testing, training, and warranty documentation",
    },
  ];

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Services</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Complete solar solutions from consultation to maintenance
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => (
            <Card key={index} className="hover-lift">
              <CardHeader>
                <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                  <service.icon className="w-8 h-8 text-primary" />
                </div>
                <CardTitle className="text-2xl">{service.title}</CardTitle>
                <CardDescription className="text-base">{service.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start space-x-2">
                      <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Installation Process */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Installation Process</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Simple, transparent, and professional from start to finish
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {installationSteps.map((item, index) => (
              <div key={index} className="relative">
                <div className="flex flex-col items-center text-center">
                  <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center text-2xl font-bold text-primary-foreground mb-4">
                    {item.step}
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                  <p className="text-muted-foreground">{item.description}</p>
                </div>
                {index < installationSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-[60%] w-full h-0.5 bg-primary/20" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Image Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <img
              src={installationImage}
              alt="Professional solar installation team"
              className="rounded-2xl shadow-2xl"
            />
          </div>
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Certified & Experienced Technicians
            </h2>
            <div className="space-y-4 mb-8">
              <div className="flex items-start space-x-3">
                <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <p className="text-lg">All technicians are trained and certified professionals</p>
              </div>
              <div className="flex items-start space-x-3">
                <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <p className="text-lg">Safety-first approach with proper equipment and protocols</p>
              </div>
              <div className="flex items-start space-x-3">
                <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <p className="text-lg">Installations comply with all local regulations</p>
              </div>
              <div className="flex items-start space-x-3">
                <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <p className="text-lg">Post-installation support and training included</p>
              </div>
            </div>
            <Button size="lg" className="gradient-hero" asChild>
              <Link to="/contact">
                Schedule Installation <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </Button>
          </div>
        </div>

        {/* Maintenance Plans */}
        <div className="p-8 rounded-2xl bg-muted">
          <h2 className="text-3xl font-bold mb-6 text-center">Maintenance Plans</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Basic</CardTitle>
                <CardDescription>Essential maintenance</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center">
                    <CheckCircle2 className="w-4 h-4 text-primary mr-2" />
                    Annual inspection
                  </li>
                  <li className="flex items-center">
                    <CheckCircle2 className="w-4 h-4 text-primary mr-2" />
                    Panel cleaning
                  </li>
                  <li className="flex items-center">
                    <CheckCircle2 className="w-4 h-4 text-primary mr-2" />
                    Basic troubleshooting
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-2 border-primary">
              <CardHeader>
                <CardTitle>Standard</CardTitle>
                <CardDescription>Most popular</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center">
                    <CheckCircle2 className="w-4 h-4 text-primary mr-2" />
                    Bi-annual inspection
                  </li>
                  <li className="flex items-center">
                    <CheckCircle2 className="w-4 h-4 text-primary mr-2" />
                    Panel cleaning & optimization
                  </li>
                  <li className="flex items-center">
                    <CheckCircle2 className="w-4 h-4 text-primary mr-2" />
                    Priority support
                  </li>
                  <li className="flex items-center">
                    <CheckCircle2 className="w-4 h-4 text-primary mr-2" />
                    Performance monitoring
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Premium</CardTitle>
                <CardDescription>Complete peace of mind</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center">
                    <CheckCircle2 className="w-4 h-4 text-primary mr-2" />
                    Quarterly inspection
                  </li>
                  <li className="flex items-center">
                    <CheckCircle2 className="w-4 h-4 text-primary mr-2" />
                    Full system optimization
                  </li>
                  <li className="flex items-center">
                    <CheckCircle2 className="w-4 h-4 text-primary mr-2" />
                    24/7 support
                  </li>
                  <li className="flex items-center">
                    <CheckCircle2 className="w-4 h-4 text-primary mr-2" />
                    Remote monitoring
                  </li>
                  <li className="flex items-center">
                    <CheckCircle2 className="w-4 h-4 text-primary mr-2" />
                    Parts replacement included
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* CTA */}
        <div className="mt-16 p-8 rounded-2xl gradient-hero text-center">
          <h2 className="text-3xl font-bold mb-4 text-primary-foreground">
            Ready to Get Started?
          </h2>
          <p className="text-lg mb-6 text-primary-foreground/90 max-w-2xl mx-auto">
            Contact us today for a free consultation and quote
          </p>
          <Button size="lg" variant="secondary" asChild>
            <Link to="/contact">
              Get Free Quote <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Services;
