export default function EducationExperience() {
  const educations = [
    { school: "ESGI Tours", degree: "MSc Ingénierie des Logiciels", year: "2026 - 2028" },
    { school: "CESI Le Mans", degree: "Bachelor CDA - Concepteur développeur d'applications", year: "2025 - 2026" },
    { school: "Lycée André Malraux", degree: "BTS SIO Spécialité Solutions Logicielles et Applications Métiers", year: "2023 - 2025" },
    { school: "Lycée Saint-Joseph La Salle", degree: "BAC PRO Systèmes Numériques", year: "2020 - 2023" },
  ]

  const experiences = [
    { company: "ASREC", role: "Développeur Web - Alternance", year: "20 Octobre 2025 au 15 Septembre 2028" },
    { company: "Informatik'Mans", role: "Développeur Web - Stage", year: "6 Semaines Janvier à Février 2025" },
    { company: "Université du Mans", role: "Développeur Web - Stage", year: "5 Semaines Avril à Juin 2024" },
  ]

  return (
    <section>
      <h2 className="text-2xl font-semibold mb-4">Formations & Expérience</h2>
      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <h3 className="font-medium">Formations</h3>
          <ul className="mt-2 space-y-2 text-sm">
            {educations.map((e) => (
              <li key={e.school} className="bg-white/5 p-3 rounded">
                <div className="font-semibold">{e.school}</div>
                <div className="text-xs text-muted-foreground">{e.degree} • {e.year}</div>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-medium">Expérience</h3>
          <ul className="mt-2 space-y-2 text-sm">
            {experiences.map((ex) => (
              <li key={ex.company} className="bg-white/5 p-3 rounded">
                <div className="font-semibold">{ex.company}</div>
                <div className="text-xs text-muted-foreground">{ex.role} • {ex.year}</div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
