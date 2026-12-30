import React from 'react'

interface DossierPageProps {
  id?: string
  pageNumber: number
  totalPages: number
}

export const DossierPage14FinancialData: React.FC<DossierPageProps> = ({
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
        <span className="italic whitespace-nowrap shrink-0">Partie 3 : Données Financières &amp; Transparence</span>
      </div>

      {/* Corps du texte */}
      <div className="academic-body flex-1 flex flex-col justify-start">
        <h2 className="academic-h1">
          3.4 Bilan et Compte de Résultat : Ce que l’on Peut Savoir
        </h2>

        <p>
          Le bilan et le compte de résultat de Sport Plus Conseil ont été demandés à l’agence en décembre 2026. L’agence ne les détient pas elle-même et a indiqué qu’ils ne pouvaient pas être communiqués ; elle confie sa comptabilité à un prestataire externe (échange avec l’agence, décembre 2026). Les registres publics donnent le statut, l’effectif et le siège, mais aucun chiffre d’affaires (annuaire des entreprises, 2026). La fiche Pappers signale une confidentialité partielle des comptes pour l’exercice 2020 : l’entreprise comptait alors moins de 50 salariés, son bilan dépassait 6 millions d’euros et son chiffre d’affaires restait inférieur à 12 millions d’euros. Ce sont des bornes anciennes, pas des montants exacts.
        </p>

        <p>
          Ce dossier n’avance donc aucun chiffre d’affaires, de résultat ou de trésorerie non sourcé. Le modèle RCOV reste lisible par ses flux (billetterie, hospitalités et sponsoring, subventions et marchés publics, conseil, production TV) et par ses coûts (redevances et dotations aux ligues, location des salles, sécurité, technique, énergie). Seule la dotation de l’Open de Rouen est publique : 275 094 dollars en 2025 puis 283 347 dollars en 2026 (WTA, 2025 ; SportBusiness.Club, 2026).
        </p>

        <p>
          Deux documents seraient nécessaires pour une analyse financière complète : le bilan (patrimoine, dettes, trésorerie) et le compte de résultat (produits et charges de l’exercice) de Sport Plus Conseil et de TV Sport Events, ainsi que les comptes du club Rouen Hockey Élite 76, société distincte (SIREN 411 085 608). Ils ne sont pas publics et l’agence n’a pas souhaité les transmettre : le dossier en tient compte au lieu de les estimer.
        </p>

        <p>
          Reste un angle mort majeur : les bénévoles ne figurent pas dans ces comptes. Ils ne sont pas salariés et leur travail n’est pas valorisé, alors qu’ils assurent une grande partie de l’accueil, de la logistique et du jour J (voir 3.6). Leur apport est une ressource gratuite considérable ; son omission donne une image faussée du coût réel des événements.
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
