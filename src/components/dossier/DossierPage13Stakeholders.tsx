import React from 'react'

interface DossierPageProps {
  id?: string
  pageNumber: number
  totalPages: number
}

export const DossierPage13Stakeholders: React.FC<DossierPageProps> = ({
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
        <span className="italic whitespace-nowrap shrink-0">Partie 3 : Cartographie des Parties Prenantes</span>
      </div>

      {/* Corps du texte */}
      <div className="academic-body flex-1 flex flex-col justify-start">
        <h2 className="academic-h1">
          3.5 Freeman (1984) et l’Ensemble des Acteurs du Modèle d’Affaires
        </h2>

        <p>
          Selon R. Edward Freeman (1984), la réussite d’une entreprise dépend de sa capacité à répondre aux attentes de tous les acteurs qui l’entourent, ses « parties prenantes ». Pour une agence événementielle comme Sport Plus Conseil, ces acteurs sont d’abord des apporteurs de ressources : sans leur contribution, le modèle d’affaires ne tient pas.
        </p>

        <p>
          Les parties prenantes primaires, liées par des contrats ou des échanges directs, sont : les ayants droit sportifs (NBA, LNB, WTA, FFHB, FIBA), qui accordent le droit d’organiser les compétitions ; les collectivités (Métropole Rouen Normandie, Département de la Seine-Maritime, Ville de Rouen, Région Normandie, Ville de Paris), qui apportent salles, subventions, domaines publics et autorisations ; les sponsors et partenaires (Capfinances, Matmut, BLS, fondation Engie, partenaires B2B), qui financent les budgets ; le public (spectateurs, coureurs, abonnés), qui paie billets et inscriptions ; les dirigeants et actionnaires ; les salariés permanents ; les diffuseurs et TV Sport Events ; les prestataires techniques (sécurité CNAPS, régie, terre battue, restauration, hôtels).
        </p>

        <h2 className="academic-h1">
          3.6 Les Bénévoles, Acteurs Vitaux, et l’Équilibre entre les Attentes
        </h2>

        <p>
          Les bénévoles occupent à part entière cette place d’apporteurs de ressources. Sans eux, l’agence ne pourrait probablement pas organiser ces événements et son modèle économique serait remis en cause : ils sont plus de 700 sur le Seine-Marathon 76 en 2025 et 93 sur l’Open de Rouen 2026 (organisation, 2025 ; Paris Normandie, 2026), avec les bénévoles du Comité et de la Ligue de Tennis de Normandie et les ramasseurs de balles (site du tournoi, 2026). Ce sont eux qui sécurisent les parcours, ravitaillent les coureurs, accueillent les joueuses et les invités. Leur travail n’est pas compté dans les comptes (voir 3.4) : c’est pourtant une prestation gratuite considérable, que l’agence fidélise d’une édition à l’autre.
        </p>

        <p>
          Les parties prenantes secondaires n’ont pas de contrat direct mais apportent une aide indispensable : préfecture, police, SAMU, CNAPS, médias, associations partenaires (Fête le Mur, Entente Tennis Plateau Est, FC Sapins), riverains et fédérations. Le rôle des dirigeants est de concilier des demandes opposées : élus et coureurs veulent des prix accessibles, sponsors et entreprises des espaces VIP haut de gamme. L’agence répond par des tarifs séparés : places abordables pour les familles et loges privées très rentables pour les entreprises.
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
