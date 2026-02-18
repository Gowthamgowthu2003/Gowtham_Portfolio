import React from "react";
import { Mail, Phone, MapPin, Github, Linkedin, Send } from "lucide-react";

export const ContactSection = () => {
  return (
    <section
      id="contact"
      className="min-h-screen px-6 py-24 flex items-center justify-center"
    >
      <div className="container max-w-6xl mx-auto">

        {/* Section Heading */}
        <div className="text-center mb-16">
          <p className="text-primary uppercase tracking-widest text-sm">
            Contact
          </p>
          <h2 className="text-4xl md:text-5xl font-bold mt-4">
            Let’s Connect
          </h2>
          <p className="text-foreground/60 mt-4 max-w-2xl mx-auto">
            Have a project in mind? Let's discuss how we can work together.
          </p>
        </div>

        {/* Grid Layout */}
        <div className="grid md:grid-cols-2 gap-10">

          {/* Left Card - Contact Info */}
          <div className="bg-background/60 backdrop-blur-md border border-white/10 rounded-2xl p-8 shadow-lg">

            <h3 className="text-2xl font-semibold mb-8">
              Get in Touch
            </h3>

            <div className="space-y-6">

              {/* Email */}
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-primary/20">
                  <Mail className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-foreground/60">Email</p>
                  <p className="text-foreground">
                    gowthamd901@gmail.com
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-primary/20">
                  <Phone className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-foreground/60">Phone</p>
                  <p className="text-foreground">
                    +91 70197 65319
                  </p>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-primary/20">
                  <MapPin className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-foreground/60">Location</p>
                  <p className="text-foreground">
                    Bengaluru, India
                  </p>
                </div>
              </div>

            </div>

            {/* Divider */}
            <div className="border-t border-white/10 my-8"></div>

            {/* Social Links */}
            <div>
              <p className="text-sm text-foreground/60 mb-4">
                Connect on Social
              </p>

              <div className="flex gap-4">

                <a
                  href="https://github.com/Gowthamgowthu2003"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-primary/20 hover:bg-primary/30 transition"
                >
                  <Github className="h-5 w-5 text-primary" />
                </a>

                <a
                  href="https://www.linkedin.com/in/gowthamd901/"
                  target="_blank"
                  className="p-3 rounded-xl bg-primary/20 hover:bg-primary/30 transition"
                >
                  <Linkedin className="h-5 w-5 text-primary" />
                </a>

              </div>
            </div>
          </div>

          {/* Right Card - Contact Form */}
          <div className="bg-background/60 backdrop-blur-md border border-white/10 rounded-2xl p-8 shadow-lg">

            <h3 className="text-2xl font-semibold mb-8">
              Send a Message
            </h3>

            <form className="space-y-6">

              {/* Name */}
              <div>
                <label className="text-sm text-foreground/60">
                  Your Name
                </label>
                <input
                  type="text"
                  placeholder="John Doe"
                  className="w-full mt-2 px-4 py-3 rounded-xl bg-background border border-white/10 focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              {/* Email */}
              <div>
                <label className="text-sm text-foreground/60">
                Your Email
                </label>
                <input
                  type="email"
                  placeholder="john@example.com"
                  className="w-full mt-2 px-4 py-3 rounded-xl bg-background border border-white/10 focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              {/* Message */}
              <div>
                <label className="text-sm text-foreground/60">
                  Message
                </label>
                <textarea
                  rows="5"
                  placeholder="Tell me about your project..."
                  className="w-full mt-2 px-4 py-3 rounded-xl bg-background border border-white/10 focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-primary text-white hover:opacity-90 transition"
              >
                Send Message
                <Send size={18} />
              </button>

            </form>
          </div>

        </div>
      </div>
    </section>
  );
};
