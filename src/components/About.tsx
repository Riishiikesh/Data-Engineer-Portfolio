const About = () => {
  return (
    <section id="about" className="py-20 px-6 bg-secondary/30">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-8 text-center bg-gradient-primary bg-clip-text text-transparent">
          About Me
        </h2>
        <div className="bg-card border border-border rounded-2xl p-8 md:p-12 shadow-lg">
          <p className="text-lg text-foreground leading-relaxed mb-6">
            I am a detail-oriented and analytically driven Data Engineer currently pursuing a degree in Information Technology from <span className="text-primary font-semibold">Chandigarh University</span>. My expertise lies in transforming complex datasets into valuable insights through robust data pipelines, ETL frameworks, and data warehousing solutions.
          </p>
          <p className="text-lg text-foreground leading-relaxed mb-6">
            With a solid foundation in <span className="text-primary font-semibold">Python, SQL</span>, and data manipulation tools, I have hands-on experience in implementing data-centric projects, including machine learning-based fraud detection systems and scalable data processing pipelines. I am committed to utilizing data engineering techniques to drive data accuracy, streamline workflows, and deliver actionable business intelligence.
          </p>
          <p className="text-lg text-foreground leading-relaxed">
            In addition to my technical acumen, I value effective communication, teamwork, and adaptability, recognizing their importance in fostering productive collaboration across diverse teams. As I continue to advance in the field, I am eager to deepen my expertise in <span className="text-primary font-semibold">big data analytics, cloud computing</span>, and <span className="text-primary font-semibold">real-time data processing</span> to contribute meaningfully to data-driven decision-making processes.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
