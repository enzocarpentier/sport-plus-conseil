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
        <span className="uppercase tracking-wide whitespace-nowrap shrink-0">Stratégie des OS : Cas Sport Plus Conseil</span>
        <span className="italic whitespace-nowrap shrink-0">Partie 5 : Prospective &amp; Fable de Mintzberg</span>
      </div>

      {/* Corps du texte */}
      <div className="academic-body flex-1 flex flex-col justify-start">
        <h2 className="academic-h1">
          5.1 Tendances Prospectives du Secteur : Hybridation Digitale et Défis Climatiques
        </h2>

        <p>
          Pour préparer l&apos;avenir jusqu&apos;en 2030, le secteur des événements sportifs va connaître deux grands changements. Le premier est le développement du numérique autour de l&apos;expérience des fans. Le spectacle ne s&apos;arrête plus à la fin du match : il continue sur les téléphones et les réseaux sociaux. Grâce à TV Sport Events, Sport Plus Conseil est bien placée pour proposer des vidéos des coulisses et des formats courts qui attirent un public plus jeune.
        </p>

        <p>
          Le deuxième grand défi des dix prochaines années sera la transition écologique. Les villes et les sponsors vont demander des bilans carbone précis pour continuer à financer les événements. L&apos;agence devra donc renforcer l&apos;organisation écologique du Seine-Marathon et réduire la consommation d&apos;énergie des installations temporaires au Kindarena et à l&apos;Accor Arena pour garder le soutien du public et des élus.
        </p>

        <h2 className="academic-h1">
          5.2 La Fable de Mintzberg : Voir l&apos;Entreprise dans son Ensemble
        </h2>

        <p>
          Pour conclure cette analyse, on peut s&apos;appuyer sur la célèbre fable des aveugles et de l&apos;éléphant, racontée par Henry Mintzberg, Bruce Ahlstrand et Joseph Lampel (2009) dans <em>Safari en pays stratégie</em>. Plusieurs aveugles touchent un éléphant pour le décrire : celui qui touche la patte pense à un arbre, celui qui touche la trompe voit un serpent, et celui qui tient la queue décrit une corde. Chacun décrit une petite partie de la réalité, mais personne ne comprend l&apos;animal en entier.
        </p>

        <p>
          Appliquée au management, cette histoire montre qu&apos;il ne faut pas résumer une entreprise à un seul aspect. Réduire Sport Plus Conseil uniquement à sa logistique, à ses espaces VIP ou à sa production vidéo ferait passer à côté de l&apos;essentiel. Si l&apos;agence réussit depuis 1996, c&apos;est parce qu&apos;elle combine tout cela à la fois : la rapidité d&apos;une PME, la maîtrise du terrain, des revenus privés solides, un fort ancrage en Normandie et des valeurs sociales. C&apos;est cette vision d&apos;ensemble qui lui permet de tenir tête aux géants du secteur.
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
