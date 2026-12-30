import React from 'react'

interface DossierPageProps {
  id?: string
  pageNumber: number
  totalPages: number
}

export const DossierPage22RseDrivers: React.FC<DossierPageProps> = ({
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
        <span className="italic whitespace-nowrap shrink-0">Partie 4 : Ce qui Pousse l’Agence à S’Engager</span>
      </div>

      {/* Corps du texte */}
      <div className="academic-body flex-1 flex flex-col justify-start">
        <h2 className="academic-h1">
          4.9 Quatre Moteurs de l’Engagement Sociétal
        </h2>

        <p>
          Les actions sociétales de Sport Plus Conseil ne sont pas seulement un choix moral : elles répondent à des pressions et à des intérêts précis. Le premier moteur est le financement public. Le Seine-Marathon 76 a été créé à l’initiative du Département de la Seine-Maritime et l’Open de Rouen associe la Métropole Rouen Normandie comme partenaire titre (site de l’agence ; site du tournoi, 2023). Les collectivités qui versent des subventions, prêtent leurs salles ou ferment la voirie attendent en retour des retombées pour le territoire et des engagements sociaux et environnementaux.
        </p>

        <p>
          Le deuxième moteur vient des partenaires. La fondation Engie finance « Les As du Cœur » et choisit Fête le Mur ; la Matmut, partenaire du club depuis plus de vingt ans, structure ses actions avec les Dragons autour de son programme « Le Sport Très Collectif » (site du club, 2026). Les sponsors ne paient pas seulement une visibilité : ils achètent une image responsable et associent leur nom à des causes. Pour l’agence, ces partenariats financent des actions qu’elle ne pourrait pas porter seule.
        </p>

        <p>
          Le troisième moteur tient aux dirigeants et à leurs attaches locales. Gaëtan Muller, né à Rouen, est revenu prendre la présidence du club de sa ville (L’Équipe, 12 août 2025) ; Charles Roche, directeur de l’Open de Rouen, insiste sur un tournoi « accessible, chaleureux, où l’on peut venir en famille » (site du tournoi, février 2026). Le tennis fauteuil et Fête le Mur relèvent de la volonté de l’organisation, dans la ligne des valeurs affichées par l’agence (site de l’agence).
        </p>

        <p>
          Le quatrième moteur est stratégique. En se rendant utile aux collectivités, aux clubs de quartier et aux sponsors, l’agence se différencie des grandes agences et prépare ses renouvellements de subventions et son projet de nouvelle patinoire, dont le financement sera en partie public (ICI, 2025). Il n’existe toutefois pas de rapport RSE consolidé de Sport Plus Conseil, ni de bilan carbone publié : les actions sont dispersées par événement et aucun montant global n’est disponible. Cette absence de bilan commun est la principale limite de l’engagement affiché.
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
