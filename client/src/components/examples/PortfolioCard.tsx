import PortfolioCard from '../PortfolioCard';
import webDashboardImage from "@assets/generated_images/Web_dashboard_application_mockup_a6143107.png";

export default function PortfolioCardExample() {
  return (
    <PortfolioCard
      title="E-Commerce Dashboard"
      description="Comprehensive analytics dashboard for online retail business with real-time sales tracking and inventory management."
      image={webDashboardImage}
      technologies={["React", "TypeScript", "Node.js", "PostgreSQL", "Chart.js"]}
      category="Web Development"
    />
  );
}