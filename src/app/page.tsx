import Link from "next/link";
import Navbar from "./components/Navbar";

export default function Home() {
  const projects = [
    {
      title: "Campaign Project Management – Hidden Impact",
      description: "Responsible for managing administrative and coordination aspects of a social awareness campaign, including participant data management, monitoring project timelines, and ensuring all activities run according to the established schedule.",
      years: "2026 - Present",
      contributions: ["Managed participant databases and campaign documentation in a structured manner", "Monitored campaign progress to ensure alignment with project timelines and targets", "Facilitated communication between participants and project teams", "Prepared campaign announcements, reports, certificates, and other administrative documents", "Tracked participant compliance with campaign requirements and guidelines", "Supported scheduling and organization of project records and activities"],
    },
    {
      title: "Business Feasibility Study: Surya Abadi Laundry",
      description: "Conducted a comprehensive feasibility study on Surya Abadi Laundry, a laundry service business in Jakarta. The project evaluated the business’s viability and sustainability through marketing, operational, managerial, technological, and environmental perspectives.",
      years: "2025",
      contributions: ["Conducted field observations and interviews with the business owner", "Analyzed market segmentation, targeting, and positioning (STP)", "Performed SWOT analysis to assess internal strengths and weaknesses as well as external opportunities and threats", "Evaluated operational workflows, organizational structure, and workforce management", "Reviewed business licensing, environmental compliance, and waste management practices", "Developed strategic recommendations to improve business growth and competitiveness"],
    },

  ];

  const experiences = [
    {
      role: "Project Management Officer Intern",
      company: "Hidden Impact",
      period: "2026 - Present",
      description:
        "Managed campaign operations by coordinating participant communication and support, monitoring project timelines and compliance, collaborating with cross-functional teams, and maintaining project documentation to ensure effective and timely campaign execution.",
    },
    {
      role: "Coordinator of Table Tennis Training",
      company: "Trisakti School of Management",
      period: "October 2025 - Present",
      description:
        "Coordinated training programs by managing schedules, supporting coaches and logistics, monitoring participant engagement, serving as timekeeper during sessions and competitions, and ensuring the smooth execution of training activities.",
    },
  ];

  const certifications = [
    "Most Active Team Award – HiddenImpact.id",
    "Guest Speaker – HR Bonding Session, HiddenImpact.id",
    "Finance Management Certification – TÜV Rheinland Issued",
  ];

  const hardSkills = {
    Microsoft: ["Word", "Excel", "PowerPoint"],
    Google: ["Docs", "Sheets", "Slides", "Forms"],
  };

  const softSkills = [
    "Problem Solving",
    "Time Management",
    "Teamwork",
    "Adaptability",
    "Leadership",
    "Critical Thinking",
    "Excellent Interpersonal Communication",
  ];

  return (
    <main className="bg-slate-950 text-white">
      {/* Navbar */}
      <Navbar />

      {/* Hero Section */}
      <section
        id="about"
        className="mx-auto flex min-h-screen max-w-7xl flex-col items-center justify-center gap-12 px-6 py-20 md:flex-row"
      >
        <div className="flex justify-center md:w-1/3">
          <div className="h-72 w-72 overflow-hidden rounded-full border-4 border-cyan-500 shadow-[0_0_50px_rgba(6,182,212,0.4)]">
            <img
              src="/poto salman.png"
              alt="Profile"
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        <div className="max-w-2xl md:w-2/3">
          <span className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-2 text-sm text-cyan-400">
            Digital Marketer
          </span>

          <h1 className="mt-6 text-5xl font-bold leading-tight md:text-5xl">
            Hi, I'm <span className="text-cyan-400">Salman Alfarisi</span>
          </h1>

          <p className="mt-6 text-lg leading-relaxed text-slate-300">
            I am a sixth-semester student at Trisakti School of Management with experience in customer service and operations. I am a quick learner, responsible, and always strive to deliver the best possible results.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="#projects" className="rounded-xl bg-cyan-500 px-6 py-3 font-medium text-slate-950 transition hover:bg-cyan-400">
              View Projects
            </Link>

            {/* <button className="rounded-xl border border-slate-700 px-6 py-3 font-medium transition hover:border-cyan-500 hover:text-cyan-400">
              Download CV
            </button> */}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section
        id="projects"
        className="mx-auto max-w-7xl px-6 py-24"
      >
        <div className="mb-12 text-center">
          <h2 className="text-4xl font-bold">Projects</h2>
          <p className="mt-4 text-slate-400">
            Selected projects that showcase my skills and experience.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {projects.map((project, index) => (
            <div
              key={index}
              className="rounded-3xl border border-white/10 bg-white/5 p-6 transition hover:-translate-y-2 hover:border-cyan-500/50"
            >
              <h3 className="mb-4 text-xl inline-flex font-semibold">
                {project.title} <span className="text-sm">{project.years}</span>
              </h3>

              <p className="mb-6 text-slate-400">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2">
                <p>Key Contributions :</p>
                {project.contributions.map((contributions) => (
                  <span
                    key={contributions}
                    className="rounded-full bg-cyan-500/10 px-6 py-1 text-sm text-cyan-400"
                  >
                    {contributions}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Experience */}
      <section
        id="experience"
        className="bg-slate-900/50 py-24"
      >
        <div className="mx-auto max-w-5xl px-6">
          <div className="mb-12 text-center">
            <h2 className="text-4xl font-bold">Experience</h2>
            <p className="mt-4 text-slate-400">
              Professional journey.
            </p>
          </div>

          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <div
                key={index}
                className="rounded-3xl border border-white/10 bg-white/5 p-6"
              >
                <div className="flex flex-col justify-between gap-3 md:flex-row">
                  <div>
                    <h3 className="text-2xl font-semibold">
                      {exp.role}
                    </h3>
                    <p className="text-cyan-400">
                      {exp.company}
                    </p>
                  </div>

                  <span className="text-slate-400">
                    {exp.period}
                  </span>
                </div>

                <p className="mt-4 text-slate-300">
                  {exp.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills */}
      <section
        id="skills"
        className="bg-slate-900/50 py-24"
      >
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-12 text-center">
            <h2 className="text-4xl font-bold">Skills</h2>
            <p className="mt-4 text-slate-400">
              Technologies and professional capabilities that I use to build modern
              applications.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-2">
            {/* Hard Skills */}
            <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
              <h3 className="mb-8 text-2xl font-semibold text-cyan-400">
                Hard Skills
              </h3>

              <div className="space-y-6">
                {Object.entries(hardSkills).map(([category, skills]) => (
                  <div key={category}>
                    <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-slate-400">
                      {category}
                    </h4>

                    <div className="flex flex-wrap gap-3">
                      {skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-full border border-cyan-500/20 bg-cyan-500/10 px-4 py-2 text-sm text-cyan-400"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Soft Skills */}
            <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
              <h3 className="mb-8 text-2xl font-semibold text-cyan-400">
                Soft Skills
              </h3>

              <div className="flex flex-wrap gap-3">
                {softSkills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-white/10 bg-slate-800 px-4 py-2 text-sm text-slate-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section
        id="certifications"
        className="mx-auto max-w-7xl px-6 py-24"
      >
        <div className="mb-12 text-center">
          <h2 className="text-4xl font-bold">Certifications</h2>
          <p className="mt-4 text-slate-400">
            Certifications and professional achievements.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {certifications.map((cert, index) => (
            <div
              key={index}
              className="rounded-2xl border border-white/10 bg-white/5 p-5"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-cyan-500 text-slate-950">
                  ✓
                </div>

                <h3 className="font-medium">{cert}</h3>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section
        id="contact"
        // initial={{ opacity: 0, y: 40 }}
        // whileInView={{ opacity: 1, y: 0 }}
        // viewport={{ once: false, amount: 0.2 }}
        // transition={{ duration: 0.5, ease: "easeOut" }}
        className="min-h-[85vh] flex flex-col justify-center py-20"
      >
        <div className="max-w-3xl mx-auto px-6 text-center">

          {/* Heading */}
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Get In Touch
          </h2>

          <p className="text-base md:text-lg opacity-70 mb-10">
            Interested in working together or discussing new opportunities? I'd love to hear from you.
          </p>

          <Link
            href="https://wa.me/6287771157978"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mb-12 rounded-lg bg-cyan-400 px-8 py-3 font-semibold text-white transition-all duration-300 hover:scale-105"
          >
            Contact Me on WhatsApp
          </Link>

          {/* Social Links */}
          <div className="flex justify-center gap-6 text-sm md:text-base font-medium">
            <Link
              href="https://linkedin.com/in/salman-alfarisi"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-emerald-500 transition-colors"
            >
              LinkedIn
            </Link>

            <Link
              href="mailto:salmanalfarisi@gmail.com"
              className="hover:text-emerald-500 transition-colors"
            >
              Email
            </Link>
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-8 text-center text-slate-500">
        © 2026 Salfarisi. All rights reserved.
      </footer>
    </main>
  );
}