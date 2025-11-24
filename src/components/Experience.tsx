import { Briefcase, Calendar } from "lucide-react";

const Experience = () => {
  const experiences = [
    {
      company: "Linkzie Technologies Pvt Ltd",
      role: "Intern - Python Data Engineer",
      period: "February 2025 - Present",
      location: "Bengaluru, Karnataka, India",
      description: [
        "Developed and optimized ETL (Extract, Transform, Load) pipelines for processing large datasets",
        "Worked with databases such as PostgreSQL, MySQL, or MongoDB to manage and query structured and unstructured data",
        "Implemented data cleaning, transformation, and validation processes using Python (Pandas, NumPy)",
        "Assisted in building and maintaining scalable data workflows using Apache Airflow",
        "Collaborated with data scientists and analysts to provide high-quality, well-structured datasets for analytics and machine learning models",
        "Worked with cloud platforms (AWS, GCP, or Azure) for data storage and processing",
        "Gained hands-on experience with big data technologies like Spark or Hadoop",
        "Optimized queries and scripts to improve data pipeline performance"
      ],
      skills: "Python, SQL, ETL, Pandas, Apache Airflow, Cloud Services (AWS/GCP/Azure), Data Warehousing, Big Data Processing"
    },
    {
      company: "Freelance",
      role: "Android Developer",
      period: "January 2022 - May 2024",
      location: "India",
      description: [
        "Developed and maintained Android applications for various clients",
        "Implemented user-friendly interfaces and enhanced user experience",
        "Collaborated with clients to understand requirements and deliver solutions"
      ]
    }
  ];

  return (
    <section id="experience" className="py-20 px-6 bg-secondary/30">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center bg-gradient-primary bg-clip-text text-transparent">
          Professional Experience
        </h2>
        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="bg-card border border-border rounded-xl p-6 md:p-8 hover:border-primary/50 transition-all hover:shadow-glow"
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-primary mb-2">{exp.role}</h3>
                  <p className="text-xl font-semibold text-foreground">{exp.company}</p>
                </div>
                <div className="flex flex-col items-start md:items-end mt-2 md:mt-0">
                  <div className="flex items-center text-muted-foreground mb-1">
                    <Calendar className="h-4 w-4 mr-2" />
                    <span>{exp.period}</span>
                  </div>
                  <p className="text-sm text-muted-foreground">{exp.location}</p>
                </div>
              </div>
              
              <ul className="space-y-2 mb-4">
                {exp.description.map((item, i) => (
                  <li key={i} className="flex items-start text-foreground">
                    <span className="text-primary mr-2 mt-1">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {exp.skills && (
                <div className="mt-4 pt-4 border-t border-border">
                  <p className="text-sm text-muted-foreground">
                    <span className="font-semibold text-primary">Key Skills: </span>
                    {exp.skills}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
