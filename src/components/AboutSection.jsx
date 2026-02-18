import React from "react";
import { User, GraduationCap } from "lucide-react";

export const AboutSection = () => {
  return (
    <section
      id="about"
      className="min-h-screen px-6 py-20 flex items-center justify-center"
    >
      <div className="container max-w-6xl mx-auto">

        {/* Section Title */}
        <div className="text-center mb-16">
          <p className="text-primary uppercase tracking-widest text-sm">
            About Me
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10">

          {/* Professional Summary Card */}
          <div className="bg-card border border-border rounded-2xl p-8 shadow-lg hover:shadow-primary/20 transition-all duration-300">

            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 rounded-xl bg-primary/20">
                <User className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-2xl font-semibold text-foreground">
                Professional Summary
              </h3>
            </div>

            <p className="text-foreground/70 leading-relaxed mb-4">
              I am a results-driven Java Full Stack Developer with hands-on
              experience in building scalable and high-performance web
              applications using Java, Spring Boot, ReactJS, and MySQL.
            </p>

            <p className="text-foreground/70 leading-relaxed">
              I specialize in designing clean backend architectures,
              developing secure REST APIs, and integrating them with
              responsive frontend applications to deliver complete
              end-to-end solutions.
            </p>
          </div>

          {/* Education Card */}
          <div className="bg-card border border-border rounded-2xl p-8 shadow-lg hover:shadow-primary/20 transition-all duration-300">

            <div className="flex items-center gap-4 mb-10">
              <div className="p-3 rounded-xl bg-primary/20">
                <GraduationCap className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-2xl font-semibold text-foreground">
                Education
              </h3>
            </div>

            <div className="space-y-12">

              <div>
                <h4 className="text-lg font-semibold text-foreground">
                  B.E. in Computer Science and Engineering
                </h4>

                <p className="text-foreground/70 mt-2">
                  Vivekananda Institute of Technology, Bengaluru
                </p>

                <div className="mt-4">
                  <span className="text-primary font-medium">
                    2021 – 2025
                  </span>

                  <span className="ml-4 bg-primary/20 text-primary text-sm px-4 py-1 rounded-full">
                    CGPA: 8.54
                  </span>
                </div>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-foreground">
                  Pre-University Course (PCMB)
                </h4>

                <p className="text-foreground/70 mt-2">
                  BGS Pre-University College, BG Nagar
                </p>

                <div className="mt-4">
                  <span className="text-primary font-medium">
                    2021
                  </span>

                  <span className="ml-4 bg-primary/20 text-primary text-sm px-4 py-1 rounded-full">
                    Percentage: 88.6%
                  </span>
                </div>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-foreground">
                  Secondary Education (SSLC)
                </h4>

                <p className="text-foreground/70 mt-2">
                  SSVP High School
                </p>

                <div className="mt-4">
                  <span className="text-primary font-medium">
                    2019
                  </span>

                  <span className="ml-4 bg-primary/20 text-primary text-sm px-4 py-1 rounded-full">
                    Percentage: 85.6%
                  </span>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
