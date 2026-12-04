import React from 'react'

interface DossierPageProps {
  id?: string
  pageNumber: number
  totalPages: number
}

export const DossierPageRcovFinancial: React.FC<DossierPageProps> = ({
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
        <span className="italic whitespace-nowrap shrink-0">Partie 3 : Architecture Financière RCOV</span>
      </div>

      {/* Corps du texte */}
      <div className="academic-body flex-1 flex flex-col justify-start">
        <h2 className="academic-h1">
          3.3 Décomposition de la Formule de Profit : Flux de Revenus et Effet de Levier B2B
        </h2>

        <p>
          Dans le prolongement du modèle RCOV développé par Lecocq, Demil et Warnier (2006), la pérennité d&apos;une organisation sportive de niveau 2 dépend de l&apos;équilibre dynamique entre la valeur créée pour ses clients et le volume de marge capté par l&apos;agence. Sport Plus Conseil s&apos;appuie sur une hybridation de quatre sources de revenus complémentaires qui mutualisent le risque commercial. Les partenariats privés (naming Capfinances, sponsoring officiel) et les hospitalités VIP représentent le principal levier de marge nette, offrant des rendements unitaires nettement supérieurs à la billetterie standard.
        </p>

        <p>
          À ces recettes B2B s&apos;ajoutent la billetterie grand public (15 000 places à l&apos;Accor Arena, droits d&apos;inscription des 10 000 coureurs du Seine-Marathon 76), les prestations de production audiovisuelle facturées via TV Sport Events, ainsi que les conventions d&apos;objectifs conclues avec les collectivités territoriales. Cette architecture multipolaire permet d&apos;éviter la vulnérabilité des modèles mono-source dépendants des seuls droits TV ou d&apos;un unique mécène.
        </p>

        <h2 className="academic-h1">
          3.4 Structure de Coûts et Maîtrise du Point Mort Événementiel
        </h2>

        <p>
          Du côté des coûts, l&apos;économie d&apos;une agence événementielle est marquée par un poids prépondérant des charges variables et semi-fixes engagées en amont de chaque manifestation : location des grandes enceintes (Accor Arena, Kindarena), redevances versées aux ayants droit (licences WTA 250, droits LNB), dotations sportives (Prize Money WTA de 267 082 dollars américains), dispositifs de sécurité privée agréée CNAPS et frais techniques d&apos;installation (terre battue indoor, parquet NBA).
        </p>

        <p>
          La performance financière de Sport Plus Conseil (chiffre d&apos;affaires consolidé estimé entre 5,5 et 6 millions d&apos;euros) repose sur sa capacité à sécuriser son point mort avant l&apos;ouverture des portes. Grâce à la signature pluriannuelle des contrats de naming et à la prévente des loges B2B plusieurs mois à l&apos;avance, l&apos;agence couvre l&apos;essentiel de ses coûts fixes événementiels avant même le lancement de la billetterie de dernière minute, transformant le remplissage grand public final en excédent net.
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
