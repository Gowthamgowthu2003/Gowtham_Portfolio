import React from "react";
import { ArrowRight } from "lucide-react";

const projects = [
  {
    title: "E-Commerce Microservices Platform",
    description:
      "Scalable backend with multiple microservices including authentication, users, products, orders, and payments.",
    tech: ["Java", "Spring Boot", "Microservices", "REST APIs", "MySQL"],
    gradient: "from-blue-900/70 to-cyan-900/60",
  },
  {
    title: "Blog Application",
    description:
      "Full stack blog management system with secure backend services, user authentication, and content management.",
    tech: ["Java", "Spring Boot", "ReactJS", "MySQL"],
    gradient: "from-purple-900/70 to-indigo-900/60",
  },
  {
    title: "PetHub – Pet Product Platform",
    description:
      "Product management system with category filtering, session handling, and intuitive user interface.",
    tech: ["Java", "JSP", "Servlets", "MySQL"],
    gradient: "from-amber-900/70 to-orange-900/60",
  },
];

function ProjectSection() {
  return (
    <section
      id="projects"
      className="min-h-screen px-6 py-20 flex items-center justify-center"
    >
      <div className="container max-w-6xl mx-auto">

        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold">
            Featured Work
          </h2>
          <p className="text-foreground/60 mt-4">
            Real-world projects showcasing my development skills
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-3 gap-8">

          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-background/60 border border-white/10 rounded-2xl overflow-hidden shadow-lg hover:shadow-primary/20 transition duration-300 hover:-translate-y-2"
            >
              {/* Gradient Top */}
              <div
                className={`h-40 bg-gradient-to-br ${project.gradient} flex items-center justify-center`}
              >
                <div className="w-24 h-16 bg-background/40 rounded-xl flex flex-col justify-center items-center gap-2 backdrop-blur-md">
                  <div className="flex gap-1">
                    <span className="w-2 h-2 bg-red-400 rounded-full"></span>
                    <span className="w-2 h-2 bg-yellow-400 rounded-full"></span>
                    <span className="w-2 h-2 bg-green-400 rounded-full"></span>
                  </div>
                  <div className="w-12 h-1 bg-primary/40 rounded"></div>
                  <div className="w-8 h-1 bg-primary/30 rounded"></div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-lg font-semibold mb-3">
                  {project.title}
                </h3>

                <p className="text-foreground/70 text-sm mb-4">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 text-xs rounded-full bg-primary/10 text-primary border border-primary/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}

        </div>

        {/* GitHub Button */}
        <div className="text-center mt-12">
          <a
            href="https://github.com/Gowthamgowthu2003"
            target="_blank"
            rel="noopener noreferrer"
            className="cosmic-button w-fit flex items-center mx-auto gap-2 px-6 py-3 rounded-full bg-primary text-white hover:opacity-90 transition duration-300"
          >
            Check My GitHub
            <ArrowRight size={16} />
          </a>
        </div>

      </div>
    </section>
  );
}

export default ProjectSection;
