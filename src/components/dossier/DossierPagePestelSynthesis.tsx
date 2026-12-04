import React from 'react'

interface DossierPageProps {
  id?: string
  pageNumber: number
  totalPages: number
}

export const DossierPagePestelSynthesis: React.FC<DossierPageProps> = ({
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
        <span className="italic whitespace-nowrap shrink-0">Partie 2 : Synthèse PESTEL &amp; Variables Pivots</span>
      </div>

      {/* Corps du texte */}
      <div className="academic-body flex-1 flex flex-col justify-start">
        <h2 className="academic-h1">
          2.7 Hiérarchisation des Variables Macro-Environnementales (Matrice d&apos;Impact)
        </h2>

        <p>
          Au terme de l&apos;examen des six dimensions du modèle PESTEL, l&apos;exercice stratégique consiste à dépasser le simple inventaire descriptif pour hiérarchiser les facteurs selon deux critères : leur probabilité d&apos;évolution incertaine et l&apos;intensité de leur impact structurel sur la rentabilité de Sport Plus Conseil. Ce filtrage permet d&apos;isoler les variables pivots qui conditionnent directement la trajectoire de l&apos;agence à horizon 2030.
        </p>

        <div className="overflow-hidden border border-gray-400 my-2">
          <table className="w-full text-[9.5pt] leading-[1.3] border-collapse">
            <thead>
              <tr className="bg-gray-100 border-b border-gray-400 text-left">
                <th className="p-1.5 border-r border-gray-300 font-bold">Variable PESTEL</th>
                <th className="p-1.5 border-r border-gray-300 font-bold">Impact sur SPC</th>
                <th className="p-1.5 border-r border-gray-300 font-bold">Incertitude</th>
                <th className="p-1.5 font-bold">Statut stratégique</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-300">
                <td className="p-1.5 border-r border-gray-300 font-semibold">Budgets des collectivités (P)</td>
                <td className="p-1.5 border-r border-gray-300">Très élevé</td>
                <td className="p-1.5 border-r border-gray-300">Élevée</td>
                <td className="p-1.5 font-semibold">Variable pivot critique</td>
              </tr>
              <tr className="border-b border-gray-300">
                <td className="p-1.5 border-r border-gray-300 font-semibold">Inflation coûts &amp; taux USD/EUR (E)</td>
                <td className="p-1.5 border-r border-gray-300">Élevé</td>
                <td className="p-1.5 border-r border-gray-300">Élevée</td>
                <td className="p-1.5 font-semibold">Variable pivot critique</td>
              </tr>
              <tr className="border-b border-gray-300">
                <td className="p-1.5 border-r border-gray-300 font-semibold">Appétence sportainment &amp; running (S)</td>
                <td className="p-1.5 border-r border-gray-300">Élevé</td>
                <td className="p-1.5 border-r border-gray-300">Faible</td>
                <td className="p-1.5">Tendance lourde favorable</td>
              </tr>
              <tr className="border-b border-gray-300">
                <td className="p-1.5 border-r border-gray-300 font-semibold">Normes RSE et mobilité durable (Ecol.)</td>
                <td className="p-1.5 border-r border-gray-300">Moyen à élevé</td>
                <td className="p-1.5 border-r border-gray-300">Faible</td>
                <td className="p-1.5">Contrainte structurante</td>
              </tr>
              <tr>
                <td className="p-1.5 border-r border-gray-300 font-semibold">Sécurité privée et loi Évin (L)</td>
                <td className="p-1.5 border-r border-gray-300">Élevé</td>
                <td className="p-1.5 border-r border-gray-300">Moyenne</td>
                <td className="p-1.5">Risque réglementaire majeur</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2 className="academic-h1">
          2.8 Synthèse des Opportunités et Menaces Macro-Environnementales
        </h2>

        <p>
          Le croisement de ces variables révèle une asymétrie majeure : si les tendances socioculturelles (essor du running populaire, féminisation du spectacle sportif, digitalisation de la billetterie) créent un terreau de croissance durable, les facteurs politico-économiques constituent la principale source de vulnérabilité. La contraction des dotations publiques post-Paris 2024 combinée à la hausse des coûts énergétiques des arénas impose à Sport Plus Conseil de réduire progressivement sa dépendance aux subventions directes en augmentant la part des recettes marchandes B2B.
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
