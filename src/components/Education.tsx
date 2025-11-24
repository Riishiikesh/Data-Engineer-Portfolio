import { GraduationCap } from "lucide-react";

const Education = () => {
  const education = [
    {
      institution: "Chandigarh University (CU)",
      degree: "Bachelor of Engineering - BE",
      field: "Computer Science",
      year: "Expected 2025",
      highlight: true
    },
    {
      institution: "Kendriya Vidyalaya Danapur Cantt, Patna",
      degree: "Intermediate",
      field: "Science (PCM)",
      year: "2019 - 2021"
    },
    {
      institution: "Kendriya Vidyalaya Danapur Cantt, Patna",
      degree: "Matriculation",
      field: "",
      year: "2019"
    }
  ];

  return (
    <section id="education" className="py-20 px-6">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center bg-gradient-primary bg-clip-text text-transparent">
          Education
        </h2>
        <div className="space-y-6">
          {education.map((edu, index) => (
            <div
              key={index}
              className={`bg-card border rounded-xl p-6 md:p-8 transition-all ${
                edu.highlight 
                  ? 'border-primary shadow-glow' 
                  : 'border-border hover:border-primary/50'
              }`}
            >
              <div className="flex items-start gap-4">
                <div className={`p-3 rounded-lg ${
                  edu.highlight ? 'bg-primary/20' : 'bg-secondary'
                }`}>
                  <GraduationCap className={`h-6 w-6 ${
                    edu.highlight ? 'text-primary' : 'text-muted-foreground'
                  }`} />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-foreground mb-1">
                    {edu.institution}
                  </h3>
                  <p className="text-lg text-primary font-semibold">
                    {edu.degree} {edu.field && `- ${edu.field}`}
                  </p>
                  <p className="text-sm text-muted-foreground mt-1">{edu.year}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
