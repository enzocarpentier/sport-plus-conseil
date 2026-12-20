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
        <span className="uppercase tracking-wide whitespace-nowrap shrink-0">Stratégie des OS : Cas Sport Plus Conseil</span>
        <span className="italic whitespace-nowrap shrink-0">Partie 2 : Diagnostic Interne (SWOT 1/2)</span>
      </div>

      {/* Corps du texte */}
      <div className="academic-body flex-1 flex flex-col justify-start">
        <h2 className="academic-h1">
          2.9 Démarche Méthodologique du Diagnostic Stratégique d&apos;une OS 2 Intégrée
        </h2>

        <p>
          Pour analyser une organisation sportive de niveau 2, il faut croiser ce qui se passe à l&apos;extérieur de l&apos;entreprise avec ses capacités internes. Après l&apos;analyse PESTEL qui étudie les facteurs extérieurs, la matrice SWOT (François, 2026) est l&apos;outil idéal pour faire le bilan des forces et faiblesses de l&apos;agence face aux opportunités et menaces du marché.
        </p>

        <p>
          Cet outil convient très bien à Sport Plus Conseil car l&apos;entreprise gère plusieurs activités complémentaires : elle possède sa propre société de production vidéo (TV Sport Events), détient la majorité du capital d&apos;un club professionnel (les Dragons de Rouen en Ligue Magnus) et gère des événements dans des salles publiques. Ses partenaires comme la NBA, la WTA ou la LNB ne sont donc pas de simples clients : ils travaillent main dans la main avec l&apos;agence pour co-produire les spectacles. Le diagnostic interne permet donc de repérer clairement les points forts et les points faibles de ce modèle.
        </p>

        <h2 className="academic-h1">
          2.10 Diagnostic Interne : Forces et Points Faibles de la PME
        </h2>

        <p>
          Du côté des forces, Sport Plus Conseil bénéficie d&apos;abord d&apos;un portefeuille très équilibré entre plusieurs sports (NBA, tennis WTA 250, All Star Game LNB, Seine-Marathon 76 et club de hockey sur glace), ce qui évite de dépendre d&apos;une seule discipline. Sa deuxième force est de maîtriser toute la chaîne d&apos;un événement, de la logistique jusqu&apos;à la vidéo (TV Sport Events). Troisièmement, la vraie force terrain de l&apos;agence lors des événements repose sur son réseau fidèle de bénévoles (plus de 700 bénévoles sur le Seine-Marathon 76, organisation 2025, et 93 sur l&apos;Open de Rouen, Paris-Normandie 2026) : leur engagement permet d&apos;accueillir des milliers de participants et spectateurs avec chaleur, tout en gardant des coûts maîtrisés le jour J. Enfin, le carnet d&apos;adresses de ses dirigeants (Pascal Biojout et Gaëtan Muller) rassure les grandes ligues et les élus locaux.
        </p>

        <p>
          En revanche, ses principales faiblesses viennent de la taille réduite de son équipe permanente (10 à 19 salariés, Pappers 2022). Lors des périodes chargées du calendrier, les chefs de projet sont très sollicités, et l&apos;entreprise doit faire appel à des prestataires techniques externes spécialisés (sécurité, installations de salle) dont les tarifs peuvent augmenter.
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
