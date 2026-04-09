export default function CarolinaBlascoPortfolio() {
  const projects = [
    {
      title: 'Quantitative Research Project',
      meta: 'Independent Study · Python · R · Statistics',
      description:
        'Applied statistical modelling and advanced quantitative methods to large datasets, focusing on inference, validation, and predictive accuracy.',
    },
    {
      title: 'Real Estate Market Analysis',
      meta: 'ESCP Housing · Business Analysis',
      description:
        'Conducted market research on 1,000+ properties, identified profitable opportunities, and supported recurring revenue generation through data-driven decisions.',
    },
    {
      title: "Forward's Consulting Society",
      meta: 'Founder & President · Leadership',
      description:
        'Built and led a university consulting society focused on structured case practice, strategic thinking, and real-world problem-solving.',
    },
  ]

  const insights = [
    {
      title: 'On data and human judgment',
      date: 'March 2026',
      body:
        'The more I study data, the more I appreciate that strong decisions rarely come from numbers alone. Good analysis gives structure, but context, incentives, and people shape what the right decision actually is.',
    },
    {
      title: 'What building a society taught me',
      date: 'March 2026',
      body:
        'Founding a consulting society taught me that leadership is not only about ideas. It is about consistency, clarity, and creating an environment where other people can think well and contribute with confidence.',
    },
    {
      title: 'Why I like applied problem-solving',
      date: 'March 2026',
      body:
        'I am most motivated by work that moves between analysis and action. I enjoy understanding a problem rigorously, but also asking how that analysis can be made useful for real people, teams, and decisions.',
    },
  ]

  const strengths = [
    'Python',
    'R',
    'SQL',
    'Statistical Analysis',
    'Business Strategy',
    'Leadership',
    'Communication',
    'Problem Solving',
  ]

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 selection:bg-stone-900 selection:text-white">
      <header className="sticky top-0 z-50 border-b border-stone-200/80 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a
            href="#home"
            className="rounded-full border border-stone-300 bg-white px-3 py-1 text-xs font-semibold uppercase tracking-[0.35em] text-stone-900"
          >
            CB
          </a>

          <nav className="hidden items-center gap-6 text-sm text-stone-600 md:flex">
            <a href="#about" className="transition hover:text-stone-900">
              About
            </a>
            <a href="#projects" className="transition hover:text-stone-900">
              Projects
            </a>
            <a href="#insights" className="transition hover:text-stone-900">
              Insights
            </a>
            <a href="#contact" className="transition hover:text-stone-900">
              Contact
            </a>
          </nav>
        </div>
      </header>

      <main id="home" className="mx-auto max-w-6xl px-6 pb-20 pt-14 sm:pt-20">
        <section className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-stone-500">
              Personal Portfolio
            </p>

            <h1 className="mt-5 max-w-3xl text-5xl font-semibold tracking-[-0.04em] text-stone-950 sm:text-6xl lg:text-7xl">
              Carolina Blasco
            </h1>

            <p className="mt-7 max-w-2xl text-lg leading-8 text-stone-700 sm:text-xl sm:leading-9">
              Data Science and Business Analytics student applying quantitative
              methods to real-world business problems.
            </p>

            <p className="mt-4 max-w-2xl text-base leading-8 text-stone-600 sm:text-lg">
              Founder of a consulting society, combining data-driven thinking
              with a people-first approach.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="#projects"
                className="rounded-full bg-stone-900 px-6 py-3 text-sm font-medium text-white transition hover:-translate-y-0.5"
              >
                View Projects
              </a>
              <a
                href="#insights"
                className="rounded-full border border-stone-300 bg-white px-6 py-3 text-sm font-medium text-stone-700 transition hover:border-stone-400 hover:text-stone-900"
              >
                Read Insights
              </a>
              <a
                href="/Carolina-Blasco-CV.pdf"
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-stone-300 bg-stone-100 px-6 py-3 text-sm font-medium text-stone-900 transition hover:bg-stone-200"
              >
                Download CV
              </a>
            </div>
          </div>

          <div className="relative">
            <div className="relative overflow-hidden rounded-[2rem] border border-stone-200 bg-white p-5 shadow-lg shadow-stone-200/60">
              <div className="overflow-hidden rounded-[1.5rem] border border-stone-200 bg-stone-100">
                <img
                  src="/carolina-photo.jpg"
                  alt="Carolina Blasco"
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        <section
          id="about"
          className="mt-24 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]"
        >
          <div className="rounded-[2rem] border border-stone-200 bg-white p-8 shadow-sm sm:p-10">
            <p className="text-sm uppercase tracking-[0.35em] text-stone-500">
              About
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-stone-950 sm:text-4xl">
              Analytical, curious, and drawn to real-world impact.
            </h2>
            <p className="mt-6 text-base leading-8 text-stone-700">
              I’m a Data Science and Business Analytics student with experience
              in quantitative research, business analysis, and leadership. I’ve
              worked on large-scale data analysis projects, applied statistical
              modelling in Python and R, and contributed to real business
              outcomes in professional settings.
            </p>
            <p className="mt-4 text-base leading-8 text-stone-600">
              Alongside my academic work, I founded Forward&apos;s Consulting
              Society, where I lead initiatives focused on strategy,
              problem-solving, and practical learning. I’m especially
              interested in opportunities where I can combine analytical
              thinking with clear communication and useful decision-making.
            </p>
          </div>

          <div className="rounded-[2rem] border border-stone-200 bg-white p-8 shadow-sm sm:p-10">
            <p className="text-sm uppercase tracking-[0.35em] text-stone-500">
              Core Strengths
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              {strengths.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-stone-200 bg-stone-50 px-4 py-2 text-sm text-stone-700"
                >
                  {skill}
                </span>
              ))}
            </div>
            <div className="mt-8 space-y-3 text-sm leading-7 text-stone-500">
              <p>
                Interested in data, strategy, leadership, and applied
                problem-solving.
              </p>
              <p>
                Based in Europe and open to internships, research, and
                high-learning environments.
              </p>
            </div>
          </div>
        </section>

        <section id="projects" className="mt-24">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-stone-500">
                Projects
              </p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-stone-950 sm:text-4xl">
                Selected work
              </h2>
            </div>
            <p className="max-w-xl text-sm leading-7 text-stone-500 sm:text-base">
              A selection of work that reflects my interest in combining
              rigorous analysis with practical outcomes.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {projects.map((project) => (
              <article
                key={project.title}
                className="rounded-[2rem] border border-stone-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md"
              >
                <p className="text-xs uppercase tracking-[0.25em] text-stone-400">
                  {project.meta}
                </p>
                <h3 className="mt-4 text-2xl font-semibold tracking-tight text-stone-950">
                  {project.title}
                </h3>
                <p className="mt-4 text-sm leading-7 text-stone-700 sm:text-base">
                  {project.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section id="insights" className="mt-24">
          <div className="rounded-[2.25rem] border border-stone-200 bg-white p-8 shadow-sm sm:p-10">
            <div className="max-w-2xl">
              <p className="text-sm uppercase tracking-[0.35em] text-stone-500">
                Insights
              </p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-stone-950 sm:text-4xl">
                Notes, reflections, and ideas in progress
              </h2>
              <p className="mt-4 text-base leading-8 text-stone-600">
                A quieter space for short-form writing on data, decision-making,
                leadership, and the questions I keep returning to.
              </p>
            </div>

            <div className="mt-10 space-y-8">
              {insights.map((post, index) => (
                <article
                  key={post.title}
                  className="grid gap-4 border-t border-stone-200 pt-8 md:grid-cols-[160px_1fr]"
                >
                  <div>
                    <p className="text-sm text-stone-400">0{index + 1}</p>
                    <p className="mt-2 text-sm text-stone-500">{post.date}</p>
                  </div>

                  <div>
                    <h3 className="text-2xl font-semibold tracking-tight text-stone-950">
                      {post.title}
                    </h3>
                    <p className="mt-4 max-w-3xl text-base leading-8 text-stone-700">
                      {post.body}
                    </p>
                    <button className="mt-5 text-sm font-medium text-stone-700 transition hover:text-stone-900">
                      Read more →
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="mt-24">
          <div className="rounded-[2rem] border border-stone-200 bg-white p-8 shadow-sm sm:p-10">
            <p className="text-sm uppercase tracking-[0.35em] text-stone-500">
              Contact
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-stone-950 sm:text-4xl">
              Let&apos;s connect
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-8 text-stone-600">
              I’m always happy to connect about internships, research,
              consulting, and opportunities where strong analysis and clear
              communication create practical impact.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <a
                href="mailto:carolina.blascomendez@forward-college.eu"
                className="rounded-2xl border border-stone-200 bg-stone-50 p-5 transition hover:bg-stone-100"
              >
                <p className="text-sm text-stone-500">Email</p>
                <p className="mt-2 text-stone-800">
                  carolina.blascomendez@forward-college.eu
                </p>
              </a>

              <a
                href="https://www.linkedin.com/in/carolina-blasco-mendez"
                target="_blank"
                rel="noreferrer"
                className="rounded-2xl border border-stone-200 bg-stone-50 p-5 transition hover:bg-stone-100"
              >
                <p className="text-sm text-stone-500">LinkedIn</p>
                <p className="mt-2 text-stone-800">
                  linkedin.com/in/carolina-blasco-mendez
                </p>
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-stone-200 px-6 py-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 text-sm text-stone-500 md:flex-row md:items-center md:justify-between">
          <p>© 2026 Carolina Blasco. All rights reserved.</p>
          <div className="flex gap-5">
            <a href="#about" className="hover:text-stone-900">
              About
            </a>
            <a href="#projects" className="hover:text-stone-900">
              Projects
            </a>
            <a href="#insights" className="hover:text-stone-900">
              Insights
            </a>
            <a href="#contact" className="hover:text-stone-900">
              Contact
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}
