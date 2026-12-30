import React from 'react'

interface DossierPageProps {
  id?: string
  pageNumber: number
  totalPages: number
}

export const DossierPage10PorterForces: React.FC<DossierPageProps> = ({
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
        <span className="italic whitespace-nowrap shrink-0">Partie 2 : Diagnostic Interne (SWOT 1/2)</span>
      </div>

      {/* Corps du texte */}
      <div className="academic-body flex-1 flex flex-col justify-start">
        <h2 className="academic-h1">
          2.9 Démarche Méthodologique et Rappel des Éléments de Présentation
        </h2>

        <p>
          Pour analyser une organisation sportive de niveau 2, il faut croiser l’externe et l’interne. Après le PESTEL, la matrice SWOT (François, 2026) fait le bilan des forces et faiblesses de l’agence face aux opportunités et menaces du marché.
        </p>

        <p>
          La SWOT rappelle aussi les éléments de présentation utiles. Sport Plus Conseil est une SAS créée en 1996, dirigée par Gaëtan Muller (président) et Pascal Biojout (directeur général), avec près de 25 collaborateurs permanents, quatre bureaux (Caluire-et-Cuire, Paris, Limoges, Rouen) et plus de 30 événements par an (Sporsora, 2025/2026). Le groupe réunit TV Sport Events depuis 2019, les Dragons de Rouen depuis 2024-2025 (76 % du capital en juin 2025) et des événements phares : All Star Game LNB (15 912 spectateurs en 2025), Open Capfinances Rouen Métropole (WTA 250, meilleur tournoi féminin français 2025) et Seine-Marathon 76 (près de 17 000 participants, plus de 700 bénévoles en 2025).
        </p>

        <p>
          Cet outil convient à Sport Plus Conseil car l’entreprise gère plusieurs activités complémentaires : elle produit elle-même ses images (TV Sport Events), détient la majorité d’un club professionnel et organise des événements dans des salles publiques. Ses partenaires (NBA, WTA, LNB) co-produisent donc le spectacle.
        </p>

        <h2 className="academic-h1">
          2.10 Diagnostic Interne : Forces et Points Faibles de la PME
        </h2>

        <p>
          Du côté des forces, l’agence bénéficie d’un portefeuille équilibré entre plusieurs sports (NBA, tennis WTA 250, All Star Game LNB, Seine-Marathon 76 et club de hockey), d’une ancienneté de trente ans et d’une maîtrise complète de la chaîne, de la logistique jusqu’à la vidéo (TV Sport Events). Troisièmement, sa force terrain repose sur un réseau fidèle de bénévoles (plus de 700 sur le Seine-Marathon 76, organisation 2025, et 93 sur l’Open de Rouen, Paris-Normandie 2026) : leur engagement permet d’accueillir des milliers de participants et spectateurs à moindre coût le jour J. Enfin, le carnet d’adresses des dirigeants rassure les ligues et les élus locaux.
        </p>

        <p>
          En revanche, ses principales faiblesses viennent de la taille réduite de son équipe permanente (10 à 19 salariés, annuaire des entreprises, 2024). Lors des périodes chargées, les chefs de projet sont très sollicités et les prestataires techniques peuvent coûter plus cher. Les bénévoles, nombreux et fidèles, restent une dépendance : leur disponibilité n’est pas garantie chaque année. Enfin, l’absence de comptes publics empêche de lire seul la santé financière de l’agence (voir 3.4).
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
