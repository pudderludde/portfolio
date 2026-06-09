export default function Home() {
  return (
    <main className="max-w-2xl mx-auto px-6 py-24 space-y-24">
      {/* Hero */}
      <section>
        <h1 className="text-4xl font-semibold tracking-tight mb-3">
          Ludvik Braathen
        </h1>
        <p className="text-lg text-neutral-500 dark:text-neutral-400">
          {/* e.g. Software Engineer · Oslo, Norway */}
        </p>
        <p className="mt-6 text-neutral-700 dark:text-neutral-300 leading-relaxed">
          {/* A sentence or two about yourself. */}
        </p>
        <div className="mt-6 flex gap-5 text-sm">
          <a
            href="https://github.com/pudderludde"
            target="_blank"
            rel="noopener noreferrer"
            className="text-neutral-500 hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/ludvik-braathen-872932236/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-neutral-500 hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors"
          >
            LinkedIn
          </a>
          <a
            href="mailto:ludvikb@online.no"
            className="text-neutral-500 hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors"
          >
            Email
          </a>
        </div>
      </section>

      {/* About */}
      <section>
        <h2 className="text-xs font-semibold uppercase tracking-widest text-neutral-400 mb-6">
          About
        </h2>
        <div className="space-y-4 text-neutral-700 dark:text-neutral-300 leading-relaxed">
          <p>{/* Background, interests, what you're working on. */}</p>
        </div>
      </section>

      {/* Projects */}
      <section>
        <h2 className="text-xs font-semibold uppercase tracking-widest text-neutral-400 mb-6">
          Projects
        </h2>
        <ul className="space-y-8">
          {/*
            Example project — duplicate this block for each one:
            <li>
              <a href="#" className="group flex items-start justify-between gap-4">
                <div>
                  <p className="font-medium group-hover:underline">Project name</p>
                  <p className="text-sm text-neutral-500 mt-1">Short description.</p>
                </div>
                <span className="text-xs text-neutral-400 whitespace-nowrap mt-1">2025</span>
              </a>
            </li>
          */}
          <li>
            <a
              href="https://surf-monitor-no.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-start justify-between gap-4"
            >
              <div>
                <p className="font-medium group-hover:underline">Surf Monitor</p>
                <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1">
                  A full-stack weather alert platform where users set custom monitors for any location — specifying conditions like wind speed and direction — and receive automatic email alerts when yr.no forecasts a match, plus a follow-up when the window passes. Built with Next.js, Supabase, and the MET Norway API, with an interactive map for spot selection and edge-triggered notifications to avoid inbox spam.
                </p>
              </div>
              <span className="text-xs text-neutral-400 whitespace-nowrap mt-1">2026</span>
            </a>
          </li>
          <li>
            <a
              href="https://pudderludde.github.io/ntnu-course-map/"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-start justify-between gap-4"
            >
              <div>
                <p className="font-medium group-hover:underline">NTNU Course Map</p>
                <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1">
                  An interactive visualization of course dependencies at NTNU. Built a web scraper to collect course data, then mapped prerequisites and specialisation tracks so students can explore how subjects connect and plan their degree more easily.
                </p>
              </div>
              <span className="text-xs text-neutral-400 whitespace-nowrap mt-1">2024</span>
            </a>
          </li>
        </ul>
      </section>
    </main>
  );
}
