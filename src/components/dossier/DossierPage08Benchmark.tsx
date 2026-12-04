import React from 'react'

interface DossierPageProps {
  id?: string
  pageNumber: number
  totalPages: number
}

export const DossierPage08Benchmark: React.FC<DossierPageProps> = ({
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
        <span className="italic whitespace-nowrap shrink-0">Partie 1 : Benchmark &amp; Positionnement</span>
      </div>

      {/* Corps du texte */}
      <div className="academic-body flex-1 flex flex-col justify-start">
        <h2 className="academic-h1">
          1.9 Positionnement Concurrentiel sur le Marché Français des Agences
        </h2>

        <p>
          Le marché français de l&apos;événementiel et du marketing sportif présente une structure fortement polarisée. D&apos;un côté opèrent des groupes internationaux et filiales de grands conglomérats médias ou BTP, tels qu&apos;Amaury Sport Organisation (ASO), GL Events ou Sportfive, qui disposent de capacités financières massives pour sécuriser des droits mondiaux ou gérer des enceintes d&apos;envergure olympique. De l&apos;autre gravitent de nombreuses agences locales généralistes ou micro-structures spécialisées dans l&apos;activation de marque ponctuelle, dépourvues de capacité de production autonome.
        </p>

        <p>
          Sport Plus Conseil occupe un positionnement stratégique singulier de PME indépendante experte. Sans rivaliser frontalement avec ASO sur les méga-événements planétaires, l&apos;agence surclasse les acteurs locaux par sa maîtrise complète de la chaîne de valeur événementielle et audiovisuelle, et par sa capacité à piloter des contrats exigeants avec la NBA, la WTA ou la LNB.
        </p>

        <h2 className="academic-h1">
          1.10 Analyse Comparative des Acteurs du Secteur (Benchmark)
        </h2>

        <div className="overflow-hidden border border-gray-400 my-2">
          <table className="w-full text-[9.5pt] leading-[1.3] border-collapse">
            <thead>
              <tr className="bg-gray-100 border-b border-gray-400 text-left">
                <th className="p-1.5 border-r border-gray-300 font-bold">Catégorie d&apos;acteur</th>
                <th className="p-1.5 border-r border-gray-300 font-bold">Exemples</th>
                <th className="p-1.5 border-r border-gray-300 font-bold">Cœur de métier</th>
                <th className="p-1.5 font-bold">Différenciation de SPC</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-300">
                <td className="p-1.5 border-r border-gray-300 font-semibold">Géants intégrés</td>
                <td className="p-1.5 border-r border-gray-300">ASO, GL Events</td>
                <td className="p-1.5 border-r border-gray-300">Méga-événements, gestion d&apos;enceintes</td>
                <td className="p-1.5">Agilité PME, proximité élus et décideurs locaux</td>
              </tr>
              <tr className="border-b border-gray-300">
                <td className="p-1.5 border-r border-gray-300 font-semibold">Régies marketing</td>
                <td className="p-1.5 border-r border-gray-300">Sportfive, Havas Play</td>
                <td className="p-1.5 border-r border-gray-300">Droits TV, sponsoring et conseil marque</td>
                <td className="p-1.5">Maîtrise terrain directe et production clé en main</td>
              </tr>
              <tr>
                <td className="p-1.5 border-r border-gray-300 font-semibold">Agences régionales</td>
                <td className="p-1.5 border-r border-gray-300">Acteurs locaux</td>
                <td className="p-1.5 border-r border-gray-300">Événements grand public de proximité</td>
                <td className="p-1.5">Labels NBA/WTA et régie TV intégrée</td>
              </tr>
            </tbody>
          </table>
        </div>

        <p>
          Ce benchmark confirme que l&apos;avantage compétitif de Sport Plus Conseil réside dans son positionnement hybride : suffisamment robuste financièrement et techniquement pour rassurer les ligues nord-américaines et internationales, tout en demeurant suffisamment souple pour co-construire des projets territoriaux sur mesure en Normandie.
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
