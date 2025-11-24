import { Code2, Database, Cloud } from "lucide-react";

const Projects = () => {
  const projects = [
    {
      title: "Movie Recommendation System",
      description: "Developed an intelligent movie recommendation engine using collaborative filtering and machine learning algorithms to provide personalized movie suggestions based on user preferences and viewing history.",
      technologies: ["Python", "Pandas", "NumPy", "Scikit-learn", "Machine Learning", "Data Analysis"],
      highlights: [
        "Implemented collaborative filtering algorithms for personalized recommendations",
        "Processed and analyzed large datasets of movie ratings and user preferences",
        "Built data preprocessing pipelines for cleaning and transforming raw data",
        "Achieved high accuracy in recommendation predictions through model optimization"
      ],
      icon: Code2
    },
    {
      title: "AWS Kinesis to S3 Data Pipeline",
      description: "Architected and implemented a real-time data streaming pipeline using AWS Kinesis for ingesting, processing, and storing large volumes of data in S3 with automated long-term archiving strategies.",
      technologies: ["AWS Kinesis", "AWS S3", "Python", "AWS Lambda", "Data Streaming", "Cloud Architecture"],
      highlights: [
        "Designed scalable real-time data ingestion pipeline using AWS Kinesis streams",
        "Implemented automated data archiving and lifecycle policies for cost optimization",
        "Built Lambda functions for data transformation and processing",
        "Ensured data durability and availability through proper S3 bucket configurations"
      ],
      icon: Cloud
    }
  ];

  return (
    <section id="projects" className="py-20 px-6 bg-background">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center bg-gradient-primary bg-clip-text text-transparent">
          Featured Projects
        </h2>
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => {
            const Icon = project.icon;
            return (
              <div
                key={index}
                className="bg-card border border-border rounded-xl p-6 hover:border-primary/50 transition-all hover:shadow-glow"
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-foreground mb-2">{project.title}</h3>
                  </div>
                </div>
                
                <p className="text-muted-foreground mb-4">{project.description}</p>
                
                <div className="mb-4">
                  <h4 className="text-sm font-semibold text-primary mb-2">Key Highlights:</h4>
                  <ul className="space-y-1">
                    {project.highlights.map((highlight, i) => (
                      <li key={i} className="flex items-start text-sm text-foreground">
                        <span className="text-primary mr-2 mt-1">•</span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-border">
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;