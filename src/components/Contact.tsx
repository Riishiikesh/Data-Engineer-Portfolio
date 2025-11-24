import { Button } from "@/components/ui/button";
import { Mail, Linkedin } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="py-20 px-6 bg-secondary/30">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-primary bg-clip-text text-transparent">
          Let's Connect
        </h2>
        <p className="text-lg text-muted-foreground mb-12 max-w-2xl mx-auto">
          I'm always open to discussing new opportunities, collaborations, or data engineering challenges. 
          Let's explore how we can leverage data engineering for impactful business outcomes.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button 
            size="lg" 
            className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-glow"
            asChild
          >
            <a href="mailto:rishikesh.codes@gmail.com">
              <Mail className="mr-2 h-5 w-5" />
              rishikesh.codes@gmail.com
            </a>
          </Button>
          <Button 
            size="lg" 
            variant="outline" 
            className="border-border hover:bg-secondary"
            asChild
          >
            <a 
              href="https://www.linkedin.com/in/rishikesh-kumar-74aa5a231" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              <Linkedin className="mr-2 h-5 w-5" />
              Connect on LinkedIn
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Contact;
