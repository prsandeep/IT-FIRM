import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github } from "lucide-react";

interface PortfolioCardProps {
  title: string;
  description: string;
  image: string;
  technologies: string[];
  category: string;
  onClick?: () => void;
}

const PortfolioCard = ({ title, description, image, technologies, category, onClick }: PortfolioCardProps) => {
  const handleClick = () => {
    console.log(`${title} project clicked`);
    onClick?.();
  };

  const handleViewProject = (e: React.MouseEvent) => {
    e.stopPropagation();
    console.log(`View ${title} project`);
  };

  const handleViewCode = (e: React.MouseEvent) => {
    e.stopPropagation();
    console.log(`View ${title} code`);
  };

  return (
    <Card className="hover-elevate transition-all duration-300 cursor-pointer group" onClick={handleClick}>
      <div className="relative overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute top-4 left-4">
          <Badge variant="secondary" data-testid={`badge-category-${category.toLowerCase().replace(/\s+/g, '-')}`}>
            {category}
          </Badge>
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <div className="absolute bottom-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <Button
            size="icon"
            variant="secondary"
            onClick={handleViewProject}
            data-testid={`button-view-project-${title.toLowerCase().replace(/\s+/g, '-')}`}
          >
            <ExternalLink className="h-4 w-4" />
          </Button>
          <Button
            size="icon"
            variant="secondary"
            onClick={handleViewCode}
            data-testid={`button-view-code-${title.toLowerCase().replace(/\s+/g, '-')}`}
          >
            <Github className="h-4 w-4" />
          </Button>
        </div>
      </div>
      
      <CardContent className="p-6">
        <h3 className="font-semibold text-lg mb-2" data-testid={`text-project-title-${title.toLowerCase().replace(/\s+/g, '-')}`}>
          {title}
        </h3>
        <p className="text-muted-foreground text-sm mb-4" data-testid={`text-project-description-${title.toLowerCase().replace(/\s+/g, '-')}`}>
          {description}
        </p>
        <div className="flex flex-wrap gap-2">
          {technologies.map((tech, index) => (
            <Badge
              key={index}
              variant="outline"
              className="text-xs"
              data-testid={`badge-tech-${tech.toLowerCase().replace(/\s+/g, '-')}`}
            >
              {tech}
            </Badge>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default PortfolioCard;