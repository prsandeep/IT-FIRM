import { Globe, Smartphone, Cloud, Building, Bot, Headphones } from "lucide-react";
import ServiceCard from "./ServiceCard";

const Services = () => {
  const services = [
    {
      icon: <Globe className="h-6 w-6 text-primary" />,
      title: "Web Development",
      description: "Custom web applications built with modern frameworks and technologies.",
      features: [
        "Responsive design across all devices",
        "Modern frameworks (React, Next.js, Vue)",
        "Performance optimization",
        "SEO-friendly architecture"
      ]
    },
    {
      icon: <Smartphone className="h-6 w-6 text-primary" />,
      title: "Mobile Apps",
      description: "Native and cross-platform mobile applications for iOS and Android.",
      features: [
        "Native iOS and Android development",
        "Cross-platform with React Native",
        "App store optimization",
        "Real-time features integration"
      ]
    },
    {
      icon: <Cloud className="h-6 w-6 text-primary" />,
      title: "Cloud & DevOps",
      description: "Scalable cloud infrastructure and automated deployment solutions.",
      features: [
        "AWS, Azure, Google Cloud deployment",
        "CI/CD pipeline automation",
        "Infrastructure as code",
        "Monitoring and alerting systems"
      ]
    },
    {
      icon: <Building className="h-6 w-6 text-primary" />,
      title: "Enterprise Solutions",
      description: "Large-scale enterprise applications and system integration.",
      features: [
        "ERP and CRM systems",
        "Legacy system modernization",
        "API development and integration",
        "Database design and optimization"
      ]
    },
    {
      icon: <Bot className="h-6 w-6 text-primary" />,
      title: "AI Integration",
      description: "Artificial intelligence and machine learning solutions for businesses.",
      features: [
        "Chatbots and virtual assistants",
        "Data analytics and insights",
        "Process automation",
        "Computer vision applications"
      ]
    },
    {
      icon: <Headphones className="h-6 w-6 text-primary" />,
      title: "Support & Maintenance",
      description: "Ongoing technical support and maintenance for your applications.",
      features: [
        "24/7 monitoring and support",
        "Regular updates and patches",
        "Performance optimization",
        "Bug fixes and troubleshooting"
      ]
    }
  ];

  return (
    <section id="services" className="py-16 lg:py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4" data-testid="text-services-title">
            Our Services
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto" data-testid="text-services-description">
            Comprehensive technology solutions tailored to meet your business needs and drive digital transformation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <ServiceCard
              key={index}
              icon={service.icon}
              title={service.title}
              description={service.description}
              features={service.features}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;