import React from "react"

export default function Projects() {
  const projects = [
    { name: "Portfolio", href: "https://melvyng.fr", description: "Un Portfolio & Blog personnel construit avec Next.js." },
    { name: "MotoGP-API", href: "https://www.npmjs.com/package/motogp-api", description: "Un wrapper pour l'API MotoGP écrit en TypeScript." },
  ]

  return (
    <section>
      <h2 className="text-2xl font-semibold mb-4">Projets</h2>
      <div className="grid md:grid-cols-2 gap-4">
        {projects.map((p) => (
          <article key={p.name} className="bg-white/5 p-4 rounded">
            <h3 className="font-semibold">{p.href ? <a className="hover:underline" href={p.href} target="_blank" rel="noopener noreferrer">{p.name}</a> : p.name}</h3>
            <p className="text-sm mt-2">{p.description}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
