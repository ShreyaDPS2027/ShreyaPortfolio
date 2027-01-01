function ArrowUpRight() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-4 w-4">
      <path d="M5 15 15 5M6 5h9v9" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function App() {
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

  const projects = [
    {
      title: "Personal Portfolio Website",
      type: "Web Development",
      description: "Designed and developed a modern, responsive personal portfolio to showcase my skills, interests, projects, and future ambitions. Built using React.js and Tailwind CSS, with assistance from GitHub Copilot.",
      accent: "from-cyan-300/20 to-blue-500/5",
    },
    {
      title: "AI-Powered Chatbot",
      type: "Artificial Intelligence",
      description: "An experimental AI chatbot project exploring conversational artificial intelligence and how AI can assist users with everyday questions.",
      accent: "from-violet-400/20 to-fuchsia-500/5",
    },
    {
      title: "Smart Student Study Assistant",
      type: "AI & Education",
      description: "A concept for an AI-powered learning assistant that could help students organize study schedules, understand complex topics, and improve productivity.",
      accent: "from-blue-400/20 to-cyan-300/5",
    },
    {
      title: "Startup Idea Explorer",
      type: "Entrepreneurship & Innovation",
      description: "A concept for a digital platform that helps aspiring entrepreneurs brainstorm business ideas, identify customer problems, and explore innovative solutions.",
      accent: "from-fuchsia-400/15 to-violet-500/5",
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
        @media (prefers-reduced-motion: reduce) {
          *, *::before, *::after { animation-duration: .01ms !important; animation-iteration-count: 1 !important; scroll-behavior: auto !important; }
        }
      `}</style>

      <header className="relative z-10 mx-auto max-w-7xl px-5 pt-5 sm:px-8 lg:px-12">
        <nav aria-label="Main navigation" className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.035] px-5 py-4 backdrop-blur-xl sm:px-6">
          <a href="#home" className="group flex items-center gap-3 text-sm font-semibold tracking-wide text-white">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-cyan-300 to-violet-400 text-xs font-black tracking-tight text-[#09101f] transition-transform group-hover:rotate-6">SS</span>
            <span>SHREYA SHUKLA<span className="text-cyan-300">.</span></span>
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
              Shreya Shukla<span className="text-cyan-300">.</span>
            </h1>
            <h2 className="hero-enter-delay mt-6 max-w-2xl text-2xl leading-snug font-medium tracking-tight text-slate-300 sm:text-3xl lg:text-[2.6rem]">
              Aspiring Entrepreneur |
              <span className="block bg-gradient-to-r from-cyan-200 via-cyan-300 to-violet-300 bg-clip-text text-transparent">AI Enthusiast | Future Innovator</span>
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
              <svg role="img" aria-label="Illustrated portrait placeholder" viewBox="0 0 400 460" className="absolute inset-0 h-full w-full">
                <defs>
                  <linearGradient id="portrait-bg" x1="0" x2="1" y1="0" y2="1">
                    <stop stopColor="#67e8f9" stopOpacity=".2" />
                    <stop offset="1" stopColor="#a78bfa" stopOpacity=".18" />
                  </linearGradient>
                  <linearGradient id="portrait-shirt" x1="0" x2="1" y1="0" y2="1">
                    <stop stopColor="#243653" />
                    <stop offset="1" stopColor="#161d37" />
                  </linearGradient>
                </defs>
                <circle cx="200" cy="170" r="127" fill="url(#portrait-bg)" />
                <path d="M86 460c9-92 45-137 114-137s105 45 114 137H86Z" fill="url(#portrait-shirt)" stroke="#a5f3fc" strokeOpacity=".22" strokeWidth="2" />
                <path d="M159 322c4 23 18 39 41 39s37-16 41-39l-15-23h-52l-15 23Z" fill="#b77964" />
                <ellipse cx="200" cy="202" rx="76" ry="91" fill="#d49a7e" />
                <path d="M125 196c-9-67 24-112 82-112 50 0 80 37 74 105-9-20-24-34-43-42-21 22-57 34-111 34l-2 15Z" fill="#182033" />
                <path d="M147 205c12-8 24-8 35 0m36 0c12-8 24-8 35 0" fill="none" stroke="#382a2d" strokeLinecap="round" strokeWidth="4" />
                <circle cx="166" cy="218" r="3.5" fill="#172033" />
                <circle cx="235" cy="218" r="3.5" fill="#172033" />
                <path d="M190 254c7 5 14 5 21 0" fill="none" stroke="#985e56" strokeLinecap="round" strokeWidth="3" />
                <path d="m160 328 40 42 40-42" fill="#0d1528" stroke="#67e8f9" strokeOpacity=".25" strokeWidth="2" />
                <path d="M148 366 200 414l52-48" fill="none" stroke="#8b78df" strokeOpacity=".55" strokeWidth="2" />
              </svg>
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
                <article key={project.title} className={`group relative min-h-64 overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br ${project.accent} p-6 transition duration-300 hover:-translate-y-1 hover:border-white/20`}>
                  <div aria-hidden="true" className="absolute -right-10 -top-12 h-44 w-44 rounded-full border border-white/[0.08] transition-transform duration-500 group-hover:scale-125" />
                  <div aria-hidden="true" className="absolute -right-3 -top-5 h-32 w-32 rounded-full border border-white/[0.07]" />
                  <div className="relative flex h-full min-h-52 flex-col justify-between">
                    <div className="flex items-start justify-between">
                      <span className="text-xs tracking-widest text-slate-500">{String(index + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}</span>
                      <span className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-slate-300 transition group-hover:border-cyan-200/30 group-hover:text-cyan-200"><ArrowUpRight /></span>
                    </div>
                    <div>
                      <p className="mb-2 text-xs font-medium tracking-wide text-cyan-100/70">{project.type}</p>
                      <h3 className="text-xl font-medium text-white">{project.title}</h3>
                      <p className="mt-2 text-sm leading-6 text-slate-400">{project.description}</p>
                    </div>
                  </div>
                </article>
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
        <a href="#home" className="font-semibold tracking-wide text-slate-300">SHREYA SHUKLA<span className="text-cyan-300">.</span></a>
        <p>Entrepreneurship · AI · Innovation · © {new Date().getFullYear()} Shreya Shukla</p>
        <a href="#home" className="transition hover:text-cyan-200">Back to top ↑</a>
      </footer>
    </div>
  );
}

export default App;
