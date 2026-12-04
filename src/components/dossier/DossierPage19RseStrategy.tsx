import React from 'react'

interface DossierPageProps {
  id?: string
  pageNumber: number
  totalPages: number
}

export const DossierPage19RseStrategy: React.FC<DossierPageProps> = ({
  id,
  pageNumber
}) => {
  return (
    <div
      id={id}
      className="a4-page-container bg-white text-black shadow-md relative flex flex-col justify-between select-text"
      style={{ boxSizing: 'border-box' }}
    >
      {/* En-tête courant académique */}
      <div className="page-header pb-1 mb-3 flex items-center justify-between text-[10pt] text-gray-700 border-b border-gray-400 shrink-0 w-full overflow-hidden">
        <span className="uppercase tracking-wide whitespace-nowrap shrink-0">Stratégie des OS : Cas Sport Plus Conseil</span>
        <span className="italic whitespace-nowrap shrink-0">Partie 4 : Stratégie Sociétale &amp; RSE</span>
      </div>

      {/* Corps du texte */}
      <div className="academic-body flex-1 flex flex-col justify-start">
        <h2 className="academic-h1">
          4.7 Promotion du Sport Féminin et Engagement Pionnier pour la Parité
        </h2>

        <p>
          En plus des aspects sportifs et financiers, Sport Plus Conseil place la Responsabilité Sociétale des Entreprises (RSE) au cœur de ses projets. Son engagement le plus fort concerne le sport féminin professionnel. Alors que le tennis français comptait surtout de grands tournois masculins (Paris-Bercy, Marseille, Montpellier, Metz), l&apos;agence a choisi de lancer et de développer l&apos;Open Capfinances Rouen Métropole, devenu un tournoi WTA 250 dès 2024 avec un vrai succès médiatique.
        </p>

        <p>
          En offrant de bonnes primes aux joueuses et des conditions d&apos;accueil professionnelles, l&apos;agence aide à mettre le sport féminin en valeur. Le tournoi permet aussi de sensibiliser le public et les entreprises à l&apos;égalité femmes-hommes, grâce à des conférences et à des séances de dédicaces avec des joueuses célèbres (Sloane Stephens, Elina Svitolina) pour inspirer les jeunes licenciées de Normandie.
        </p>

        <h2 className="academic-h1">
          4.8 Écologie sur le Terrain et Accès pour Tous
        </h2>

        <p>
          Sur le plan écologique, Sport Plus Conseil applique des règles strictes lors de ses événements. Le Seine-Marathon 76 en est un bon exemple : il n&apos;y a plus de bouteilles en plastique jetables sur les 42 km du parcours, remplacées par des rampes d&apos;eau reliées au réseau public et des gobelets réutilisables. De plus, les aliments non consommés après les courses sont donnés le jour même à la Banque Alimentaire et à des associations locales pour éviter le gaspillage.
        </p>

        <p>
          Enfin, l&apos;agence cherche à ouvrir ses événements à tous les publics. À l&apos;Open de Rouen ou sur les tournois de basket 3x3, des places gratuites sont offertes aux collèges et lycées des quartiers prioritaires ainsi qu&apos;aux associations locales. Des initiations au basket fauteuil et au tennis handisport sont également organisées sur les villages d&apos;animation pour que le sport reste un moment de partage et d&apos;inclusion.
        </p>
      </div>

      {/* Pied de page académique centré */}
      <div className="page-footer pt-2 flex items-center justify-between text-[10pt] text-gray-700 border-t border-gray-400 shrink-0">
        <span className="text-left whitespace-nowrap">Université de Rouen Normandie - UFR STAPS</span>
        <span className="absolute left-1/2 -translate-x-1/2 font-medium text-[10.5pt]">{pageNumber}</span>
        <span className="text-right italic whitespace-nowrap">Note collective de synthèse</span>
      </div>
    </div>
  )
}
