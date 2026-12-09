const groups = [
  {
    title: 'Machine Learning',
    accent: 'bg-primary',
    skills: ['Python', 'PyTorch', 'TensorFlow', 'Keras', 'scikit-learn', 'Transformers', 'XGBoost', 'LightGBM', 'Pandas', 'NumPy'],
  },
  {
    title: 'Agentic AI',
    accent: 'bg-secondary text-secondary-foreground',
    skills: ['LangChain', 'LangGraph', 'RAG', 'Qdrant', 'Ollama', 'NotebookLM'],
  },
  {
    title: 'Data, Cloud & MLOps',
    accent: 'bg-foreground text-background',
    skills: ['SQL', 'Java', 'MLflow', 'FastAPI', 'Docker', 'Azure', 'Power BI', 'MySQL', 'PostgreSQL', 'Linux', 'Google Colab'],
  },
]

export function Skills() {
  return (
    <section id="skills" className="bg-dots border-y-2 border-foreground px-4 py-20 md:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-4xl font-bold tracking-tighter sm:text-6xl">
            Skills &amp; Tools<span className="text-secondary">.</span>
          </h2>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {groups.map((group, i) => (
            <div
              key={group.title}
              className={`glass rounded-xl border-2 border-foreground p-6 shadow-brutal ${
                i === 1 ? 'md:translate-y-6' : ''
              }`}
            >
              <span
                className={`inline-block rounded-md border-2 border-foreground px-3 py-1 text-sm font-bold ${group.accent}`}
              >
                {group.title}
              </span>
              <ul className="mt-5 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-md border-2 border-foreground bg-card px-3 py-1 font-mono text-xs font-semibold"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
