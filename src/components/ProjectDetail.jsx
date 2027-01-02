function StatusBadge({ status }) {
  const colorClasses = status === "Live"
    ? "border-cyan-300/25 bg-cyan-300/[0.08] text-cyan-100"
    : status === "In Development"
      ? "border-blue-300/25 bg-blue-300/[0.08] text-blue-100"
      : "border-violet-300/25 bg-violet-300/[0.08] text-violet-100";

  return (
    <span className={`rounded-full border px-3 py-1.5 text-xs font-medium ${colorClasses}`}>
      {status}
    </span>
  );
}

function ProjectDetail({ project }) {
  const backToProjectsUrl = `${import.meta.env.BASE_URL}#projects`;

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#080d1b] text-slate-100 selection:bg-cyan-300/30 selection:text-white">
      <div aria-hidden="true" className="pointer-events-none absolute -left-48 top-0 h-96 w-96 rounded-full bg-cyan-500/10 blur-[120px]" />
      <div aria-hidden="true" className="pointer-events-none absolute right-0 top-40 h-96 w-96 rounded-full bg-violet-600/15 blur-[120px]" />

      <div className="relative mx-auto max-w-5xl px-5 py-12 sm:px-8 sm:py-16 lg:px-12">
        <header className="mb-8">
          <p className="text-xs font-semibold tracking-[.24em] text-cyan-300 uppercase">{project.type}</p>
          <h1 className="mt-4 text-4xl leading-tight font-semibold tracking-[-.045em] text-white sm:text-5xl">
            {project.title}
          </h1>
        </header>

        <div className="grid gap-4 md:grid-cols-2">
          <section className="rounded-3xl border border-white/10 bg-white/[0.025] p-6 sm:p-8">
            <h2 className="text-sm font-semibold tracking-wide text-cyan-200">{project.overviewTitle ?? "Project Overview"}</h2>
            <p className="mt-4 leading-7 text-slate-300">{project.overview}</p>
          </section>

          <section className="rounded-3xl border border-white/10 bg-white/[0.025] p-6 sm:p-8">
            <h2 className="text-sm font-semibold tracking-wide text-cyan-200">{project.featuresTitle ?? "Key Features"}</h2>
            <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-300">
              {project.keyFeatures.map((feature) => (
                <li key={feature} className="flex gap-3">
                  <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet-300" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <section className="mt-4 rounded-3xl border border-white/10 bg-white/[0.025] p-6 sm:p-8">
          <h2 className="text-sm font-semibold tracking-wide text-cyan-200">{project.technologiesTitle ?? "Technologies & Status"}</h2>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            {project.technologies.length > 0 ? (
              project.technologies.map((technology) => (
                <span key={technology} className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-slate-200">
                  {technology}
                </span>
              ))
            ) : (
              <span className="text-sm text-slate-400">Technologies not specified</span>
            )}
            {!project.statusTitle && <StatusBadge status={project.status} />}
          </div>
        </section>

        {project.statusTitle && (
          <section className="mt-4 rounded-3xl border border-white/10 bg-white/[0.025] p-6 sm:p-8">
            <h2 className="text-sm font-semibold tracking-wide text-cyan-200">{project.statusTitle}</h2>
            <div className="mt-4">
              <StatusBadge status={project.status} />
            </div>
          </section>
        )}

        {project.previewUrl && (
          <section className="mt-4 rounded-3xl border border-white/10 bg-white/[0.025] p-6 sm:p-8">
            <h2 className="text-sm font-semibold tracking-wide text-cyan-200">Project Preview</h2>
            <div className="mt-4 overflow-hidden rounded-2xl border border-white/10 bg-[#080d1b]">
              <iframe
                src={project.previewUrl}
                title={`${project.title} live preview`}
                loading="lazy"
                className="aspect-video w-full"
              />
            </div>
          </section>
        )}

        <section className="mt-6 flex flex-wrap gap-3" aria-label="Project actions">
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-cyan-300 px-5 py-3 text-sm font-semibold text-[#07101d] transition duration-300 hover:-translate-y-0.5 hover:bg-cyan-200"
            >
              Try Demo <span aria-hidden="true">↗</span>
            </a>
          )}
          {project.sourceUrl && (
            <a
              href={project.sourceUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-3 text-sm font-semibold text-white transition duration-300 hover:-translate-y-0.5 hover:border-violet-300/50 hover:bg-violet-300/10"
            >
              Source Code <span aria-hidden="true">↗</span>
            </a>
          )}
          <a
            href={backToProjectsUrl}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-3 text-sm font-semibold text-white transition duration-300 hover:-translate-y-0.5 hover:border-cyan-200/40 hover:text-cyan-100"
          >
            <span aria-hidden="true">←</span> Back to Projects
          </a>
        </section>
      </div>
    </main>
  );
}

export default ProjectDetail;
