function PortfolioPreview({ projects }) {
  return (
    <section className="space-y-6 rounded-xl border border-slate-200 bg-white p-8 shadow-sm">
      {/* Developer Introduction */}
      <div className="border-b border-slate-200 pb-6">
        <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
          Developer Portfolio
        </p>

        <h2 className="mt-3 text-3xl font-bold text-slate-800">Rashmi K S</h2>

        <h3 className="mt-2 text-xl font-medium text-slate-600">
          Angular Developer | Full Stack Developer
        </h3>

        <p className="mt-4 max-w-2xl leading-7 text-slate-600">
          Passionate developer focused on building scalable web applications
          using Angular, React, JavaScript, TypeScript, Node.js and modern
          technologies.
        </p>
      </div>
      {/* Featured Projects */}
      <div className="space-y-4">
        <h3 className="text-xl font-bold text-slate-800">Featured Projects</h3>

        {projects.filter((project) => project.isFeatured).length === 0 ? (
          <p className="text-slate-500">No featured projects selected yet.</p>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {projects
              .filter((project) => project.isFeatured)
              .map((project) => (
                <div
                  key={project._id}
                  className="rounded-xl border border-slate-200 p-5"
                >
                  <div className="flex items-center justify-between">
                    <h4 className="text-lg font-semibold text-slate-800">
                      {project.name}
                    </h4>

                    <span className="rounded-full bg-yellow-100 px-3 py-1 text-xs font-medium text-yellow-700">
                      ★ Featured
                    </span>
                  </div>

                  <p className="mt-3 text-sm leading-6 text-slate-600">
                    {project.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.technologies.map((technology, index) => (
                      <span
                        key={`${technology}-${index}`}
                        className="rounded-md bg-slate-100 px-3 py-1 text-xs text-slate-700"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 flex gap-4">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-medium text-blue-600 hover:underline"
                      >
                        GitHub
                      </a>
                    )}

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-medium text-green-600 hover:underline"
                      >
                        Live Demo
                      </a>
                    )}
                  </div>
                </div>
              ))}
          </div>
        )}
      </div>
      {/* Other Projects */}
      <div className="space-y-4">
        <h3 className="text-xl font-bold text-slate-800">Other Projects</h3>

        {projects.filter((project) => !project.isFeatured).length === 0 ? (
          <p className="text-slate-500">No other projects to display.</p>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {projects
              .filter((project) => !project.isFeatured)
              .map((project) => (
                <div
                  key={project._id}
                  className="rounded-xl border border-slate-200 p-5"
                >
                  <h4 className="text-lg font-semibold text-slate-800">
                    {project.name}
                  </h4>

                  <p className="mt-3 text-sm leading-6 text-slate-600">
                    {project.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.technologies.map((technology, index) => (
                      <span
                        key={`${technology}-${index}`}
                        className="rounded-md bg-slate-100 px-3 py-1 text-xs text-slate-700"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 flex gap-4">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-medium text-blue-600 hover:underline"
                      >
                        GitHub
                      </a>
                    )}

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-medium text-green-600 hover:underline"
                      >
                        Live Demo
                      </a>
                    )}
                  </div>
                </div>
              ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default PortfolioPreview;
