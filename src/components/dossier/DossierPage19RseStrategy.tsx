import React from 'react'

interface DossierPageProps {
  id?: string
  pageNumber: number
  totalPages: number
}

export const DossierPage19RseStrategy: React.FC<DossierPageProps> = ({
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
        <span className="italic whitespace-nowrap shrink-0">Partie 4 : Stratégie Sociétale &amp; RSE</span>
      </div>

      {/* Corps du texte */}
      <div className="academic-body flex-1 flex flex-col justify-start">
        <h2 className="academic-h1">
          4.7 Les Actions Sociétales des Tournois et de la Course
        </h2>

        <p>
          La Responsabilité Sociétale des Entreprises (RSE) occupe une place réelle chez Sport Plus Conseil, portée par les événements. L’Open Capfinances Rouen Métropole repose sur « trois piliers » affichés dès sa création : mise en valeur du territoire, tennis pour tous et éco-responsabilité (site du tournoi, 2023). En 2023, l’opération « Les As du Cœur » de la fondation Engie reversait 10 euros à l’association Fête le Mur, qui agit pour l’inclusion par le sport, à chaque ace des joueuses (site du tournoi, octobre 2023). Le tournoi intègre aussi un tableau de tennis fauteuil, organisé avec l’Entente Tennis Plateau Est, dont les finales se jouent avant celles du simple (site du tournoi ; Paris Normandie, 2026).
        </p>

        <p>
          Le tournoi WTA 250 est en soi un choix sociétal : il donne une vitrine au sport féminin, alors que 78 % des Français ont une perception positive des entreprises engagées dans ce domaine et 85 % chez les 18-34 ans (Sporsora, 2025/2026). En décembre 2025, l’Open a été élu meilleur tournoi international féminin français 2025 (site du tournoi, 2025).
        </p>

        <h2 className="academic-h1">
          4.8 Écologie, Club et Limites de l’Engagement
        </h2>

        <p>
          Sur le terrain, le Seine-Marathon 76 a réduit le plastique : les coureurs sont invités à venir avec leur propre flasque et reçoivent des gobelets en carton biodégradable préremplis, avec un point d’eau potable tous les 5 km (Paris Normandie, 25 septembre 2026). En 2025, plus de 24 600 bouteilles de 33 cl étaient encore utilisées ; l’organisation reconnaît que le nouveau dispositif coûte plus cher (Paris Normandie, 2026). L’Open de Rouen cite aussi l’éco-responsabilité parmi ses priorités, notamment sur les transports et le recyclage (site du tournoi, 2023).
        </p>

        <p>
          Depuis 2025, le club des Dragons de Rouen prolonge ces actions par son fonds de dotation : l’« École Jaune et Noir », lancée le 4 novembre 2026 avec la Matmut et le FC Sapins, offre un soutien périscolaire et une collation équilibrée à des élèves de CM1 et CM2 des quartiers prioritaires (Hockey Hebdo, 2026 ; Tendance Ouest, 2026). Le club participe aussi à Octobre Rose et aux « Dragons vous ramènent », qui raccompagnent les fêtards les soirs du 24 et du 31 décembre (ICI, 2026). Pour une société privée à but lucratif, la RSE répond d’abord à une exigence des collectivités qui autorisent et financent les événements ; comme le note Sporsora (2025/2026), la durabilité est devenue « un facteur clé de légitimité et d’acceptabilité ». Elle protège les contrats publics tout en attirant des sponsors sensibles à leur image.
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
