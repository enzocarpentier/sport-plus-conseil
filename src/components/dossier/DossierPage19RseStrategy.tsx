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
        <span className="uppercase tracking-wide whitespace-nowrap shrink-0">Stratégie des OS : Cas Sport Plus Conseil</span>
        <span className="italic whitespace-nowrap shrink-0">Partie 4 : Stratégie Sociétale &amp; RSE</span>
      </div>

      {/* Corps du texte */}
      <div className="academic-body flex-1 flex flex-col justify-start">
        <h2 className="academic-h1">
          4.7 Sport Féminin, Marketing Solidaire et Gestion de la Relation Client (CRM)
        </h2>

        <p>
          La Responsabilité Sociétale des Entreprises (RSE) joue un rôle stratégique chez Sport Plus Conseil, notamment à travers le sport féminin. En transformant l&apos;Open Capfinances Rouen Métropole en tournoi WTA 250 dès 2024, l&apos;agence a répondu à une attente forte du public : selon Sporsora (2025/2026), 78 % des Français ont une image positive des entreprises engagées dans le sport féminin, et 85 % chez les 18-34 ans. L&apos;agence associe aussi ses tournois à des actions de Cause-Related Marketing (marketing lié à une cause), en mobilisant sponsors et spectateurs autour d&apos;opérations caritatives ou solidaires locales.
        </p>

        <h2 className="academic-h1">
          4.8 Écologie sur le Terrain : Contrainte Publique ou Levier du Modèle d&apos;Affaires ?
        </h2>

        <p>
          Sur le terrain, le Seine-Marathon 76 supprime les bouteilles en plastique jetables au profit de rampes d&apos;eau et de gobelets réutilisables, tandis que les surplus alimentaires sont donnés le jour même à la Banque Alimentaire. À Rouen, des places gratuites sont aussi offertes aux jeunes des quartiers prioritaires avec des initiations handisport.
        </p>

        <p>
          D&apos;un point de vue critique, quelle est la vraie place de cette RSE dans une société privée à but lucratif (OS 2) ? Elle répond d&apos;abord à une exigence des collectivités publiques (Métropole Rouen Normandie, mairies), qui conditionnent les autorisations et les subventions au respect de critères écologiques et sociaux. Comme le note Sporsora (2025/2026), la durabilité est devenue « un facteur clé de légitimité et d&apos;acceptabilité ». Loin d&apos;être un simple coût, la RSE renforce donc le modèle d&apos;affaires de l&apos;agence : elle protège ses contrats publics tout en attirant des sponsors sensibles à leur image responsable.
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
