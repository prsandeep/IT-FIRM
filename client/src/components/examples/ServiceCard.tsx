import ServiceCard from '../ServiceCard';
import { Globe } from 'lucide-react';

export default function ServiceCardExample() {
  return (
    <ServiceCard
      icon={<Globe className="h-6 w-6 text-primary" />}
      title="Web Development"
      description="Custom web applications built with modern frameworks and technologies."
      features={[
        "Responsive design across all devices",
        "Modern frameworks (React, Next.js, Vue)",
        "Performance optimization",
        "SEO-friendly architecture"
      ]}
    />
  );
}