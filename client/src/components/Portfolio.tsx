import { useState } from "react";
import { Button } from "@/components/ui/button";
import PortfolioCard from "./PortfolioCard";
import webDashboardImage from "@assets/generated_images/Web_dashboard_application_mockup_a6143107.png";
import mobileAppImage from "@assets/generated_images/Mobile_app_interface_mockup_e787a462.png";
import enterpriseImage from "@assets/generated_images/Enterprise_software_dashboard_mockup_8c2faba8.png";

const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState("All");

  // todo: remove mock functionality - replace with real portfolio data
  const projects = [
    {
      title: "E-Commerce Dashboard",
      description: "Comprehensive analytics dashboard for online retail business with real-time sales tracking and inventory management.",
      image: webDashboardImage,
      technologies: ["React", "TypeScript", "Node.js", "PostgreSQL", "Chart.js"],
      category: "Web Development"
    },
    {
      title: "Food Delivery Mobile App",
      description: "Cross-platform mobile application with real-time order tracking, payment integration, and user-friendly interface.",
      image: mobileAppImage,
      technologies: ["React Native", "Firebase", "Stripe", "Google Maps"],
      category: "Mobile App"
    },
    {
      title: "Enterprise Analytics Platform",
      description: "Large-scale business intelligence platform with advanced reporting, data visualization, and team collaboration features.",
      image: enterpriseImage,
      technologies: ["Next.js", "Python", "AWS", "Redis", "D3.js"],
      category: "Enterprise"
    },
    {
      title: "AI-Powered CRM System",
      description: "Customer relationship management system with AI-driven insights, automated workflows, and predictive analytics.",
      image: enterpriseImage,
      technologies: ["Vue.js", "Python", "TensorFlow", "MongoDB", "Docker"],
      category: "AI Integration"
    },
    {
      title: "Cloud Infrastructure Migration",
      description: "Complete migration of legacy systems to cloud infrastructure with automated deployment and monitoring solutions.",
      image: webDashboardImage,
      technologies: ["AWS", "Kubernetes", "Terraform", "Jenkins", "Prometheus"],
      category: "Cloud & DevOps"
    },
    {
      title: "Healthcare Management App",
      description: "Secure mobile application for healthcare providers with patient management, appointment scheduling, and telemedicine features.",
      image: mobileAppImage,
      technologies: ["Flutter", "Node.js", "PostgreSQL", "Socket.io", "HIPAA"],
      category: "Mobile App"
    }
  ];

  const categories = ["All", "Web Development", "Mobile App", "Enterprise", "AI Integration", "Cloud & DevOps"];

  const filteredProjects = activeFilter === "All" 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  const handleFilterClick = (category: string) => {
    console.log(`Filter clicked: ${category}`);
    setActiveFilter(category);
  };

  return (
    <section id="portfolio" className="py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4" data-testid="text-portfolio-title">
            Our Portfolio
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto" data-testid="text-portfolio-description">
            Explore our recent projects and see how we've helped businesses transform their digital presence.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((category) => (
            <Button
              key={category}
              variant={activeFilter === category ? "default" : "outline"}
              onClick={() => handleFilterClick(category)}
              data-testid={`button-filter-${category.toLowerCase().replace(/\s+/g, '-')}`}
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <PortfolioCard
              key={index}
              title={project.title}
              description={project.description}
              image={project.image}
              technologies={project.technologies}
              category={project.category}
            />
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No projects found for the selected category.</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default Portfolio;