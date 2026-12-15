export default function Blog() {
  return (
    <div className="relative min-h-screen w-full bg-black text-white">
      <div className="absolute inset-0 [background-size:40px_40px] [background-image:linear-gradient(to_right,#262626_1px,transparent_1px),linear-gradient(to_bottom,#262626_1px,transparent_1px)]" />
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]"></div>
      
      <div className="relative z-20 flex flex-col items-center min-h-screen px-8 py-20">
        <div className="max-w-4xl w-full">
          <h1 className="text-4xl font-bold mb-8 text-white">Blog</h1>
          <div className="text-gray-300 space-y-6">
            <p className="text-lg">
              Bienvenue sur mon blog ! Ici vous trouverez mes articles sur le développement, 
              l&apos;électronique, et mes projets personnels.
            </p>
            <div className="bg-gray-900/50 border border-gray-800 rounded-lg p-6">
              <h2 className="text-xl font-semibold mb-3 text-white">Premiers articles à venir</h2>
              <p className="text-gray-400">
                Je travaille actuellement sur plusieurs articles passionnants. 
                Revenez bientôt pour découvrir mes dernières expériences !
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}