import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Linkedin, Github, Mail } from "lucide-react";

interface TeamMemberProps {
  name: string;
  role: string;
  image: string;
  bio: string;
  skills: string[];
}

const TeamMember = ({ name, role, image, bio, skills }: TeamMemberProps) => {
  const initials = name.split(' ').map(n => n[0]).join('').toUpperCase();

  const handleLinkedIn = () => {
    console.log(`${name} LinkedIn clicked`);
  };

  const handleGithub = () => {
    console.log(`${name} GitHub clicked`);
  };

  const handleEmail = () => {
    console.log(`${name} email clicked`);
  };

  return (
    <Card className="hover-elevate transition-all duration-300 text-center">
      <CardContent className="pt-6">
        <Avatar className="w-24 h-24 mx-auto mb-4">
          <AvatarImage src={image} alt={name} />
          <AvatarFallback className="text-lg font-semibold">{initials}</AvatarFallback>
        </Avatar>
        
        <h3 className="font-semibold text-lg mb-1" data-testid={`text-member-name-${name.toLowerCase().replace(/\s+/g, '-')}`}>
          {name}
        </h3>
        <p className="text-primary font-medium mb-3" data-testid={`text-member-role-${name.toLowerCase().replace(/\s+/g, '-')}`}>
          {role}
        </p>
        <p className="text-sm text-muted-foreground mb-4" data-testid={`text-member-bio-${name.toLowerCase().replace(/\s+/g, '-')}`}>
          {bio}
        </p>
        
        <div className="flex flex-wrap justify-center gap-1 mb-4">
          {skills.slice(0, 3).map((skill, index) => (
            <span
              key={index}
              className="text-xs bg-muted text-muted-foreground px-2 py-1 rounded"
              data-testid={`text-skill-${skill.toLowerCase().replace(/\s+/g, '-')}`}
            >
              {skill}
            </span>
          ))}
        </div>
        
        <div className="flex justify-center gap-2">
          <Button
            size="icon"
            variant="ghost"
            onClick={handleLinkedIn}
            data-testid={`button-linkedin-${name.toLowerCase().replace(/\s+/g, '-')}`}
          >
            <Linkedin className="h-4 w-4" />
          </Button>
          <Button
            size="icon"
            variant="ghost"
            onClick={handleGithub}
            data-testid={`button-github-${name.toLowerCase().replace(/\s+/g, '-')}`}
          >
            <Github className="h-4 w-4" />
          </Button>
          <Button
            size="icon"
            variant="ghost"
            onClick={handleEmail}
            data-testid={`button-email-${name.toLowerCase().replace(/\s+/g, '-')}`}
          >
            <Mail className="h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default TeamMember;