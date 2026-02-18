import { Github, Linkedin, Mail, ArrowUp } from "lucide-react";

const Footer = () => {
  return (
    <footer className="py-10 px-4 bg-card border-t border-border mt-12 relative">
      
      <div className="max-w-6xl mx-auto text-center space-y-6">

        {/* Copyright */}
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} Gowtham D. Built with{" "}
          <span className="text-primary">💙</span>
        </p>

        {/* Social Icons */}
        <div className="flex justify-center gap-6">
          {/* GitHub */}
          <a
            href="https://github.com/Gowthamgowthu2003"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary transition-colors hover:scale-110 duration-300"
          >
            <Github size={20} />
          </a>

          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/in/gowthamd901/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary transition-colors hover:scale-110 duration-300"
          >
            <Linkedin size={20} />
          </a>

          {/* Gmail */}
          <a
            href="mailto:gowthamd901@gmail.com"
            className="text-muted-foreground hover:text-primary transition-colors hover:scale-110 duration-300"
          >
            <Mail size={20} />
          </a>
        </div>
      </div>

      {/* Scroll To Top Button */}
      <a
        href="#hero"
        className="absolute right-6 bottom-6 p-3 rounded-full bg-primary/10 hover:bg-primary/20 text-primary transition-all duration-300 hover:scale-110"
      >
        <ArrowUp size={18} />
      </a>

    </footer>
  );
};

export default Footer;
