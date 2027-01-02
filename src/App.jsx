import { useEffect, useState } from "react";
import ProjectDetail from "./components/ProjectDetail.jsx";
import { projects } from "./data/projects.js";

const heroRoles = ["Aspiring Entrepreneur", "AI Enthusiast", "Future Innovator"];

function ArrowUpRight() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-4 w-4">
      <path d="M5 15 15 5M6 5h9v9" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function PortfolioHome() {
  const [animatedRole, setAnimatedRole] = useState({
    roleIndex: 0,
    text: heroRoles[0],
    deleting: false,
  });

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }

    const currentRole = heroRoles[animatedRole.roleIndex];
    const isComplete = !animatedRole.deleting && animatedRole.text === currentRole;
    const isEmpty = animatedRole.deleting && animatedRole.text.length === 0;
    const delay = isComplete ? 1400 : isEmpty ? 220 : animatedRole.deleting ? 45 : 90;

    const timeout = window.setTimeout(() => {
      setAnimatedRole((current) => {
        const role = heroRoles[current.roleIndex];

        if (!current.deleting && current.text === role) {
          return { ...current, deleting: true };
        }

        if (current.deleting && current.text.length === 0) {
          return {
            roleIndex: (current.roleIndex + 1) % heroRoles.length,
            text: "",
            deleting: false,
          };
        }

        return {
          ...current,
          text: current.deleting
            ? current.text.slice(0, -1)
            : role.slice(0, current.text.length + 1),
        };
      });
    }, delay);

    return () => window.clearTimeout(timeout);
  }, [animatedRole]);

  const navLinks = [
    ["Home", "#home"],
    ["About", "#about"],
    ["Skills", "#skills"],
    ["Projects", "#projects"],
    ["Contact", "#contact"],
  ];

  const skillGroups = [
    {
      title: "Technical Skills",
      skills: ["HTML & CSS", "JavaScript", "React.js", "Tailwind CSS", "Git & GitHub", "VS Code", "AI Tools & Prompt Engineering"],
    },
    {
      title: "Business & Innovation",
      skills: ["Entrepreneurship", "Creative Thinking", "Business Idea Generation", "Innovation & Problem Solving"],
    },
    {
      title: "Soft Skills",
      skills: ["Communication", "Teamwork", "Leadership", "Adaptability", "Continuous Learning"],
    },
  ];

  return (
    <div className="min-h-screen overflow-hidden bg-[#080d1b] text-slate-100 selection:bg-cyan-300/30 selection:text-white">
      <style>{`
        @keyframes float-in {
          from { opacity: 0; transform: translateY(18px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes drift {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        .hero-enter { animation: float-in .8s cubic-bezier(.2,.8,.2,1) both; }
        .hero-enter-delay { animation: float-in .8s .14s cubic-bezier(.2,.8,.2,1) both; }
        .portrait-drift { animation: drift 6s ease-in-out infinite; }
        @keyframes caret-blink {
          50% { opacity: 0; }
        }
        .typewriter-caret {
          display: inline-block;
          width: 2px;
          height: .9em;
          margin-left: .1em;
          vertical-align: -.08em;
          background: #67e8f9;
          animation: caret-blink .85s step-end infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          *, *::before, *::after { animation-duration: .01ms !important; animation-iteration-count: 1 !important; scroll-behavior: auto !important; }
          .typewriter-caret { animation: none; }
        }
      `}</style>

      <header className="relative z-10 mx-auto max-w-7xl px-5 pt-5 sm:px-8 lg:px-12">
        <nav aria-label="Main navigation" className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.035] px-5 py-4 backdrop-blur-xl sm:px-6">
          <a href="#home" className="group flex items-center gap-3 text-sm font-semibold tracking-wide text-white">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-cyan-300 to-violet-400 text-xs font-black tracking-tight text-[#09101f] transition-transform group-hover:rotate-6">SS</span>
            <span>SHREYA SHUKLA</span>
          </a>
          <div className="order-3 flex w-full items-center justify-between gap-4 overflow-x-auto pb-1 text-xs text-slate-400 sm:order-none sm:w-auto sm:justify-center sm:gap-7 sm:pb-0 sm:text-sm">
            {navLinks.map(([label, href]) => (
              <a key={label} href={href} className="whitespace-nowrap transition-colors hover:text-cyan-200">{label}</a>
            ))}
          </div>
          <a href="#contact" className="rounded-full border border-cyan-300/30 px-4 py-2 text-xs font-medium text-cyan-100 transition hover:border-cyan-200 hover:bg-cyan-300/10 sm:text-sm">
            Let&apos;s connect <span aria-hidden="true" className="ml-1">↗</span>
          </a>
        </nav>
      </header>

      <main>
        <section id="home" className="relative mx-auto grid min-h-[690px] max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 md:min-h-[740px] md:grid-cols-[1.08fr_.92fr] md:py-24 lg:px-12">
          <div aria-hidden="true" className="pointer-events-none absolute -left-48 top-20 h-96 w-96 rounded-full bg-cyan-500/10 blur-[120px]" />
          <div aria-hidden="true" className="pointer-events-none absolute right-0 top-24 h-96 w-96 rounded-full bg-violet-600/15 blur-[120px]" />
          <div className="relative z-[1]">
            <div className="hero-enter mb-7 inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/[0.06] px-4 py-2 text-xs font-medium tracking-wide text-cyan-100 sm:text-sm">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-300 opacity-50" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-300" />
              </span>
              Curious about AI. Inspired by new ideas.
            </div>
            <p className="hero-enter text-sm font-medium tracking-[.22em] text-slate-400 uppercase">Hello, I&apos;m</p>
            <h1 className="hero-enter mt-3 text-5xl leading-[1.06] font-semibold tracking-[-.055em] text-white sm:text-6xl lg:text-7xl">
              Shreya Shukla
            </h1>
            <h2 className="hero-enter-delay mt-6 max-w-2xl text-2xl leading-snug font-medium tracking-tight text-slate-300 sm:text-3xl lg:text-[2.6rem]">
              <span className="sr-only">Aspiring Entrepreneur, AI Enthusiast, and Future Innovator</span>
              <span aria-hidden="true" className="block min-h-[1.25em] bg-gradient-to-r from-cyan-200 via-cyan-300 to-violet-300 bg-clip-text text-transparent">
                {animatedRole.text}<span className="typewriter-caret" />
              </span>
            </h2>
            <p className="hero-enter-delay mt-6 max-w-xl text-base leading-7 text-slate-400 sm:text-lg sm:leading-8">
              I&apos;m interested in creating businesses and solving problems, exploring artificial intelligence and emerging technologies, and developing new ideas and solutions.
            </p>
            <div className="hero-enter-delay mt-9 flex flex-wrap gap-3">
              <a href="#projects" className="group inline-flex items-center gap-2 rounded-full bg-cyan-300 px-6 py-3.5 text-sm font-semibold text-[#07101d] shadow-[0_8px_35px_-12px_rgba(103,232,249,.7)] transition duration-300 hover:-translate-y-0.5 hover:bg-cyan-200">
                View my Projects <ArrowUpRight />
              </a>
              <a href="#contact" className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3.5 text-sm font-semibold text-white transition duration-300 hover:-translate-y-0.5 hover:border-violet-300/50 hover:bg-violet-300/10">
                Contact Me <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>

          <div className="relative mx-auto flex w-full max-w-[440px] items-center justify-center py-4 md:py-0">
            <div aria-hidden="true" className="absolute h-[75%] w-[75%] rounded-full bg-gradient-to-br from-cyan-400/20 to-violet-500/20 blur-3xl" />
            <div className="portrait-drift relative aspect-[.88] w-[min(100%,390px)] overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-[#18233b] via-[#111a2d] to-[#20183b] shadow-[0_30px_100px_-35px_rgba(0,0,0,.9)]">
              <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(103,232,249,.16),transparent_38%),linear-gradient(145deg,transparent_45%,rgba(139,92,246,.13))]" />
              <div aria-hidden="true" className="absolute left-1/2 top-[16%] h-56 w-56 -translate-x-1/2 rounded-full border border-cyan-100/10 sm:h-64 sm:w-64" />
              <div aria-hidden="true" className="absolute left-1/2 top-[21%] h-48 w-48 -translate-x-1/2 rounded-full border border-violet-100/10 sm:h-56 sm:w-56" />
              <img
                src={`${import.meta.env.BASE_URL}me.jpg`}
                alt="Shreya Shukla"
                className="absolute inset-0 h-full w-full object-cover object-center"
                fetchPriority="high"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#080d1b]/95 via-[#080d1b]/45 to-transparent px-6 pb-6 pt-24">
                <p className="text-xs font-medium tracking-[.2em] text-cyan-200 uppercase">A little about me</p>
                <p className="mt-2 text-lg font-medium text-white">Ideas, curiosity & impact.</p>
              </div>
              <div className="absolute right-5 top-5 flex items-center gap-2 rounded-full border border-white/10 bg-[#0b1222]/70 px-3 py-2 text-xs text-slate-200 backdrop-blur">
                <span className="text-violet-300">✦</span> Open to Connections &amp; Learning
              </div>
            </div>
            <div aria-hidden="true" className="absolute -left-2 top-[22%] hidden rounded-2xl border border-white/10 bg-[#11192a]/90 p-3 shadow-xl backdrop-blur sm:block">
              <span className="block text-[10px] tracking-wider text-slate-500 uppercase">Interests</span>
              <span className="mt-1 block text-xs font-medium text-slate-100">AI · ideas · innovation</span>
            </div>
            <div aria-hidden="true" className="absolute -right-2 bottom-[18%] hidden rounded-2xl border border-violet-300/15 bg-[#11192a]/90 p-3 shadow-xl backdrop-blur sm:block">
              <span className="flex items-center gap-2 text-xs font-medium text-slate-100"><span className="h-2 w-2 rounded-full bg-violet-300" /> Future innovator</span>
            </div>
          </div>
          <a href="#about" aria-label="Scroll to about section" className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 text-xs tracking-wide text-slate-500 transition hover:text-cyan-200 md:block">
            SCROLL TO EXPLORE <span aria-hidden="true" className="ml-2">↓</span>
          </a>
        </section>

        <section id="about" className="scroll-mt-8 border-y border-white/[0.07] bg-white/[0.018]">
          <div className="mx-auto grid max-w-7xl gap-8 px-5 py-20 sm:px-8 md:grid-cols-[.65fr_1.35fr] md:gap-16 md:py-24 lg:px-12">
            <div>
              <p className="text-xs font-semibold tracking-[.24em] text-cyan-300 uppercase">01 / About</p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">Ideas today. Innovation tomorrow.</h2>
            </div>
            <div className="max-w-3xl">
              <p className="text-lg leading-8 text-slate-300">
                I&apos;m interested in entrepreneurship, artificial intelligence, and developing new ideas that can solve problems. I enjoy learning about emerging technologies and exploring how they can help people.
              </p>
              <p className="mt-5 leading-7 text-slate-400">
                <span className="font-medium text-slate-200">Education:</span> Delhi Public School, Greater Noida.
              </p>
              <a href="#contact" className="mt-7 inline-flex items-center gap-2 text-sm font-medium text-cyan-200 transition hover:text-white">Let&apos;s connect <ArrowUpRight /></a>
            </div>
          </div>
        </section>

        <section id="skills" className="scroll-mt-8 mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-24 lg:px-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[.24em] text-violet-300 uppercase">02 / What I bring</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">Skills for ideas that move forward.</h2>
            <p className="mt-4 leading-7 text-slate-400">Technical, business, and people skills I bring to learning, building, and exploring new ideas.</p>
          </div>
          <div className="mt-9 grid gap-5 md:grid-cols-3">
            {skillGroups.map((group, groupIndex) => (
              <div key={group.title} className="rounded-3xl border border-white/10 bg-white/[0.025] p-5 sm:p-6">
                <h3 className="mb-4 text-sm font-semibold tracking-wide text-white">{group.title}</h3>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill, skillIndex) => (
                    <span key={skill} className="rounded-full border border-white/10 bg-white/[0.035] px-3 py-2 text-xs text-slate-300 transition duration-300 hover:-translate-y-0.5 hover:border-cyan-200/30 hover:bg-cyan-200/[0.06] hover:text-white sm:text-sm">
                      <span className={((groupIndex + skillIndex) % 2 === 0) ? "mr-2 text-cyan-300" : "mr-2 text-violet-300"}>✦</span>{skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="projects" className="scroll-mt-8 border-y border-white/[0.07] bg-gradient-to-b from-white/[0.025] to-transparent">
          <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-24 lg:px-12">
            <div className="flex flex-wrap items-end justify-between gap-5">
              <div>
                <p className="text-xs font-semibold tracking-[.24em] text-cyan-300 uppercase">03 / Selected work</p>
                <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">Projects &amp; ideas.</h2>
              </div>
              <p className="max-w-md text-sm leading-6 text-slate-400">Exploring web development, artificial intelligence, student learning, and entrepreneurship.</p>
            </div>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {projects.map((project, index) => (
                <a
                  key={project.slug}
                  href={`${import.meta.env.BASE_URL}projects/${project.slug}/`}
                  aria-label={`View details for ${project.title}`}
                  className={`group relative block min-h-64 overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br ${project.accent} p-6 transition duration-300 hover:-translate-y-1 hover:border-white/20 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-200`}
                >
                  <div aria-hidden="true" className="absolute -right-10 -top-12 h-44 w-44 rounded-full border border-white/[0.08] transition-transform duration-500 group-hover:scale-125" />
                  <div aria-hidden="true" className="absolute -right-3 -top-5 h-32 w-32 rounded-full border border-white/[0.07]" />
                  <div className="relative flex h-full min-h-52 flex-col justify-between">
                    <div className="flex items-start justify-between">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs tracking-widest text-slate-500">{String(index + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}</span>
                        <span className={`rounded-full border px-2.5 py-1 text-[10px] font-medium ${
                          project.status === "Live"
                            ? "border-cyan-300/25 bg-cyan-300/[0.08] text-cyan-100"
                            : project.status === "In Development"
                              ? "border-blue-300/25 bg-blue-300/[0.08] text-blue-100"
                              : "border-violet-300/25 bg-violet-300/[0.08] text-violet-100"
                        }`}>
                          {project.status}
                        </span>
                      </div>
                      <span aria-hidden="true" className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-slate-300 transition group-hover:border-cyan-200/30 group-hover:text-cyan-200"><ArrowUpRight /></span>
                    </div>
                    <div>
                      <p className="mb-2 text-xs font-medium tracking-wide text-cyan-100/70">{project.type}</p>
                      <h3 className="text-xl font-medium text-white">{project.title}</h3>
                      <p className="mt-2 text-sm leading-6 text-slate-400">{project.description}</p>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="scroll-mt-8 mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-24 lg:px-12">
          <div className="relative overflow-hidden rounded-[2rem] border border-cyan-200/15 bg-gradient-to-br from-cyan-300/[0.09] via-[#11172a] to-violet-400/[0.11] px-6 py-12 sm:px-10 md:px-14 md:py-16">
            <div aria-hidden="true" className="absolute -right-20 -top-40 h-80 w-80 rounded-full bg-violet-400/10 blur-3xl" />
            <div className="relative max-w-2xl">
              <p className="text-xs font-semibold tracking-[.24em] text-cyan-200 uppercase">04 / Get in touch</p>
              <h2 className="mt-4 text-3xl leading-tight font-semibold tracking-tight text-white sm:text-5xl">Let&apos;s Connect!</h2>
              <p className="mt-5 max-w-xl leading-7 text-slate-300">I&apos;m always happy to connect with people who share my interests in technology, AI, and innovation. Feel free to reach out to exchange ideas, share knowledge, or discuss potential collaborations.</p>
              <a href="mailto:Shreyashukla132021@gmail.com" className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-[#0b1220] transition hover:-translate-y-0.5 hover:bg-cyan-100">
                Say hello <ArrowUpRight />
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 border-t border-white/[0.08] px-5 py-7 text-xs text-slate-500 sm:flex-row sm:px-8 lg:px-12">
        <a href="#home" className="font-semibold tracking-wide text-slate-300">SHREYA SHUKLA</a>
        <p>Entrepreneurship · AI · Innovation · © {new Date().getFullYear()} Shreya Shukla</p>
        <a href="#home" className="transition hover:text-cyan-200">Back to top ↑</a>
      </footer>
    </div>
  );
}

function App() {
  const path = window.location.pathname.split("/").filter(Boolean);
  const project = path.length === 2 && path[0] === "projects"
    ? projects.find(({ slug }) => slug === path[1])
    : undefined;

  return project ? <ProjectDetail project={project} /> : <PortfolioHome />;
}

export default App;
