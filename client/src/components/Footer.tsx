import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Github, Linkedin, Twitter, Mail } from "lucide-react";

const Footer = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSocialClick = (platform: string) => {
    console.log(`${platform} social link clicked`);
  };

  return (
    <footer className="bg-muted/50 border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="md:col-span-2">
            <h3 className="text-xl font-bold text-primary mb-4" data-testid="text-footer-company-name">
              QuantumEdge Technologies
            </h3>
            <p className="text-muted-foreground mb-4 max-w-md" data-testid="text-footer-company-description">
              Founded by Sandeep Prajapati, innovating ideas and building solutions that transform businesses through cutting-edge technology and exceptional service.
            </p>
            <div className="flex gap-2">
              <Button
                size="icon"
                variant="ghost"
                onClick={() => handleSocialClick("LinkedIn")}
                data-testid="button-social-linkedin"
              >
                <Linkedin className="h-4 w-4" />
              </Button>
              <Button
                size="icon"
                variant="ghost"
                onClick={() => handleSocialClick("Twitter")}
                data-testid="button-social-twitter"
              >
                <Twitter className="h-4 w-4" />
              </Button>
              <Button
                size="icon"
                variant="ghost"
                onClick={() => handleSocialClick("GitHub")}
                data-testid="button-social-github"
              >
                <Github className="h-4 w-4" />
              </Button>
              <Button
                size="icon"
                variant="ghost"
                onClick={() => handleSocialClick("Email")}
                data-testid="button-social-email"
              >
                <Mail className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4" data-testid="text-footer-quick-links-title">Quick Links</h4>
            <nav className="space-y-2">
              <button
                onClick={() => scrollToSection("home")}
                className="block text-muted-foreground hover:text-primary transition-colors text-left"
                data-testid="footer-link-home"
              >
                Home
              </button>
              <button
                onClick={() => scrollToSection("services")}
                className="block text-muted-foreground hover:text-primary transition-colors text-left"
                data-testid="footer-link-services"
              >
                Services
              </button>
              <button
                onClick={() => scrollToSection("portfolio")}
                className="block text-muted-foreground hover:text-primary transition-colors text-left"
                data-testid="footer-link-portfolio"
              >
                Portfolio
              </button>
              <button
                onClick={() => scrollToSection("about")}
                className="block text-muted-foreground hover:text-primary transition-colors text-left"
                data-testid="footer-link-about"
              >
                About
              </button>
            </nav>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold mb-4" data-testid="text-footer-contact-title">Contact</h4>
            <div className="space-y-2 text-muted-foreground text-sm">
              <p data-testid="text-footer-email">info@quantumedgetech.com</p>
              <p data-testid="text-footer-phone">+91 9315181430</p>
              <p data-testid="text-footer-address">
                123 Tech Park<br />
                Mumbai, India 400001
              </p>
            </div>
          </div>
        </div>

        <Separator className="my-8" />

        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground" data-testid="text-footer-copyright">
            © 2024 QuantumEdge Technologies. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm">
            <button
              onClick={() => console.log("Privacy Policy clicked")}
              className="text-muted-foreground hover:text-primary transition-colors"
              data-testid="link-privacy-policy"
            >
              Privacy Policy
            </button>
            <button
              onClick={() => console.log("Terms of Service clicked")}
              className="text-muted-foreground hover:text-primary transition-colors"
              data-testid="link-terms-of-service"
            >
              Terms of Service
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;