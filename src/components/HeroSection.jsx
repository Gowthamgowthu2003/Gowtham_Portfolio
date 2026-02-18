import React from "react";
import { ArrowDown } from "lucide-react";

export const HeroSection = () => {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center px-6 text-center"
    >
      <div className="max-w-3xl mx-auto space-y-6">

        {/* Main Heading */}
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
          Hi, I'm{" "}
          <span className="text-primary">
            Gowtham D
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-lg md:text-xl text-foreground/70 leading-relaxed">
          Java Full Stack Developer with practical experience in building secure and
          scalable backend systems using Java, Spring Boot, JPA, and MySQL, and integrating
          them with ReactJS frontends. I focus on clean architecture, optimized queries,
          and performance-driven development.
        </p>

        {/* Button */}
        <div className="pt-4">
          <a
            href="#projects"
            className="px-6 py-3 rounded-full bg-primary text-primary-foreground font-medium hover:opacity-90 transition duration-300"
          >
            View My Work
          </a>
        </div>
      </div>

      {/* Scroll Down Arrow */}
      <a
        href="#about"
        className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-primary"
      >
        <ArrowDown size={28} />
      </a>
    </section>
  );
};
