import React from 'react'

interface DossierPageProps {
  id?: string
  pageNumber: number
  totalPages: number
}

export const DossierPageRiskStrategy: React.FC<DossierPageProps> = ({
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
        <span className="italic whitespace-nowrap shrink-0">Partie 4 : Gestion des Risques &amp; Pilotage</span>
      </div>

      {/* Corps du texte */}
      <div className="academic-body flex-1 flex flex-col justify-start">
        <h2 className="academic-h1">
          4.11 Maîtrise des Risques Opérationnels, Climatiques et Sécuritaires
        </h2>

        <p>
          Organiser des événements sportifs expose Sport Plus Conseil à des risques extérieurs qui peuvent menacer le bon déroulement d&apos;une compétition. Sur les courses en extérieur comme le Seine-Marathon 76, la météo (canicule, tempête) ou un problème sanitaire obligent à prévoir des plans de secours et à souscrire des assurances annulation coûteuses, mais nécessaires pour protéger les finances de l&apos;entreprise.
        </p>

        <p>
          À cette dimension climatique s&apos;ajoute la gestion rigoureuse du risque sécuritaire dans les enceintes fermées de grande capacité (Accor Arena, Kindarena). La coordination avec les services préfectoraux, le respect des arrêtés de sécurité publique et le recours exclusif à des sociétés de gardiennage agréées CNAPS constituent des prérequis non négociables qui engagent la responsabilité pénale et civile des dirigeants de l&apos;agence.
        </p>

        <h2 className="academic-h1">
          4.12 Pilotage Financier, Trésorerie et Couverture du Risque de Change
        </h2>

        <p>
          Sur le plan financier, Sport Plus Conseil doit gérer des rentrées d&apos;argent très irrégulières selon les mois. Les premières dépenses (acomptes pour les salles, garanties aux fédérations, matériel technique) arrivent souvent plusieurs mois avant la vente des billets. La solidité financière de l&apos;agence et une gestion sérieuse de sa trésorerie lui permettent de passer ces caps sans mettre en danger son activité.
        </p>

        <p>
          Enfin, l&apos;exposition internationale de l&apos;agence via la NBA et le circuit WTA introduit une contrainte financière spécifique : le risque de change entre le dollar américain et l&apos;euro. Les dotations officielles (Prize Money WTA) et certains engagements contractuels étant libellés en dollars, la direction financière recourt à des mécanismes de couverture de change à terme afin de figer ses coûts prévisionnels et de sécuriser la marge nette de chaque édition face à la volatilité des marchés monétaires.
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
