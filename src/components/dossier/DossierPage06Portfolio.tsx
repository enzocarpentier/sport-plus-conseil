import React from 'react'

interface DossierPageProps {
  id?: string
  pageNumber: number
  totalPages: number
}

export const DossierPage06Portfolio: React.FC<DossierPageProps> = ({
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
        <span className="italic whitespace-nowrap shrink-0">Partie 1 : Portefeuille Multisport d&apos;Événements</span>
      </div>

      {/* Corps du texte */}
      <div className="academic-body flex-1 flex flex-col justify-start">
        <h2 className="academic-h1">
          1.5 Le Basket-Ball d&apos;Élite : Du Sommet Américain de la NBA aux Bastions Nationaux
        </h2>

        <p>
          Sport Plus Conseil gère un portefeuille d&apos;événements varié, organisé autour de trois sports principaux. Le premier est le basket-ball de haut niveau, domaine dans lequel l&apos;agence possède une grande légitimité historique. Au niveau international, elle gère la logistique et l&apos;accueil des NBA Paris Games à l&apos;Accor Arena, un match officiel du championnat américain qui demande de respecter des règles très strictes : sécurité, parquet démontable, accueil des équipes et espaces VIP haut de gamme.
        </p>

        <p>
          En France, l&apos;agence organise le All Star Game de la Ligue Nationale de Basket, qui a réuni 15 912 spectateurs à l&apos;Accor Arena en 2025, à guichets fermés (LNB, 2025). Cet événement mêle match de gala, concours de dunks et animations musicales. Sport Plus Conseil gère aussi la Leaders Cup LNB (tournoi regroupant les 8 meilleures équipes de Betclic Élite) et des tournois de basket 3x3 FIBA, ce qui montre sa capacité à couvrir le basket sous toutes ses formes.
        </p>

        <h2 className="academic-h1">
          1.6 La Course à Pied Grand Public et le Tennis Féminin International
        </h2>

        <p>
          Le deuxième pilier est la course à pied populaire avec l&apos;organisation du Seine-Marathon 76. Réunissant près de 17 000 participants sur cinq formats (marathon, semi-marathon, 10 km, 5 km et courses enfants ; organisation, 2025), cet événement co-organisé avec la Métropole de Rouen Normandie et le Département demande une organisation lourde : fermeture des routes, sécurité avec la préfecture, ravitaillements écologiques et gestion de plus de 700 bénévoles (organisation, 2025).
        </p>

        <p>
          Le troisième pilier est le tennis professionnel avec l&apos;Open Capfinances Rouen Métropole. Lancé en 2022 en catégorie WTA 125 et monté dès 2024 en WTA 250, ce tournoi dirigé par Charles Roche est le seul tournoi WTA sur terre battue en salle en France, servant de préparation pour Roland-Garros. Élu Meilleur Tournoi International Féminin Français 2025, il a accueilli de grandes joueuses (Sloane Stephens en 2024, Elina Svitolina en 2025). L&apos;agence réalise aussi des missions pour la Fédération Française de Handball (FFHB).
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
