import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import TeamMember from "./TeamMember";
import { CheckCircle, Target, Zap, Users } from "lucide-react";
import maleEngineerImage from "@assets/generated_images/Professional_male_engineer_headshot_32f2234d.png";
import femaleEngineerImage from "@assets/generated_images/Professional_female_developer_headshot_1dbf25ff.png";

const About = () => {
  // todo: remove mock functionality - replace with real team data
  const teamMembers = [
    {
      name: "Sandeep Prajapati",
      role: "Founder & Lead Developer",
      image: maleEngineerImage,
      bio: "Visionary founder and full-stack developer with extensive experience in building scalable web applications and leading development teams.",
      skills: ["React", "Node.js", "AWS", "Python", "TypeScript"]
    },
    {
      name: "Sanyam Jain",
      role: "Data Analyst & Business Intelligence",
      image: femaleEngineerImage,
      bio: "Data analysis expert specializing in business intelligence, data visualization, and deriving actionable insights from complex datasets.",
      skills: ["Python", "SQL", "Power BI", "Tableau", "Machine Learning"]
    }
  ];

  const technologies = [
    "React", "Next.js", "Vue.js", "Node.js", "Python", "TypeScript", 
    "AWS", "Docker", "Kubernetes", "PostgreSQL", "MongoDB", "Redis",
    "Firebase", "Stripe", "TensorFlow", "GraphQL", "REST APIs", "Microservices"
  ];

  const processSteps = [
    {
      icon: <Target className="h-6 w-6 text-primary" />,
      title: "Discovery & Planning",
      description: "We start by understanding your business goals, target audience, and technical requirements to create a comprehensive project roadmap."
    },
    {
      icon: <Zap className="h-6 w-6 text-primary" />,
      title: "Design & Development",
      description: "Our team creates intuitive designs and develops robust solutions using the latest technologies and best practices."
    },
    {
      icon: <CheckCircle className="h-6 w-6 text-primary" />,
      title: "Testing & Deployment",
      description: "Rigorous testing ensures quality and reliability before deploying your solution to production environments."
    },
    {
      icon: <Users className="h-6 w-6 text-primary" />,
      title: "Support & Maintenance",
      description: "Ongoing support, updates, and maintenance to keep your applications running smoothly and securely."
    }
  ];

  return (
    <section id="about" className="py-16 lg:py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* About Section */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4" data-testid="text-about-title">
            About QuantumEdge Technologies
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto" data-testid="text-about-description">
            Founded by Sandeep Prajapati with a vision to bridge the gap between innovative technology and practical business solutions, 
            we are a team of passionate developers and engineers committed to delivering exceptional digital experiences.
          </p>
        </div>

        {/* Process Section */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-center mb-12" data-testid="text-process-title">
            Our Development Process
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step, index) => (
              <Card key={index} className="text-center">
                <CardHeader>
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                    {step.icon}
                  </div>
                  <CardTitle className="text-lg" data-testid={`text-process-step-${index + 1}-title`}>
                    {step.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground" data-testid={`text-process-step-${index + 1}-description`}>
                    {step.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Team Section */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-center mb-12" data-testid="text-team-title">
            Meet Our Team
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <TeamMember
                key={index}
                name={member.name}
                role={member.role}
                image={member.image}
                bio={member.bio}
                skills={member.skills}
              />
            ))}
          </div>
        </div>

        {/* Technology Stack */}
        <div>
          <h3 className="text-2xl font-bold text-center mb-8" data-testid="text-tech-stack-title">
            Our Technology Stack
          </h3>
          <p className="text-center text-muted-foreground mb-8 max-w-2xl mx-auto">
            We work with cutting-edge technologies to build robust, scalable, and efficient solutions.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {technologies.map((tech, index) => (
              <Badge
                key={index}
                variant="secondary"
                className="px-3 py-1"
                data-testid={`badge-tech-${tech.toLowerCase().replace(/\s+/g, '-')}`}
              >
                {tech}
              </Badge>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;