import { Link } from "react-router-dom";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Tractor, Target, MapPin, BarChart3, Shield, Users } from "lucide-react";

export function Home() {
  const features = [
    {
      icon: <Tractor className="h-8 w-8" />,
      title: "Machine Tracking",
      description: "Real-time monitoring of crop residue management machines across all centres"
    },
    {
      icon: <Target className="h-8 w-8" />,
      title: "Utilization Analytics",
      description: "Track machine usage, idle time, and efficiency metrics for better resource management"
    },
    {
      icon: <MapPin className="h-8 w-8" />,
      title: "Location Intelligence",
      description: "Geographic visualization of machine distribution and custom hiring centres"
    },
    {
      icon: <BarChart3 className="h-8 w-8" />,
      title: "Data Insights",
      description: "Comprehensive analytics and reports for informed decision-making"
    },
    {
      icon: <Shield className="h-8 w-8" />,
      title: "Emission Reduction",
      description: "Monitor environmental impact and track stubble burning reduction efforts"
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: "Centre Management",
      description: "Manage custom hiring centres and coordinate machine distribution"
    }
  ];

  const stats = [
    { value: "241+", label: "Total Machines" },
    { value: "24", label: "Active Centres" },
    { value: "178", label: "Machines in Use" },
    { value: "138k+", label: "Tonnes CO₂ Reduced" }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary/5 via-background to-secondary/5 py-20 lg:py-32">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-block px-4 py-1 rounded-full bg-primary/10 text-primary mb-6">
                Government of India Initiative
              </div>
              <h1 className="mb-6">Crop Residue Management Monitoring System</h1>
              <p className="text-muted-foreground mb-8">
                Empowering sustainable farming through technology-driven monitoring.
                Track machines, analyze utilization, and contribute to reducing stubble burning across India.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/dashboard">
                  <Button size="lg" className="bg-primary hover:bg-primary/90">
                    View Dashboard
                  </Button>
                </Link>
                <Link to="/contact">
                  <Button size="lg" variant="outline">
                    Know More
                  </Button>
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-lg bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                <div className="text-center p-8">
                  <Tractor className="h-32 w-32 text-primary mx-auto mb-4" />
                  <p className="text-muted-foreground">
                    Monitoring agricultural machinery for sustainable farming practices
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-card border-y">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-primary mb-2">{stat.value}</div>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="mb-4">Key Features</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Comprehensive tools for monitoring and managing crop residue management machines
              across custom hiring centres nationwide
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <Card key={index}>
                <CardContent className="p-6">
                  <div className="h-12 w-12 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-4">
                    {feature.icon}
                  </div>
                  <h3 className="mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary/10 to-secondary/10">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <h2 className="mb-4">Ready to Get Started?</h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Access real-time data, generate reports, and contribute to sustainable agricultural practices
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/dashboard">
              <Button size="lg" className="bg-primary hover:bg-primary/90">
                Access Dashboard
              </Button>
            </Link>
            <Link to="/contact">
              <Button size="lg" variant="outline">
                Contact Support
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
