import React from 'react'

interface DossierPageProps {
  id?: string
  pageNumber: number
  totalPages: number
}

export const DossierPageRoadmap: React.FC<DossierPageProps> = ({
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
        <span className="italic whitespace-nowrap shrink-0">Partie 5 : Feuille de Route 2026-2030</span>
      </div>

      {/* Corps du texte */}
      <div className="academic-body flex-1 flex flex-col justify-start">
        <h2 className="academic-h1">
          5.3 Recommandations Opérationnelles et Plan d&apos;Action 2026-2030
        </h2>

        <p>
          À l&apos;issue de ce diagnostic stratégique complet, la pérennisation de l&apos;avantage concurrentiel de Sport Plus Conseil suppose de transformer ses atouts historiques en leviers de croissance structurés. La feuille de route ci-dessous hiérarchise quatre chantiers prioritaires à déployer sur l&apos;horizon 2026-2030 pour réduire les vulnérabilités identifiées (dépendance à la commande publique, personnalisation du leadership) tout en captant de nouvelles marges.
        </p>

        <div className="overflow-hidden border border-gray-400 my-2">
          <table className="w-full text-[9.5pt] leading-[1.3] border-collapse">
            <thead>
              <tr className="bg-gray-100 border-b border-gray-400 text-left">
                <th className="p-1.5 border-r border-gray-300 font-bold">Horizon</th>
                <th className="p-1.5 border-r border-gray-300 font-bold">Chantier stratégique</th>
                <th className="p-1.5 font-bold">Actions concrètes et indicateurs</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-300">
                <td className="p-1.5 border-r border-gray-300 font-semibold">Court terme (2026-2027)</td>
                <td className="p-1.5 border-r border-gray-300">Valorisation CRM &amp; B2B</td>
                <td className="p-1.5">Unifier les bases de données coureurs et spectateurs et lancer des offres hospitalités multi-événements à l&apos;année.</td>
              </tr>
              <tr className="border-b border-gray-300">
                <td className="p-1.5 border-r border-gray-300 font-semibold">Moyen terme (2027-2028)</td>
                <td className="p-1.5 border-r border-gray-300">Autonomie financière &amp; RSE</td>
                <td className="p-1.5">Porter la part des recettes privées à plus de 75 % sur les actifs normands et obtenir une certification ISO 20121.</td>
              </tr>
              <tr>
                <td className="p-1.5 border-r border-gray-300 font-semibold">Long terme (2028-2030)</td>
                <td className="p-1.5 border-r border-gray-300">Transmission &amp; Expansion</td>
                <td className="p-1.5">Structurer une seconde ligne de direction opérationnelle et dupliquer le modèle WTA/running sur un nouveau territoire.</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2 className="academic-h1">
          5.4 Conclusion Générale : L&apos;Équilibre Singulier de la PME Événementielle
        </h2>

        <p>
          Le cas de Sport Plus Conseil illustre avec acuité la spécificité des organisations sportives de niveau 2 : dépourvues de monopole fédéral, elles doivent en permanence légitimer leur place par l&apos;excellence d&apos;exécution et l&apos;innovation commerciale. En conjuguant l&apos;agilité d&apos;une PME ancrée en Normandie, l&apos;intégration audiovisuelle via TV Sport Events et la maîtrise des plus hauts standards internationaux (NBA, WTA, LNB), l&apos;agence démontre qu&apos;un acteur indépendant peut prospérer durablement face aux géants intégrés du secteur.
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
