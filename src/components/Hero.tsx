import { Button } from "@/components/ui/button";
import { Mail, Linkedin, Github } from "lucide-react";

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 py-20 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-float" style={{ animationDelay: "1s" }}></div>
      </div>

      <div className="max-w-5xl mx-auto text-center relative z-10">
        <div className="animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-primary bg-clip-text text-transparent">
            Rishikesh Kumar
          </h1>
          <p className="text-2xl md:text-3xl text-primary mb-4 font-semibold">
            Python Data Engineer
          </p>
          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Transforming complex datasets into actionable insights through robust ETL pipelines and data warehousing solutions
          </p>
        </div>

        <div className="flex flex-wrap gap-4 justify-center items-center animate-slide-up">
          <Button 
            size="lg" 
            className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-glow"
            asChild
          >
            <a href="mailto:rishikesh.codes@gmail.com">
              <Mail className="mr-2 h-5 w-5" />
              Get In Touch
            </a>
          </Button>
          <Button 
            size="lg" 
            variant="outline" 
            className="border-border hover:bg-secondary"
            asChild
          >
            <a href="https://www.linkedin.com/in/rishikesh-kumar-74aa5a231" target="_blank" rel="noopener noreferrer">
              <Linkedin className="mr-2 h-5 w-5" />
              LinkedIn
            </a>
          </Button>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 animate-slide-up" style={{ animationDelay: "0.2s" }}>
          <div className="p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-all">
            <h3 className="text-3xl font-bold text-primary mb-2">2+</h3>
            <p className="text-muted-foreground">Years Experience</p>
          </div>
          <div className="p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-all">
            <h3 className="text-3xl font-bold text-primary mb-2">10+</h3>
            <p className="text-muted-foreground">Technologies</p>
          </div>
          <div className="p-6 rounded-xl bg-card border border-border hover:border-primary/50 transition-all">
            <h3 className="text-3xl font-bold text-primary mb-2">ETL</h3>
            <p className="text-muted-foreground">Pipeline Expert</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
