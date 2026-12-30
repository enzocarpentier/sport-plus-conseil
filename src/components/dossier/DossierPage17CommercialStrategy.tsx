import React from 'react'

interface DossierPageProps {
  id?: string
  pageNumber: number
  totalPages: number
}

export const DossierPage17CommercialStrategy: React.FC<DossierPageProps> = ({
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
        <span className="italic whitespace-nowrap shrink-0">Partie 4 : Stratégie Commerciale &amp; B2B</span>
      </div>

      {/* Corps du texte */}
      <div className="academic-body flex-1 flex flex-col justify-start">
        <h2 className="academic-h1">
          4.3 Architecture des Revenus Marchands et Valorisation des Espaces Publicitaires
        </h2>

        <p>
          La stratégie commerciale de Sport Plus Conseil s’appuie sur plusieurs sources de revenus complémentaires : la vente de billets au grand public, le sponsoring et la vente d’espaces publicitaires. Pour la billetterie, l’agence adapte ses prix en fonction de la demande (<em>yield management</em>), de l’heure des matchs et de l’affiche proposée, tout en gardant des places à petits prix pour remplir les tribunes.
        </p>

        <p>
          En distinguant les recettes du jour de match (billets, buvettes) et celles hors jour de match (opérations de marque), l’agence a signé un contrat de naming avec Capfinances pour le tournoi WTA de Rouen (pratique étudiée par l’Observatoire du Naming du Centre de droit et d’économie du sport (CDES) de Limoges). Elle gère aussi ses propres panneaux LED autour des terrains et des incrustations à l’écran via TV Sport Events, ce qui offre une visibilité complémentaire aux marques.
        </p>

        <h2 className="academic-h1">
          4.4 Les Espaces VIP B2B : Le Cœur de la Rentabilité et de l’Indépendance
        </h2>

        <p>
          Le principal moteur financier de Sport Plus Conseil vient des offres d’accueil VIP pour les entreprises (B2B). Aujourd’hui, les sociétés ne veulent plus seulement des places en tribune, mais des espaces conviviaux pour inviter leurs clients ou récompenser leurs salariés. L’agence propose donc des formules complètes : loges privées avec belle vue sur le terrain, repas préparés par des chefs locaux, accès aux coulisses et places privilégiées au bord du court ou du parquet.
        </p>

        <p>
          Ces offres VIP génèrent de bonnes marges qui permettent à l’agence de moins dépendre de l’argent public. Alors que beaucoup d’événements sportifs locaux dépendent fortement des subventions des villes ou des régions, Sport Plus Conseil cherche à augmenter la part de ses revenus privés (sponsors et VIP). Cela protège l’agence si les budgets publics baissent et lui laisse une vraie liberté de décision.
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
