import React from 'react'

interface DossierPageProps {
  id?: string
  pageNumber: number
  totalPages: number
}

export const DossierPage08PestelSocTech: React.FC<DossierPageProps> = ({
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
        <span className="italic whitespace-nowrap shrink-0">Partie 2 : PESTEL (Sociale &amp; Technologique)</span>
      </div>

      {/* Corps du texte */}
      <div className="academic-body flex-1 flex flex-col justify-start">
        <h2 className="academic-h1">
          2.3 L&apos;Environnement Sociologique : L&apos;Ère du Sportainment, Santé et Parité
        </h2>

        <p>
          Sur le plan social, les attentes du public ont beaucoup changé ces dix dernières années. Les spectateurs ne viennent plus seulement voir un match : ils veulent vivre un vrai spectacle complet, appelé « sportainment ». Ce mélange entre compétition sportive et show à l&apos;américaine est au cœur du savoir-faire de Sport Plus Conseil, comme le montrent les jeux de lumière, les effets pyrotechniques et les concerts organisés lors du All Star Game LNB ou des NBA Paris Games.
        </p>

        <p>
          En parallèle, les Français s&apos;intéressent de plus en plus au sport santé et au bien-être, ce qui explique le grand succès des courses populaires comme le Seine-Marathon 76. La course à pied répond à une envie de défi personnel et de convivialité en ville. Enfin, l&apos;attente autour de l&apos;égalité femmes-hommes est une tendance forte : en faisant monter l&apos;Open de Rouen au niveau WTA 250, l&apos;agence donne une belle visibilité au tennis féminin professionnel.
        </p>

        <h2 className="academic-h1">
          2.4 L&apos;Environnement Technologique : Vidéo en Direct et Outils Numériques
        </h2>

        <p>
          La technologie change aussi la façon d&apos;organiser les événements sportifs. Le développement du streaming sur Internet (OTT) et des réseaux sociaux oblige les organisateurs à produire très vite des vidéos courtes et faciles à partager. Grâce à l&apos;intégration de TV Sport Events, Sport Plus Conseil possède un vrai avantage : elle filme et réalise ses propres images en direct, au niveau demandé par les chaînes françaises (beIN Sports, L&apos;Équipe) et par les circuits internationaux WTA et NBA.
        </p>

        <p>
          Dans les salles, le numérique améliore aussi l&apos;accueil du public. La billetterie est désormais entièrement numérique sur smartphone, ce qui accélère l&apos;entrée de milliers de spectateurs. Sur les terrains, l&apos;utilisation d&apos;outils modernes (caméras du système Hawk-Eye à l&apos;Open de Rouen, écrans géants LED synchronisés et sono de qualité) rend le spectacle plus vivant tout en garantissant un arbitrage juste et un meilleur confort pour tous.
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
