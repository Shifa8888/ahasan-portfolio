import { useEffect, useState } from "react";
import type { CSSProperties } from "react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Education", href: "#education" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

const skills = [
  "Computer operations",
  "MS Word",
  "UI/UX design",
  "Web design",
  "Mobile app design",
  "Telecommunication",
  "Marketing executive support",
  "Student counselling",
  "People communication",
  "Quick learning",
];

const experience = [
  "Worked with both large and small companies in people-focused roles.",
  "Experienced in communication, counselling, marketing support, and client handling.",
  "Known for being hardworking, sincere, honest, and fast at learning new systems.",
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    const revealElements = document.querySelectorAll(".reveal");
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          }
        });
      },
      { threshold: 0.18 }
    );

    revealElements.forEach((element) => revealObserver.observe(element));

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-42% 0px -48% 0px", threshold: 0 }
    );

    navLinks.forEach((link) => {
      const section = document.querySelector(link.href);
      if (section) sectionObserver.observe(section);
    });

    return () => {
      revealObserver.disconnect();
      sectionObserver.disconnect();
    };
  }, []);

  return (
    <main className="min-h-screen bg-[#f6f4ee] text-slate-950">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-900/10 bg-[#f6f4ee]/90 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
          <a href="#home" onClick={closeMenu} className="font-semibold tracking-tight">
            Md. Ahasan Habib Shakil
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((current) => !current)}
            className="rounded-full border border-slate-900/20 px-4 py-2 text-sm font-medium md:hidden"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            Menu
          </button>

          <div className="hidden items-center gap-7 text-sm font-medium text-slate-700 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`nav-link ${activeSection === link.href.slice(1) ? "is-active" : ""}`}
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>

        {menuOpen ? (
          <div className="animate-menu border-t border-slate-900/10 bg-[#f6f4ee] px-5 py-4 md:hidden">
            <div className="flex flex-col gap-3 text-sm font-medium text-slate-700">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={closeMenu}
                  className={`py-1 ${activeSection === link.href.slice(1) ? "text-sky-800" : ""}`}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        ) : null}
      </header>

      <section
        id="home"
        className="relative isolate flex min-h-screen items-center overflow-hidden px-5 pt-24 lg:px-8"
      >
        <div className="absolute inset-0 -z-20 bg-[radial-gradient(circle_at_70%_15%,rgba(14,165,233,0.28),transparent_34%),linear-gradient(115deg,#f6f4ee_0%,#f6f4ee_48%,#d8ecf4_48%,#c3e1ee_100%)]" />
        <div className="absolute bottom-0 right-0 -z-10 h-[46rem] w-[46rem] translate-x-1/3 translate-y-1/4 rounded-full bg-slate-950/5 blur-3xl" />
        <div className="hero-orbit hero-orbit-one" />
        <div className="hero-orbit hero-orbit-two" />

        <div className="mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="max-w-3xl animate-rise">
            <p className="mb-5 animate-slide-in text-sm font-semibold uppercase tracking-[0.32em] text-sky-700">
              Public Online Profile
            </p>
            <h1 className="animate-title text-5xl font-black leading-[0.95] tracking-[-0.06em] text-slate-950 sm:text-7xl lg:text-8xl">
              Md. Ahasan Habib Shakil
            </h1>
            <p className="mt-7 max-w-2xl animate-fade-delay text-lg leading-8 text-slate-700 sm:text-xl">
              Graduate from Southeast University, preparing for IELTS and admitted to BRAC University for a
              master's program. I am a people-focused, hardworking, sincere, and quick-learning professional.
            </p>
            <div className="mt-9 flex animate-fade-delay-2 flex-col gap-3 sm:flex-row">
              <a
                href="mailto:ahasanshakil5@gmail.com"
                className="magnetic-button inline-flex items-center justify-center rounded-full bg-slate-950 px-7 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-sky-800"
              >
                Email Me
              </a>
              <a
                href="tel:+8801829788339"
                className="magnetic-button inline-flex items-center justify-center rounded-full border border-slate-950/20 px-7 py-3 text-sm font-semibold text-slate-950 transition hover:-translate-y-0.5 hover:border-slate-950"
              >
                Call 01829788339
              </a>
            </div>
          </div>

          <div className="relative mx-auto flex w-full max-w-[30rem] justify-center lg:max-w-none">
            <div className="absolute inset-x-12 bottom-4 h-20 animate-pulse-soft rounded-full bg-slate-950/20 blur-2xl" />
            <img
              src="/images/ahasan-profile.png"
              alt="Professional profile illustration for Md. Ahasan Habib Shakil"
              className="relative h-auto w-full max-w-[34rem] animate-float object-contain drop-shadow-2xl"
            />
          </div>
        </div>
      </section>

      <section id="about" className="scroll-mt-24 px-5 py-24 lg:px-8">
        <div className="reveal mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.75fr_1.25fr]">
          <h2 className="text-4xl font-black tracking-[-0.04em] sm:text-5xl">About Me</h2>
          <div className="space-y-6 text-lg leading-8 text-slate-700">
            <p>
              I love communicating with people and building trusted relationships. My goal is to grow through
              higher education, professional communication, technology, and modern design skills.
            </p>
            <p>
              I have good computer knowledge, MS Word experience, and a strong interest in UI/UX design, web
              design, mobile app design, telecommunication, marketing executive work, and student counselling.
            </p>
          </div>
        </div>
      </section>

      <section id="education" className="scroll-mt-24 bg-slate-950 px-5 py-24 text-white lg:px-8">
        <div className="reveal mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <h2 className="text-4xl font-black tracking-[-0.04em] sm:text-5xl">Education</h2>
            <p className="mt-5 text-lg leading-8 text-slate-300">
              A focused academic journey with a clear plan for master's-level study and professional growth.
            </p>
          </div>

          <div className="mt-14 divide-y divide-white/15 border-y border-white/15">
            <div className="timeline-row grid gap-3 py-8 md:grid-cols-[0.35fr_1fr]">
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-sky-300">Graduation</p>
              <div>
                <h3 className="text-2xl font-bold">Southeast University</h3>
                <p className="mt-2 text-slate-300">Completed graduation from Southeast University.</p>
              </div>
            </div>
            <div className="timeline-row grid gap-3 py-8 md:grid-cols-[0.35fr_1fr]">
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-sky-300">Master's</p>
              <div>
                <h3 className="text-2xl font-bold">BRAC University</h3>
                <p className="mt-2 text-slate-300">Admitted for master's study and preparing for IELTS.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="skills" className="scroll-mt-24 px-5 py-24 lg:px-8">
        <div className="reveal mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <h2 className="text-4xl font-black tracking-[-0.04em] sm:text-5xl">Skills</h2>
            <p className="mt-5 text-lg leading-8 text-slate-700">
              Practical computer knowledge combined with communication, counselling, design, and business skills.
            </p>
          </div>

          <div className="mt-14 grid gap-x-10 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
            {skills.map((skill, index) => (
              <div
                key={skill}
                className="skill-line reveal border-b border-slate-950/15 pb-5 text-xl font-semibold tracking-tight"
                style={{ "--delay": `${index * 55}ms` } as CSSProperties}
              >
                {skill}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="experience" className="scroll-mt-24 bg-[#d8ecf4] px-5 py-24 lg:px-8">
        <div className="reveal mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.75fr_1.25fr]">
          <div>
            <h2 className="text-4xl font-black tracking-[-0.04em] sm:text-5xl">Experience</h2>
            <p className="mt-5 text-lg leading-8 text-slate-700">
              Professional exposure across different company sizes and communication-driven work environments.
            </p>
          </div>

          <div className="divide-y divide-slate-950/15 border-y border-slate-950/15">
            {experience.map((item, index) => (
              <div
                key={item}
                className="timeline-row reveal grid gap-4 py-7 sm:grid-cols-[4rem_1fr]"
                style={{ "--delay": `${index * 90}ms` } as CSSProperties}
              >
                <span className="text-sm font-bold uppercase tracking-[0.22em] text-sky-800">
                  0{index + 1}
                </span>
                <p className="text-xl font-semibold leading-8 tracking-tight text-slate-950">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="scroll-mt-24 px-5 py-24 lg:px-8">
        <div className="reveal mx-auto max-w-7xl">
          <div className="max-w-4xl">
            <h2 className="text-4xl font-black tracking-[-0.04em] sm:text-6xl">
              Let's connect for opportunities, counselling, design, or communication work.
            </h2>
          </div>

          <div className="mt-14 grid gap-8 border-y border-slate-950/15 py-10 md:grid-cols-2">
            <a href="tel:+8801829788339" className="group">
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-slate-500">Mobile</p>
              <p className="mt-3 text-3xl font-black tracking-[-0.04em] transition group-hover:text-sky-800">
                01829788339
              </p>
            </a>
            <a href="mailto:ahasanshakil5@gmail.com" className="group break-words">
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-slate-500">Email</p>
              <p className="mt-3 text-3xl font-black tracking-[-0.04em] transition group-hover:text-sky-800">
                ahasanshakil5@gmail.com
              </p>
            </a>
          </div>
        </div>
      </section>

      <footer className="px-5 pb-10 text-sm text-slate-500 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 border-t border-slate-950/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p>Md. Ahasan Habib Shakil - Professional Online Profile</p>
          <a href="#home" className="font-semibold text-slate-800 hover:text-sky-800">
            Back to top
          </a>
        </div>
      </footer>
    </main>
  );
}