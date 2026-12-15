import React from "react"

export default function Technologies() {
  const categories: Record<string, string[]> = {
    "Langages": ["TypeScript", "JavaScript", "HTML", "CSS", "Python", "C++", "C#", "Java", "Kotlin"],
    "Frameworks / Libs": ["React", "Next.js", "Django", "Symfony", "Tailwind CSS"],
    "Bases de données": ["Postgres", "MySQL"],
    "Outils": ["Docker", "VS Code", "IntelliJ IDEA", "Git", "Vercel"]
  }

  return (
    <section>
      <h2 className="text-2xl font-semibold mb-4">Technologies</h2>
      <div className="flex flex-col gap-4">
        {Object.entries(categories).map(([cat, items]) => (
          <div key={cat}>
            <h3 className="text-sm font-medium text-muted-foreground mb-2">{cat}</h3>
            <div className="flex flex-wrap gap-2">
              {items.map((t) => (
                <span key={t} className="px-3 py-1 rounded-full bg-white/10 text-white text-sm">
                  {t}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
