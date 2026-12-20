import React from 'react'

interface DossierPageProps {
  id?: string
  pageNumber: number
  totalPages: number
}

export const DossierPage07PestelPolEco: React.FC<DossierPageProps> = ({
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
        <span className="italic whitespace-nowrap shrink-0">Partie 2 : PESTEL (Politique &amp; Économique)</span>
      </div>

      {/* Corps du texte */}
      <div className="academic-body flex-1 flex flex-col justify-start">
        <h2 className="academic-h1">
          2.1 L&apos;Environnement Politique : Dynamiques Post-Paris 2024 et Commande Publique
        </h2>

        <p>
          Pour analyser l&apos;environnement d&apos;une organisation sportive de niveau 2 comme Sport Plus Conseil, la méthode PESTEL est très adaptée : comme il s&apos;agit d&apos;une entreprise privée qui ne fixe pas les règles du marché, elle dépend directement de son environnement. Les facteurs politiques jouent d&apos;abord un rôle très important en France. Si les Jeux de Paris 2024 ont donné un élan au sport, la période qui suit est marquée par des coupes budgétaires, ce qui pousse l&apos;État et les collectivités à revoir leurs subventions pour les événements privés.
        </p>

        <p>
          Pour Sport Plus Conseil, cet aspect politique passe par des liens très forts avec les élus locaux (Métropole de Rouen Normandie et Région Normandie pour le Seine-Marathon 76 et l&apos;Open de tennis). Les collectivités attendent en retour des résultats concrets : dynamiser le territoire, favoriser l&apos;inclusion sociale et valoriser l&apos;image locale. L&apos;agence doit donc respecter les règles des marchés publics et anticiper les changements liés aux élections locales.
        </p>

        <h2 className="academic-h1">
          2.2 L&apos;Environnement Économique : Budgets B2B, Inflation et Taux de Change
        </h2>

        <p>
          Sur le plan économique, les entreprises font des choix plus sélectifs pour leurs dépenses de communication. Elles continuent d&apos;investir dans les espaces VIP et les relations publiques pour inviter leurs clients, mais elles réduisent le sponsoring classique. Sport Plus Conseil crée donc des offres sur mesure pour fidéliser les dirigeants au All Star Game et à l&apos;Open Capfinances, ce qui lui assure de bonnes marges indispensables à son équilibre financier.
        </p>

        <p>
          En même temps, le secteur subit une hausse générale des coûts : loyers plus élevés des grandes salles (Accor Arena, Kindarena), coût de l&apos;énergie (chauffage pour la terre battue en salle), logistique et sécurité privée agréée CNAPS. À cela s&apos;ajoute un risque financier souvent oublié : le taux de change Dollar / Euro. Comme les contrats NBA et les primes officielles WTA (Prize Money en dollars américains) sont payées en dollars, l&apos;agence doit se protéger contre les variations de change pour préserver ses marges.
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
