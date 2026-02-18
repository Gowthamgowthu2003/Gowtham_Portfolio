import React from "react";

function SkillSection() {
  return (
    <section
      id="skills"
      className="min-h-screen px-6 py-20 flex items-center justify-center"
    >
      <div className="container max-w-6xl mx-auto">

        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-primary uppercase tracking-widest text-sm">
            Skills
          </p>
          <h2 className="text-4xl md:text-5xl font-bold mt-4">
            My Tech Stack
          </h2>
          <p className="text-foreground/60 mt-4">
            Technologies and tools I use to bring ideas to life
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-3 gap-8">

          {/* Programming Languages */}
          <SkillCard title="Programming Languages">
            {["Java (Core Java, Java 8)", "JavaScript", "Python", "C"].map((skill) => (
              <SkillBadge key={skill} text={skill} />
            ))}
          </SkillCard>

          {/* Backend */}
          <SkillCard title="Backend">
            {[
              "Spring Boot",
              "REST APIs",
              "JPA",
              "JDBC",
              "J2EE (JSP, Servlets)",
              "Microservices",
            ].map((skill) => (
              <SkillBadge key={skill} text={skill} />
            ))}
          </SkillCard>

          {/* Frontend */}
          <SkillCard title="Frontend">
            {["ReactJS", "HTML5", "CSS3"].map((skill) => (
              <SkillBadge key={skill} text={skill} />
            ))}
          </SkillCard>

          {/* Databases */}
          <SkillCard title="Databases">
            {["MySQL"].map((skill) => (
              <SkillBadge key={skill} text={skill} />
            ))}
          </SkillCard>

          {/* Tools */}
          <SkillCard title="Tools">
            {["Git", "GitHub", "Eclipse", "VS Code", "Swagger"].map(
              (skill) => (
                <SkillBadge key={skill} text={skill} />
              )
            )}
          </SkillCard>

          {/* Core Concepts */}
          <SkillCard title="Core Concepts">
            {[
              "OOP",
              "MVC Architecture",
              "Data Structures",
              "Algorithms",
              "Exception Handling",
            ].map((skill) => (
              <SkillBadge key={skill} text={skill} />
            ))}
          </SkillCard>

        </div>
      </div>
    </section>
  );
}

/* Reusable Skill Card */
const SkillCard = ({ title, children }) => {
  return (
    <div className="bg-background/60 backdrop-blur-md border border-white/10 rounded-2xl p-6 shadow-lg hover:shadow-primary/20 transition duration-300">
      <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
        <span className="w-2 h-2 bg-primary rounded-full"></span>
        {title}
      </h3>
      <div className="flex flex-wrap gap-3">
        {children}
      </div>
    </div>
  );
};

/* Skill Badge */
const SkillBadge = ({ text }) => {
  return (
    <span className="px-4 py-2 text-sm rounded-full bg-primary/10 text-primary border border-primary/20 hover:bg-primary/20 transition duration-200">
      {text}
    </span>
  );
};

export default SkillSection;
