import React from "react";
import { useState, useEffect } from "react";
import { ChevronDown, Github, Linkedin, Mail, ExternalLink, Menu, X } from "lucide-react";

export default function App() {
  const [activeSection, setActiveSection] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      // Update active section
      const sections = ["home", "about", "skills", "projects", "contact"];
      const current = sections.find((section) => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 150 && rect.bottom >= 150;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setMobileMenuOpen(false);
    }
  };

  const projects = [
    {
      number: "01",
      title: "Nexus Platform",
      year: "2024",
      type: "Enterprise SaaS",
      link: "#"
    },
    {
      number: "02",
      title: "Axiom Design System",
      year: "2024",
      type: "Component Library",
      link: "#"
    },
    {
      number: "03",
      title: "Pulse Mobile",
      year: "2023",
      type: "Mobile Application",
      link: "#"
    },
    {
      number: "04",
      title: "Quantum Analytics",
      year: "2023",
      type: "Data Visualization",
      link: "#"
    }
  ];

  const skills = [
    { 
      category: "Frontend", 
      items: ["React", "Next.js", "Vue.js", "GSAP", "Framer", "Figma"] 
    },
    { 
      category: "Backend", 
      items: ["RESTful API design", "Algorithmic Thinking", "Database optimization", "System architecture", "Penetration testing", "Blockchain"] 
    },
    { 
      category: "Tools", 
      items: ["Laravel", "Kubernetes", "Docker & CI/CD", "Git Version Control", "AWS"] 
    },
    { 
      category: "Practices", 
      items: ["Critical Thinking", "Public Relations", "Scalable system design", "Digital transformation", "Cross-functional teams"] 
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white antialiased">
      {/* Fixed Navigation - Mobile optimized */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-black/95 backdrop-blur-sm border-b border-[#1a1a1a]" : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <button
              onClick={() => scrollToSection("home")}
              className="text-white hover:text-[#E63946] transition-colors duration-200 z-50"
              style={{ fontSize: "1.125rem", fontWeight: 700, letterSpacing: "0.05em" }}
              aria-label="Go to home"
            >
              OI
            </button>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              {["home", "about", "skills", "projects", "contact"].map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className={`relative transition-colors duration-200 ${
                    activeSection === section ? "text-white" : "text-[#666666] hover:text-white"
                  }`}
                  style={{ fontSize: "0.75rem", fontWeight: 500, letterSpacing: "0.1em", textTransform: "uppercase" }}
                >
                  {section}
                  {activeSection === section && (
                    <span className="absolute -bottom-2 left-0 right-0 h-px bg-[#E63946]"></span>
                  )}
                </button>
              ))}
            </div>

            {/* Desktop Social Links */}
            <div className="hidden md:flex items-center gap-8">
              <a
                href="https://github.com/OmiIam"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#666666] hover:text-[#E63946] transition-colors duration-200 p-2"
                aria-label="GitHub Profile"
              >
                <Github size={20} />
              </a>
              <a
                href="https://www.linkedin.com/in/godson-igoniwari/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#666666] hover:text-[#E63946] transition-colors duration-200 p-2"
                aria-label="LinkedIn Profile"
              >
                <Linkedin size={20} />
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-white hover:text-[#E63946] transition-colors duration-200 p-2 z-50"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden fixed inset-0 top-16 bg-black/98 backdrop-blur-sm z-40">
            <div className="flex flex-col items-center justify-center h-full gap-8 px-8">
              {["home", "about", "skills", "projects", "contact"].map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className={`relative transition-colors duration-200 ${
                    activeSection === section ? "text-white" : "text-[#666666] hover:text-white"
                  }`}
                  style={{ fontSize: "1.25rem", fontWeight: 500, letterSpacing: "0.1em", textTransform: "uppercase" }}
                >
                  {section}
                  {activeSection === section && (
                    <span className="absolute -bottom-1 left-0 right-0 h-px bg-[#E63946]"></span>
                  )}
                </button>
              ))}
              
              {/* Mobile Social Links */}
              <div className="flex items-center gap-8 mt-8 pt-8 border-t border-[#1a1a1a]">
                <a
                  href="https://github.com/OmiIam"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#666666] hover:text-[#E63946] transition-colors duration-200 p-2"
                  aria-label="GitHub Profile"
                >
                  <Github size={24} />
                </a>
                <a
                  href="https://www.linkedin.com/in/godson-igoniwari/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#666666] hover:text-[#E63946] transition-colors duration-200 p-2"
                  aria-label="LinkedIn Profile"
                >
                  <Linkedin size={24} />
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section - Mobile optimized */}
      <section
        id="home"
        className="min-h-screen flex items-center justify-center px-6 sm:px-8 relative overflow-hidden"
        style={{ paddingTop: "120px", paddingBottom: "80px" }}
      >
        {/* Grid Background - Hidden on small mobile for performance */}
        <div className="hidden sm:block absolute inset-0 pointer-events-none opacity-20">
          <div className="max-w-7xl h-full mx-auto grid grid-cols-12 gap-4 sm:gap-8">
            {[...Array(12)].map((_, i) => (
              <div
                key={i}
                className="border-l border-[#1a1a1a] h-full"
              ></div>
            ))}
          </div>
        </div>

        <div className="max-w-7xl w-full mx-auto relative z-10">
          <div className="grid grid-cols-12 gap-4 sm:gap-8">
            {/* Main content - Full width on mobile, 10 columns on desktop */}
            <div className="col-span-12 lg:col-span-10 space-y-12 sm:space-y-16">
              {/* Eyebrow */}
              <div className="flex items-center gap-4">
                <div className="w-12 sm:w-16 h-px bg-[#E63946]"></div>
                <span
                  className="text-[#E63946]"
                  style={{ fontSize: "0.625rem", fontWeight: 600, letterSpacing: "0.2em" }}
                >
                  SOFTWARE DEVELOPER / DESIGNER
                </span>
              </div>

              {/* Main Heading */}
              <div className="space-y-8 sm:space-y-8">
                <div className="space-y-2">
                  <h1
                    className="leading-none tracking-tight"
                    style={{ fontSize: "clamp(3.5rem, 16vw, 10rem)", fontWeight: 800 }}
                  >
                    OMI
                  </h1>
                  <h1
                    className="leading-none tracking-tight"
                    style={{ fontSize: "clamp(3.5rem, 16vw, 10rem)", fontWeight: 800 }}
                  >
                    IGONIWARI
                  </h1>
                </div>

                {/* Tagline */}
                <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                  <div className="h-1 w-24 sm:w-32 bg-[#E63946] flex-shrink-0"></div>
                  <p
                    className="text-[#CCCCCC] max-w-xl"
                    style={{ fontSize: "1rem", fontWeight: 400, lineHeight: "1.65" }}
                  >
                    Crafting exceptional digital experiences with precision, purpose, and a relentless focus on user-centered design.
                  </p>
                </div>
              </div>

              {/* Key Info Grid - Single column on mobile for better readability */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-6 sm:gap-8">
                <div className="sm:col-span-1 md:col-span-3 space-y-2">
                  <div
                    className="text-[#666666]"
                    style={{ fontSize: "0.625rem", fontWeight: 500, letterSpacing: "0.15em" }}
                  >
                    LOCATION
                  </div>
                  <div
                    className="text-white"
                    style={{ fontSize: "1rem", fontWeight: 500 }}
                  >
                    Global • Remote
                  </div>
                </div>

                <div className="sm:col-span-1 md:col-span-3 space-y-2">
                  <div
                    className="text-[#666666]"
                    style={{ fontSize: "0.625rem", fontWeight: 500, letterSpacing: "0.15em" }}
                  >
                    EXPERIENCE
                  </div>
                  <div
                    className="text-white"
                    style={{ fontSize: "1rem", fontWeight: 500 }}
                  >
                    5+ Years
                  </div>
                </div>

                <div className="sm:col-span-1 md:col-span-3 space-y-2">
                  <div
                    className="text-[#666666]"
                    style={{ fontSize: "0.625rem", fontWeight: 500, letterSpacing: "0.15em" }}
                  >
                    STATUS
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-[#E63946] rounded-full"></span>
                    <span
                      className="text-white"
                      style={{ fontSize: "1rem", fontWeight: 500 }}
                    >
                      Available
                    </span>
                  </div>
                </div>

                <div className="sm:col-span-1 md:col-span-3 space-y-2">
                  <div
                    className="text-[#666666]"
                    style={{ fontSize: "0.625rem", fontWeight: 500, letterSpacing: "0.15em" }}
                  >
                    FOCUS
                  </div>
                  <div
                    className="text-white"
                    style={{ fontSize: "1rem", fontWeight: 500 }}
                  >
                    Web Applications
                  </div>
                </div>
              </div>

              {/* CTA - Stack on mobile */}
              <div className="flex flex-col sm:flex-row flex-wrap gap-4">
                <button
                  onClick={() => scrollToSection("projects")}
                  className="group px-12 py-5 bg-[#E63946] text-white transition-all duration-300 hover:bg-white hover:text-black focus:outline-none focus:ring-2 focus:ring-[#E63946] focus:ring-offset-2 focus:ring-offset-black w-full sm:w-auto"
                  style={{ fontWeight: 700, fontSize: "0.6875rem", letterSpacing: "0.15em" }}
                >
                  <span className="flex items-center justify-center gap-3">
                    VIEW WORK
                    <ExternalLink size={14} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
                  </span>
                </button>

                <button
                  onClick={() => scrollToSection("contact")}
                  className="px-12 py-5 bg-transparent text-white border-2 border-white transition-all duration-300 hover:bg-white hover:text-black focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-black w-full sm:w-auto"
                  style={{ fontWeight: 700, fontSize: "0.6875rem", letterSpacing: "0.15em" }}
                >
                  GET IN TOUCH
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <button
          onClick={() => scrollToSection("about")}
          className="hidden sm:flex absolute bottom-8 left-1/2 -translate-x-1/2 flex-col items-center gap-2 text-[#666666] hover:text-white transition-colors duration-300 group"
        >
          <span style={{ fontSize: "0.625rem", fontWeight: 400, letterSpacing: "0.15em" }}>SCROLL</span>
          <ChevronDown size={16} className="animate-bounce" />
        </button>
      </section>

      {/* About Section - Mobile optimized */}
      <section 
        id="about" 
        className="min-h-screen flex items-center px-4 sm:px-8 border-t border-[#1a1a1a]"
        style={{ paddingTop: "64px", paddingBottom: "64px" }}
      >
        <div className="max-w-7xl w-full mx-auto">
          <div className="grid grid-cols-12 gap-4 sm:gap-8">
            {/* Section Label */}
            <div className="col-span-12" style={{ marginBottom: "32px" }}>
              <div className="flex items-center gap-4 sm:gap-8">
                <span
                  className="text-[#E63946]"
                  style={{ fontSize: "clamp(3rem, 12vw, 6rem)", fontWeight: 800, lineHeight: 1 }}
                >
                  02
                </span>
                <div>
                  <div
                    className="text-[#666666] mb-2"
                    style={{ fontSize: "0.625rem", fontWeight: 500, letterSpacing: "0.15em" }}
                  >
                    ABOUT ME
                  </div>
                  <div className="w-8 sm:w-16 h-px bg-[#E63946]"></div>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="col-span-12 lg:col-span-10">
              <div className="space-y-8 sm:space-y-16">
                {/* Main Content */}
                <div className="space-y-4 sm:space-y-8">
                  <h2
                    className="text-white max-w-4xl"
                    style={{
                      fontSize: "clamp(1.5rem, 5vw, 2.5rem)",
                      fontWeight: 700,
                      lineHeight: "1.3",
                      letterSpacing: "-0.01em"
                    }}
                  >
                    I design and build digital products that marry form with function,
                    creating experiences that are both visually striking and technically excellent.
                  </h2>

                  <div className="grid sm:grid-cols-2 gap-4 sm:gap-8 max-w-4xl">
                    <p
                      className="text-[#CCCCCC]"
                      style={{ fontSize: "0.9375rem", fontWeight: 400, lineHeight: "1.7" }}
                    >
                      With over 5 years of experience in software development and design,
                      I specialize in building scalable web applications, design systems,
                      and user interfaces that prioritize accessibility and performance.
                    </p>

                    <p
                      className="text-[#CCCCCC]"
                      style={{ fontSize: "0.9375rem", fontWeight: 400, lineHeight: "1.7" }}
                    >
                      My approach combines technical expertise with a keen eye for design,
                      ensuring every project achieves both business goals and delivers
                      exceptional user experiences.
                    </p>
                  </div>
                </div>

                {/* Stats - Responsive grid */}
                <div className="grid grid-cols-2 sm:grid-cols-12 gap-4 sm:gap-8 pt-4 sm:pt-8 border-t border-[#1a1a1a]">
                  {[
                    { value: "5+", label: "Years Experience" },
                    { value: "50+", label: "Projects Delivered" },
                    { value: "12+", label: "Happy Clients" },
                    { value: "100%", label: "Commitment" }
                  ].map((stat, index) => (
                    <div key={index} className="col-span-1 sm:col-span-6 md:col-span-3 space-y-2">
                      <div
                        className="text-[#E63946]"
                        style={{ fontSize: "clamp(2rem, 8vw, 3rem)", fontWeight: 800, lineHeight: 1 }}
                      >
                        {stat.value}
                      </div>
                      <div
                        className="text-[#666666]"
                        style={{ fontSize: "0.75rem", fontWeight: 400, letterSpacing: "0.05em" }}
                      >
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section - Mobile optimized */}
      <section 
        id="skills" 
        className="min-h-screen flex items-center px-4 sm:px-8 border-t border-[#1a1a1a]"
        style={{ paddingTop: "64px", paddingBottom: "64px" }}
      >
        <div className="max-w-7xl w-full mx-auto">
          <div className="grid grid-cols-12 gap-4 sm:gap-8">
            {/* Section Label */}
            <div className="col-span-12" style={{ marginBottom: "32px" }}>
              <div className="flex items-center gap-4 sm:gap-8">
                <span
                  className="text-[#E63946]"
                  style={{ fontSize: "clamp(3rem, 12vw, 6rem)", fontWeight: 800, lineHeight: 1 }}
                >
                  03
                </span>
                <div>
                  <div
                    className="text-[#666666] mb-2"
                    style={{ fontSize: "0.625rem", fontWeight: 500, letterSpacing: "0.15em" }}
                  >
                    SKILLS & EXPERTISE
                  </div>
                  <div className="w-8 sm:w-16 h-px bg-[#E63946]"></div>
                </div>
              </div>
            </div>

            {/* Skills Grid - Stack on mobile */}
            <div className="col-span-12 lg:col-span-10">
              <div className="grid sm:grid-cols-2 gap-4 sm:gap-8">
                {skills.map((skillGroup, index) => (
                  <div
                    key={index}
                    className="border border-[#1a1a1a] p-4 sm:p-8 hover:border-[#E63946] transition-colors duration-300"
                  >
                    <h3
                      className="text-white mb-4 sm:mb-8"
                      style={{ fontSize: "1.125rem", fontWeight: 700, letterSpacing: "0.025em" }}
                    >
                      {skillGroup.category}
                    </h3>

                    <div className="flex flex-wrap gap-2">
                      {skillGroup.items.map((skill, idx) => (
                        <span
                          key={idx}
                          className="px-3 sm:px-4 py-2 bg-[#0d0d0d] text-[#CCCCCC] border border-[#1a1a1a] hover:border-[#E63946] hover:text-white transition-all duration-300"
                          style={{ fontSize: "0.75rem", fontWeight: 500 }}
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section - Mobile optimized */}
      <section 
        id="projects" 
        className="min-h-screen flex items-center px-4 sm:px-8 border-t border-[#1a1a1a]"
        style={{ paddingTop: "64px", paddingBottom: "64px" }}
      >
        <div className="max-w-7xl w-full mx-auto">
          <div className="grid grid-cols-12 gap-4 sm:gap-8">
            {/* Section Label */}
            <div className="col-span-12" style={{ marginBottom: "32px" }}>
              <div className="flex items-center gap-4 sm:gap-8">
                <span
                  className="text-[#E63946]"
                  style={{ fontSize: "clamp(3rem, 12vw, 6rem)", fontWeight: 800, lineHeight: 1 }}
                >
                  04
                </span>
                <div>
                  <div
                    className="text-[#666666] mb-2"
                    style={{ fontSize: "0.625rem", fontWeight: 500, letterSpacing: "0.15em" }}
                  >
                    SELECTED WORKS
                  </div>
                  <div className="w-8 sm:w-16 h-px bg-[#E63946]"></div>
                </div>
              </div>
            </div>

            {/* Projects List - Mobile responsive */}
            <div className="col-span-12 lg:col-span-10">
              <div className="space-y-0">
                {projects.map((project, index) => (
                  <a
                    key={index}
                    href={project.link}
                    className="group block border-t border-[#1a1a1a] last:border-b hover:border-[#E63946] transition-colors duration-300"
                  >
                    {/* Desktop Layout */}
                    <div className="hidden md:grid grid-cols-12 gap-8 py-8 items-center">
                      <div className="col-span-1">
                        <span
                          className="text-[#666666] group-hover:text-[#E63946] transition-colors duration-300"
                          style={{ fontSize: "1.5rem", fontWeight: 800, lineHeight: 1 }}
                        >
                          {project.number}
                        </span>
                      </div>

                      <div className="col-span-6">
                        <h3
                          className="text-white group-hover:text-[#E63946] transition-colors duration-300"
                          style={{ fontSize: "1.5rem", fontWeight: 700, lineHeight: 1.2 }}
                        >
                          {project.title}
                        </h3>
                      </div>

                      <div className="col-span-3">
                        <span
                          className="text-[#666666]"
                          style={{ fontSize: "0.875rem", fontWeight: 400, letterSpacing: "0.025em" }}
                        >
                          {project.type}
                        </span>
                      </div>

                      <div className="col-span-1">
                        <span
                          className="text-[#666666]"
                          style={{ fontSize: "0.875rem", fontWeight: 400 }}
                        >
                          {project.year}
                        </span>
                      </div>

                      <div className="col-span-1 flex justify-end">
                        <ExternalLink 
                          size={16} 
                          className="text-[#666666] group-hover:text-[#E63946] group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300" 
                        />
                      </div>
                    </div>

                    {/* Mobile Layout - Stacked */}
                    <div className="md:hidden py-6 space-y-3">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-start gap-3">
                          <span
                            className="text-[#666666] group-hover:text-[#E63946] transition-colors duration-300"
                            style={{ fontSize: "1.25rem", fontWeight: 800, lineHeight: 1 }}
                          >
                            {project.number}
                          </span>
                          <div>
                            <h3
                              className="text-white group-hover:text-[#E63946] transition-colors duration-300 mb-2"
                              style={{ fontSize: "1.125rem", fontWeight: 700, lineHeight: 1.2 }}
                            >
                              {project.title}
                            </h3>
                            <div className="flex items-center gap-2 text-[#666666]">
                              <span style={{ fontSize: "0.8125rem", fontWeight: 400 }}>{project.type}</span>
                              <span>•</span>
                              <span style={{ fontSize: "0.8125rem", fontWeight: 400 }}>{project.year}</span>
                            </div>
                          </div>
                        </div>
                        <ExternalLink 
                          size={16} 
                          className="text-[#666666] group-hover:text-[#E63946] transition-all duration-300 flex-shrink-0" 
                        />
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section - Mobile optimized */}
      <section 
        id="contact" 
        className="min-h-screen flex items-center px-4 sm:px-8 border-t border-[#1a1a1a]"
        style={{ paddingTop: "64px", paddingBottom: "64px" }}
      >
        <div className="max-w-7xl w-full mx-auto">
          <div className="grid grid-cols-12 gap-4 sm:gap-8">
            {/* Section Label */}
            <div className="col-span-12" style={{ marginBottom: "32px" }}>
              <div className="flex items-center gap-4 sm:gap-8">
                <span
                  className="text-[#E63946]"
                  style={{ fontSize: "clamp(3rem, 12vw, 6rem)", fontWeight: 800, lineHeight: 1 }}
                >
                  05
                </span>
                <div>
                  <div
                    className="text-[#666666] mb-2"
                    style={{ fontSize: "0.625rem", fontWeight: 500, letterSpacing: "0.15em" }}
                  >
                    GET IN TOUCH
                  </div>
                  <div className="w-8 sm:w-16 h-px bg-[#E63946]"></div>
                </div>
              </div>
            </div>

            {/* Contact Content */}
            <div className="col-span-12 lg:col-span-10">
              <div className="grid md:grid-cols-2 gap-8 sm:gap-16">
                {/* CTA */}
                <div className="space-y-4 sm:space-y-8">
                  <h2
                    className="text-white"
                    style={{ fontSize: "clamp(2rem, 6vw, 3.5rem)", fontWeight: 700, lineHeight: "1.2", fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif' }}
                  >
                    Let's create something exceptional together.
                  </h2>

                  <p
                    className="text-[#CCCCCC] max-w-md"
                    style={{ fontSize: "0.9375rem", fontWeight: 400, lineHeight: "1.7", fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif' }}
                  >
                    I'm currently available for freelance work and new opportunities.
                    Whether you have a project in mind or just want to connect, I'd love to hear from you.
                  </p>

                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-[#E63946] rounded-full"></div>
                    <span
                      className="text-white"
                      style={{ fontSize: "0.875rem", fontWeight: 600, letterSpacing: "0.05em", fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif' }}
                    >
                      AVAILABLE FOR WORK
                    </span>
                  </div>
                </div>

                {/* Contact Methods */}
                <div className="space-y-4 sm:space-y-8">
                  <a
                    href="mailto:contact@omiigoniwari.com"
                    className="group block border border-[#1a1a1a] p-6 sm:p-8 hover:border-[#E63946] transition-colors duration-300"
                  >
                    <div className="flex items-start justify-between mb-4 sm:mb-8">
                      <Mail className="text-[#E63946]" size={20} />
                      <ExternalLink className="text-[#666666] group-hover:text-[#E63946] transition-colors duration-300" size={16} />
                    </div>
                    <div
                      className="text-[#666666] mb-2"
                      style={{ fontSize: "0.75rem", fontWeight: 500, letterSpacing: "0.1em" }}
                    >
                      EMAIL
                    </div>
                    <div
                      className="text-white group-hover:text-[#E63946] transition-colors duration-300 break-all"
                      style={{ fontSize: "1rem", fontWeight: 600 }}
                    >
                      contact@omiigoniwari.com
                    </div>
                  </a>

                  <a
                    href="https://www.linkedin.com/in/godson-igoniwari/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block border border-[#1a1a1a] p-6 sm:p-8 hover:border-[#E63946] transition-colors duration-300"
                  >
                    <div className="flex items-start justify-between mb-4 sm:mb-8">
                      <Linkedin className="text-[#E63946]" size={20} />
                      <ExternalLink className="text-[#666666] group-hover:text-[#E63946] transition-colors duration-300" size={16} />
                    </div>
                    <div
                      className="text-[#666666] mb-2"
                      style={{ fontSize: "0.75rem", fontWeight: 500, letterSpacing: "0.1em" }}
                    >
                      LINKEDIN
                    </div>
                    <div
                      className="text-white group-hover:text-[#E63946] transition-colors duration-300 break-all"
                      style={{ fontSize: "1rem", fontWeight: 600 }}
                    >
                      linkedin.com/in/godson-igoniwari
                    </div>
                  </a>

                  <a
                    href="https://github.com/OmiIam"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block border border-[#1a1a1a] p-6 sm:p-8 hover:border-[#E63946] transition-colors duration-300"
                  >
                    <div className="flex items-start justify-between mb-4 sm:mb-8">
                      <Github className="text-[#E63946]" size={20} />
                      <ExternalLink className="text-[#666666] group-hover:text-[#E63946] transition-colors duration-300" size={16} />
                    </div>
                    <div
                      className="text-[#666666] mb-2"
                      style={{ fontSize: "0.75rem", fontWeight: 500, letterSpacing: "0.1em" }}
                    >
                      GITHUB
                    </div>
                    <div
                      className="text-white group-hover:text-[#E63946] transition-colors duration-300 break-all"
                      style={{ fontSize: "1rem", fontWeight: 600 }}
                    >
                      github.com/OmiIam
                    </div>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer - Mobile optimized */}
      <footer className="border-t border-[#1a1a1a] px-4 sm:px-8" style={{ paddingTop: "32px", paddingBottom: "32px" }}>
        <div className="max-w-7xl w-full mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 sm:gap-8">
            <p
              className="text-[#666666] text-center md:text-left"
              style={{ fontSize: "0.8125rem", fontWeight: 400, letterSpacing: "0.025em" }}
            >
              © 2025 Omi Igoniwari. Designed & built with precision.
            </p>

            <div className="flex items-center gap-4 sm:gap-8">
              <a
                href="https://github.com/OmiIam"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#666666] hover:text-[#E63946] transition-colors duration-200"
                style={{ fontSize: "0.8125rem", fontWeight: 500 }}
              >
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/godson-igoniwari/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#666666] hover:text-[#E63946] transition-colors duration-200"
                style={{ fontSize: "0.8125rem", fontWeight: 500 }}
              >
                LinkedIn
              </a>
              <a
                href="mailto:contact@omiigoniwari.com"
                className="text-[#666666] hover:text-[#E63946] transition-colors duration-200"
                style={{ fontSize: "0.8125rem", fontWeight: 500 }}
              >
                Email
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}