import React from 'react'

interface DossierPageProps {
  id?: string
  pageNumber: number
  totalPages: number
}

export const DossierPageStakeholdersMatrix: React.FC<DossierPageProps> = ({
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
        <span className="italic whitespace-nowrap shrink-0">Partie 3 : Matrice Pouvoir / Intérêt</span>
      </div>

      {/* Corps du texte */}
      <div className="academic-body flex-1 flex flex-col justify-start">
        <h2 className="academic-h1">
          3.7 Hiérarchisation selon la Matrice Pouvoir / Intérêt (Modèle de Mendelow)
        </h2>

        <p>
          Pour opérationnaliser la théorie des parties prenantes de Freeman (1984), la matrice Pouvoir / Intérêt (Mendelow) permet de classer les acteurs gravitant autour de Sport Plus Conseil selon leur capacité d&apos;influence décisionnelle et leur degré d&apos;implication dans les projets de l&apos;agence. Cette segmentation guide l&apos;allocation du temps managérial et des ressources relationnelles de la direction.
        </p>

        <div className="overflow-hidden border border-gray-400 my-2">
          <table className="w-full text-[9.5pt] leading-[1.3] border-collapse">
            <thead>
              <tr className="bg-gray-100 border-b border-gray-400 text-left">
                <th className="p-1.5 border-r border-gray-300 font-bold">Quadrant Mendelow</th>
                <th className="p-1.5 border-r border-gray-300 font-bold">Acteurs clés identifiés</th>
                <th className="p-1.5 font-bold">Posture relationnelle de SPC</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-300">
                <td className="p-1.5 border-r border-gray-300 font-semibold">Pouvoir élevé / Intérêt élevé (Acteurs clés)</td>
                <td className="p-1.5 border-r border-gray-300">LNB, WTA, NBA, Métropole de Rouen, Capfinances</td>
                <td className="p-1.5">Co-construction étroite, reporting continu et gouvernance partagée.</td>
              </tr>
              <tr className="border-b border-gray-300">
                <td className="p-1.5 border-r border-gray-300 font-semibold">Pouvoir élevé / Intérêt faible (À satisfaire)</td>
                <td className="p-1.5 border-r border-gray-300">Préfecture, CNAPS, gestionnaires d&apos;arénas (Accor Arena)</td>
                <td className="p-1.5">Conformité réglementaire irréprochable, anticipation des cahiers des charges.</td>
              </tr>
              <tr className="border-b border-gray-300">
                <td className="p-1.5 border-r border-gray-300 font-semibold">Pouvoir faible / Intérêt élevé (À informer)</td>
                <td className="p-1.5 border-r border-gray-300">Supporters RMB, coureurs Seine-Marathon, 800 bénévoles</td>
                <td className="p-1.5">Animation communautaire digitale, fidélisation et valorisation de l&apos;expérience.</td>
              </tr>
              <tr>
                <td className="p-1.5 border-r border-gray-300 font-semibold">Pouvoir faible / Intérêt faible (À surveiller)</td>
                <td className="p-1.5 border-r border-gray-300 font-semibold">Grand public non-pratiquant, presse généraliste</td>
                <td className="p-1.5">Veille d&apos;image et communication institutionnelle ponctuelle.</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2 className="academic-h1">
          3.8 Gestion des Tensions et Alignement des Intérêts Multi-Acteurs
        </h2>

        <p>
          En tant qu&apos;organisation de niveau 2, Sport Plus Conseil joue un rôle d&apos;intermédiation stratégique : elle doit simultanément satisfaire les exigences sportives et protocolaires des ayants droit de niveau 1 (WTA, NBA, LNB), les objectifs d&apos;attractivité territoriale des élus normands et les attentes de retour sur investissement des partenaires privés. La solidité des relations interpersonnelles entretenues par Gaëtan Muller et Pascal Biojout constitue le liant indispensable pour arbitrer ces intérêts parfois divergents sans compromettre l&apos;équilibre financier des opérations.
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
