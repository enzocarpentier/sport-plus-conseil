import React from 'react'

interface DossierPageProps {
  id?: string
  pageNumber: number
  totalPages: number
}

export const DossierPage16SportStrategy: React.FC<DossierPageProps> = ({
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
        <span className="italic whitespace-nowrap shrink-0">Partie 4 : Stratégie Sportive de l’Agence</span>
      </div>

      {/* Corps du texte */}
      <div className="academic-body flex-1 flex flex-col justify-start">
        <h2 className="academic-h1">
          4.1 Opérateur d’Élite pour Ayants Droit Mondiaux et Ingénierie de la Performance
        </h2>

        <p>
          Les choix de Sport Plus Conseil reposent sur trois axes qui se complètent : la stratégie sportive (organiser des événements de haut niveau), la stratégie commerciale (vendre des espaces VIP) et la stratégie locale et sociale (travailler avec les collectivités et s’engager en RSE). Ces trois axes se renforcent mutuellement : la qualité sportive attire les entreprises, dont les budgets financent l’ancrage local.
        </p>

        <p>
          Sur le terrain, cette exigence sportive se voit dans la technique : pour l’Open de Rouen au Kindarena, l’agence installe en quelques jours une terre battue en salle chauffée aux normes de la WTA. Pour les NBA Paris Games et le All Star Game à l’Accor Arena, elle pose des parquets en bois agréés par la NBA et la FIBA. Elle gère aussi un accueil haut de gamme pour les athlètes (hôtels, transport privé, zones de récupération), ce qui lui assure la confiance des joueuses et des équipes.
        </p>

        <h2 className="academic-h1">
          4.2 Le Lien avec un Club : le Rachat des Dragons de Rouen (RHE 76)
        </h2>

        <p>
          L’agence a franchi un nouveau cap avec la reprise du club de hockey Rouen Hockey Élite 76 (les Dragons de Rouen) par Gaëtan Muller et Charles Roche. L’opération s’est faite en deux temps (voir 1.4) : 30 % du capital en avril 2024, puis 76 % le 11 juin 2025, avant la présidence de Gaëtan Muller le 23 juin 2025 et la vice-présidence de Charles Roche (France 3 Régions, 2024 ; Paris Normandie, 2025 ; ICI, 2025).
        </p>

        <p>
          Ce rapprochement profite aux deux côtés : les équipes de Sport Plus Conseil apportent leur savoir-faire en spectacle (« sportainment », jeux de lumière et vidéo avec TV Sport Events) lors des matchs à la patinoire de l’Île Lacroix. En retour, le club offre à l’agence un lien permanent avec des supporters fidèles toute l’année, ce qui permet de tester de nouvelles offres commerciales et de renforcer sa place en Normandie. Le club porte aussi des actions sociétales, comme l’École Jaune et Noir (voir 4.8).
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
