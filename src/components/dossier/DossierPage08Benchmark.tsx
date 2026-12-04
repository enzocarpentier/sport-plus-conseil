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
          1.9 Positionnement Concurrentiel sur le Marché Français des Agences (Référentiel Sporsora)
        </h2>

        <p>
          Selon l&apos;annuaire officiel de Sporsora (5ème édition, 2025/2026), le marché français des agences sportives est très éclaté. D&apos;un côté, on trouve de grands groupes internationaux ou adossés à des géants industriels, comme Infront, Wasserman ou LIVE by GL events, qui gèrent des droits mondiaux, des cérémonies ou des fan zones à grande échelle. De l&apos;autre côté, la majorité des agences indépendantes se concentrent sur un seul métier : le conseil en sponsoring (XIX Sport Consulting), la création digitale (LaFourmi, Carburant) ou l&apos;événementiel outdoor et solidaire (EBRA Sports, KCO Event).
        </p>

        <p>
          Sport Plus Conseil occupe une place à part dans ce paysage. Réunie depuis 2019 avec TV Sport Events, l&apos;entreprise compte près de 25 salariés permanents entre Paris et Lyon et organise plus de 30 événements par an (Sporsora, 2025/2026). Elle reste une PME indépendante, mais elle maîtrise toute la chaîne de valeur : conception d&apos;événements, logistique d&apos;arène (NBA, WTA, LNB), production audiovisuelle intégrée et gestion d&apos;un club professionnel (Dragons de Rouen).
        </p>

        <h2 className="academic-h1">
          1.10 Analyse Comparative avec les Agences Événementielles du Réseau Sporsora
        </h2>

        <div className="overflow-hidden border border-gray-400 my-2">
          <table className="w-full text-[9pt] leading-[1.25] border-collapse">
            <thead>
              <tr className="bg-gray-100 border-b border-gray-400 text-left">
                <th className="p-1.5 border-r border-gray-300 font-bold">Acteur (Sporsora 2025/2026)</th>
                <th className="p-1.5 border-r border-gray-300 font-bold">Structure &amp; modèle</th>
                <th className="p-1.5 border-r border-gray-300 font-bold">Cœur de métier</th>
                <th className="p-1.5 font-bold">Différence avec Sport Plus Conseil</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-300">
                <td className="p-1.5 border-r border-gray-300 font-semibold">LIVE by GL events / Infront</td>
                <td className="p-1.5 border-r border-gray-300">Grands groupes intégrés</td>
                <td className="p-1.5 border-r border-gray-300">Méga-événements, droits TV, hospitalités VIP</td>
                <td className="p-1.5">SPC est plus souple et proche des élus et publics locaux</td>
              </tr>
              <tr className="border-b border-gray-300">
                <td className="p-1.5 border-r border-gray-300 font-semibold">Hopscotch Sport / Auditoire</td>
                <td className="p-1.5 border-r border-gray-300">Pôles de groupes de com&apos;</td>
                <td className="p-1.5 border-r border-gray-300">Conseil, activation de marques, cérémonies</td>
                <td className="p-1.5">SPC possède ses propres tournois et courses (WTA, Marathon)</td>
              </tr>
              <tr className="border-b border-gray-300">
                <td className="p-1.5 border-r border-gray-300 font-semibold">EBRA Sports / Spartner</td>
                <td className="p-1.5 border-r border-gray-300">Agences événementielles</td>
                <td className="p-1.5 border-r border-gray-300">Événements outdoor, conseil aux collectivités</td>
                <td className="p-1.5">Pas de pôle TV interne ni de show d&apos;arène (NBA/LNB)</td>
              </tr>
              <tr>
                <td className="p-1.5 border-r border-gray-300 font-semibold">KCO Event</td>
                <td className="p-1.5 border-r border-gray-300">PME indépendante (2005)</td>
                <td className="p-1.5 border-r border-gray-300">Événements sportifs, corporate et solidaires</td>
                <td className="p-1.5">SPC ajoute la production TV et le pilotage d&apos;un club pro</td>
              </tr>
            </tbody>
          </table>
        </div>

        <p>
          Cette comparaison montre que le modèle d&apos;affaires de Sport Plus Conseil se distingue des autres agences événementielles françaises par son intégration verticale : au lieu de sous-traiter la vidéo ou de dépendre uniquement de prestations ponctuelles pour des marques, le groupe réunit l&apos;organisation terrain, la régie télévisée et des actifs sportifs durables en Normandie.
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
