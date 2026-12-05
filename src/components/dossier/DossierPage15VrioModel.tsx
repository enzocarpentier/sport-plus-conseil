import React from 'react'

interface DossierPageProps {
  id?: string
  pageNumber: number
  totalPages: number
}

export const DossierPage15VrioModel: React.FC<DossierPageProps> = ({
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
        <span className="italic whitespace-nowrap shrink-0">Partie 3 : Modèle VRIO de Jay Barney</span>
      </div>

      {/* Corps du texte */}
      <div className="academic-body flex-1 flex flex-col justify-start">
        <h2 className="academic-h1">
          3.11 Le Modèle VRIO de Jay Barney (1991) Appliqué à l&apos;Agence Sport Plus Conseil
        </h2>

        <p>
          Pour savoir si les atouts d&apos;une entreprise lui donnent un avantage temporaire ou durable face à ses concurrents, Jay Barney (1991) a créé la méthode VRIO, basée sur quatre questions simples : la ressource a-t-elle de la Valeur (V) ? Est-elle Rare (R) ? Est-elle difficile à Imiter (I) ? Et l&apos;entreprise est-elle bien Organisée (O) pour l&apos;utiliser ? Ce test permet d&apos;évaluer la vraie solidité de Sport Plus Conseil.
        </p>

        <p>
          Le critère de la Valeur (V) est validé : grâce à son savoir-faire et à son réseau, l&apos;agence obtient de grands contrats comme le tournoi WTA 250 de Rouen ou le match NBA à Paris, tout en gardant une longueur d&apos;avance sur ses concurrents locaux. Le critère de la Rareté (R) est lui aussi rempli : en France, très peu d&apos;agences indépendantes savent à la fois gérer de grandes salles internationales et produire elles-mêmes leurs images TV en direct via TV Sport Events.
        </p>

        <h2 className="academic-h1">
          3.12 Difficulté à Imiter, Organisation et Avantage Durable
        </h2>

        <p>
          Le critère d&apos;Inimitabilité (I) est le point le plus fort de Sport Plus Conseil. Selon Barney, un concurrent ne peut pas copier facilement ce qui s&apos;est construit avec le temps et les relations humaines. La confiance gagnée depuis 1996 auprès des ligues et des villes, la légitimité de Gaëtan Muller dans le basket mondial et la fidélité des centaines de bénévoles normands ne s&apos;achètent pas du jour au lendemain : une agence extérieure qui arrive pour un seul week-end ne peut pas mobiliser un tel collectif humain sur le terrain.
        </p>

        <p>
          Enfin, le critère d&apos;Organisation (O) vérifie si l&apos;entreprise est bien structurée pour profiter de ses atouts. Grâce à sa petite taille, à ses décisions rapides et à l&apos;autonomie de ses équipes, Sport Plus Conseil évite la lenteur administrative des grands groupes. Comme elle remplit les quatre critères VRIO (V, R, I et O), l&apos;agence possède un avantage concurrentiel solide et durable sur le marché des événements sportifs haut de gamme.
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
