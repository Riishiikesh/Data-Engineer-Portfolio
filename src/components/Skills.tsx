import { Database, Code2, Cloud, Workflow, FileCode, Brain } from "lucide-react";

const Skills = () => {
  const skillCategories = [
    {
      icon: Code2,
      title: "Programming",
      skills: ["Python", "SQL", "NumPy", "Pandas"]
    },
    {
      icon: Workflow,
      title: "ETL & Pipelines",
      skills: ["Apache Airflow", "ETL Design", "Data Validation", "Data Transformation"]
    },
    {
      icon: Database,
      title: "Databases",
      skills: ["PostgreSQL", "MySQL", "MongoDB", "Snowflake"]
    },
    {
      icon: Cloud,
      title: "Cloud Platforms",
      skills: ["AWS", "GCP", "Azure", "Cloud Storage"]
    },
    {
      icon: FileCode,
      title: "Big Data",
      skills: ["Apache Spark", "Hadoop", "Data Warehousing", "Query Optimization"]
    },
    {
      icon: Brain,
      title: "Additional",
      skills: ["Machine Learning Integration", "Data Analytics", "Real-time Processing", "API Development"]
    }
  ];

  return (
    <section id="skills" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center bg-gradient-primary bg-clip-text text-transparent">
          Technical Skills
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <div
                key={index}
                className="bg-card border border-border rounded-xl p-6 hover:border-primary/50 transition-all hover:shadow-glow group"
              >
                <div className="flex items-center mb-4">
                  <div className="p-3 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold ml-3">{category.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, skillIndex) => (
                    <span
                      key={skillIndex}
                      className="px-3 py-1 text-sm rounded-full bg-secondary text-foreground border border-border"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
