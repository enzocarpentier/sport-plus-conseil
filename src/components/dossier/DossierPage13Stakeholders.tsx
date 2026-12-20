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
        <span className="uppercase tracking-wide whitespace-nowrap shrink-0">Stratégie des OS : Cas Sport Plus Conseil</span>
        <span className="italic whitespace-nowrap shrink-0">Partie 3 : Cartographie des Parties Prenantes</span>
      </div>

      {/* Corps du texte */}
      <div className="academic-body flex-1 flex flex-col justify-start">
        <h2 className="academic-h1">
          3.3 Fondements Théoriques de Freeman (1984) et Parties Prenantes Primaires
        </h2>

        <p>
          Selon la théorie de R. Edward Freeman (1984), la réussite et la durée de vie d&apos;une entreprise dépendent de sa capacité à répondre aux attentes de tous les acteurs qui l&apos;entourent (ses « parties prenantes »). Pour une agence événementielle comme Sport Plus Conseil, bien identifier et gérer ces différents acteurs est essentiel pour travailler sereinement sur le long terme avec des partenaires aux besoins très variés.
        </p>

        <p>
          On distingue d&apos;abord les parties prenantes primaires, qui apportent directement les ressources nécessaires à l&apos;agence : les ligues (NBA, LNB, WTA) accordent le droit d&apos;organiser les compétitions ; les collectivités (Métropole de Rouen, Région Normandie, Ville de Paris) apportent les subventions et les salles (Kindarena, Accor Arena) ; les sponsors privés (Capfinances, partenaires B2B) financent les budgets ; et le public (spectateurs et coureurs) paie les billets et les inscriptions.
        </p>

        <h2 className="academic-h1">
          3.4 Parties Prenantes Secondaires et Équilibre entre les Attentes
        </h2>

        <p>
          Les parties prenantes secondaires n&apos;ont pas de contrat commercial direct, mais apportent une aide indispensable. Le meilleur exemple est celui des bénévoles : sans les plus de 700 bénévoles du Seine-Marathon 76 (organisation, 2025) ni les 93 bénévoles de l&apos;Open de tennis (Paris-Normandie, 2026), l&apos;agence ne pourrait pas équilibrer ses budgets. On y trouve aussi les services publics (préfectures, police, SAMU) et les mairies qui prêtent les routes et les stades. Ce soutien permet à une petite équipe d&apos;une quinzaine de salariés d&apos;organiser de grands événements sans avoir à acheter ses propres salles.
        </p>

        <p>
          Le rôle des dirigeants est alors de concilier des demandes opposées : les élus veulent des prix accessibles et des retombées pour tous, tandis que les sponsors veulent des espaces VIP haut de gamme pour leurs invités. Sport Plus Conseil règle ce problème en proposant des tarifs bien séparés : des places abordables pour les familles et les jeunes, et des loges privées très rentables pour les entreprises.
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
