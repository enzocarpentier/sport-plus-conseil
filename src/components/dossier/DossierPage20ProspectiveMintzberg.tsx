import React from 'react'

interface DossierPageProps {
  id?: string
  pageNumber: number
  totalPages: number
}

export const DossierPage20ProspectiveMintzberg: React.FC<DossierPageProps> = ({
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
        <span className="uppercase tracking-wide whitespace-nowrap shrink-0">Stratégie des OS : Cas Sport Plus Conseil</span>
        <span className="italic whitespace-nowrap shrink-0">Partie 5 : Prospective &amp; Fable de Mintzberg</span>
      </div>

      {/* Corps du texte */}
      <div className="academic-body flex-1 flex flex-col justify-start">
        <h2 className="academic-h1">
          5.1 Tendances Prospectives du Secteur : Hybridation Numérique et Défis Climatiques
        </h2>

        <p>
          Pour préparer l’avenir jusqu’en 2030, le secteur des événements sportifs va connaître deux grands changements. Le premier est le développement du numérique autour de l’expérience des fans. Le spectacle ne s’arrête plus à la fin du match : il continue sur les téléphones et les réseaux sociaux. Grâce à TV Sport Events, Sport Plus Conseil est bien placée pour proposer des vidéos des coulisses et des formats courts qui attirent un public plus jeune.
        </p>

        <p>
          Le deuxième grand défi des dix prochaines années sera la transition écologique. Les villes et les sponsors vont demander des bilans carbone précis pour continuer à financer les événements. L’agence devra donc renforcer l’organisation écologique du Seine-Marathon et réduire la consommation d’énergie des installations temporaires au Kindarena et à l’Accor Arena pour garder le soutien du public et des élus.
        </p>

        <h2 className="academic-h1">
          5.2 La Fable de Mintzberg et la « Reliance » d’Edgar Morin : Relier Environnement, Modèle d’Affaires et Stratégies
        </h2>

        <p>
          Pour conclure cette analyse, on peut croiser la fable des aveugles et de l’éléphant rapportée par Henry Mintzberg, Bruce Ahlstrand et Joseph Lampel (2009) avec le principe de « reliance » d’Edgar Morin (1990). Dans la fable, chaque aveugle touche une seule partie de l’éléphant (la patte, la trompe, la queue) et passe à côté de l’animal entier. De la même façon, la pensée complexe de Morin invite à relier les éléments entre eux plutôt qu’à les étudier séparément.
        </p>

        <p>
          Appliquée à Sport Plus Conseil, cette lecture systémique montre que l’environnement, le modèle d’affaires et les stratégies s’alimentent mutuellement. D’un côté, la stratégie média (TV Sport Events), les offres VIP et la RSE renforcent directement le modèle d’affaires en attirant les sponsors et en rassurant les collectivités. De l’autre, une tension subsiste entre l’ambition internationale (WTA, NBA) et la dépendance aux subventions publiques ou au réseau personnel des fondateurs. Tenir ensemble l’agilité d’une PME et ces choix stratégiques explique la réussite du groupe depuis 1996.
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
