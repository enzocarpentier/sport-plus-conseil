import React from 'react'

interface DossierPageProps {
  id?: string
  pageNumber: number
  totalPages: number
}

export const DossierPageTowsOperational: React.FC<DossierPageProps> = ({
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
        <span className="italic whitespace-nowrap shrink-0">Partie 2 : Déploiement Matrice TOWS</span>
      </div>

      {/* Corps du texte */}
      <div className="academic-body flex-1 flex flex-col justify-start">
        <h2 className="academic-h1">
          2.13 Traduction Opérationnelle de la Matrice TOWS par Actif Stratégique
        </h2>

        <p>
          Pour transformer le diagnostic SWOT en décisions concrètes, l&apos;approche TOWS consiste à croiser systématiquement les facteurs internes et externes afin de formuler quatre familles de stratégies actionnables. Appliquée aux quatre actifs piliers de Sport Plus Conseil, cette matrice met en évidence la cohérence globale du portefeuille tout en ciblant les chantiers prioritaires d&apos;optimisation.
        </p>

        <div className="overflow-hidden border border-gray-400 my-2">
          <table className="w-full text-[9.5pt] leading-[1.3] border-collapse">
            <thead>
              <tr className="bg-gray-100 border-b border-gray-400 text-left">
                <th className="p-1.5 border-r border-gray-300 font-bold">Axe TOWS</th>
                <th className="p-1.5 border-r border-gray-300 font-bold">Logique stratégique</th>
                <th className="p-1.5 font-bold">Application concrète chez SPC</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-300">
                <td className="p-1.5 border-r border-gray-300 font-semibold">SO (Offensif)</td>
                <td className="p-1.5 border-r border-gray-300">Forces x Opportunités</td>
                <td className="p-1.5">Capitaliser sur le label WTA 250 et la vague du sport féminin pour attirer des sponsors nationaux à forte marge.</td>
              </tr>
              <tr className="border-b border-gray-300">
                <td className="p-1.5 border-r border-gray-300 font-semibold">WO (Ajustement)</td>
                <td className="p-1.5 border-r border-gray-300">Faiblesses x Opportunités</td>
                <td className="p-1.5">Utiliser la base de données clients (CRM) du Seine-Marathon 76 (plus de 10 000 coureurs) pour automatiser la vente additionnelle d&apos;offres B2C/B2B.</td>
              </tr>
              <tr className="border-b border-gray-300">
                <td className="p-1.5 border-r border-gray-300 font-semibold">ST (Défensif)</td>
                <td className="p-1.5 border-r border-gray-300">Forces x Menaces</td>
                <td className="p-1.5">S&apos;appuyer sur TV Sport Events et l&apos;expertise Accor Arena pour verrouiller les contrats LNB face aux grands groupes.</td>
              </tr>
              <tr>
                <td className="p-1.5 border-r border-gray-300 font-semibold">WT (Survie)</td>
                <td className="p-1.5 border-r border-gray-300">Faiblesses x Menaces</td>
                <td className="p-1.5">Réduire la dépendance aux subventions normandes en diversifiant les revenus privés sur le Rouen Métropole Basket.</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2 className="academic-h1">
          2.14 Arbitrages Prioritaires entre Croissance Externe et Sécurisation des Marges
        </h2>

        <p>
          La lecture croisée des quadrants TOWS démontre que l&apos;urgence stratégique pour Sport Plus Conseil ne réside pas dans une course effrénée au volume d&apos;événements, qui diluerait ses équipes permanentes et accroîtrait son besoin en fonds de roulement. La priorité absolue consiste à activer les stratégies offensives (SO) et d&apos;ajustement (WO) sur les actifs existants, notamment en maximisant la valeur unitaire des loges VIP sur l&apos;Open Capfinances et le All Star Game, tout en structurant la transmission managériale interne afin de limiter le risque lié à la forte personnalisation de la direction.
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
