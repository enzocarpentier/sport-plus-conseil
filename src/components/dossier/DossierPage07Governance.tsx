import React from 'react'

interface DossierPageProps {
  id?: string
  pageNumber: number
  totalPages: number
}

export const DossierPage07Governance: React.FC<DossierPageProps> = ({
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
        <span className="italic whitespace-nowrap shrink-0">Partie 1 : Gouvernance &amp; Organisation</span>
      </div>

      {/* Corps du texte */}
      <div className="academic-body flex-1 flex flex-col justify-start">
        <h2 className="academic-h1">
          1.7 Direction à Deux Têtes et Organisation de la PME
        </h2>

        <p>
          La gouvernance de Sport Plus Conseil repose sur un équilibre managérial éprouvé entre continuité historique et impulsion stratégique. Sous la présidence de Gaëtan Muller, également dirigeant dans le basket professionnel européen, et la direction générale assurée par Pascal Biojout, présent au sein de l’agence depuis 1996, la prise de décision demeure courte, directe et réactive. Cette proximité entre la direction et le terrain constitue un trait caractéristique des PME de l’événementiel sportif, à l’opposé des processus de validation lourds des groupes internationaux.
        </p>

        <p>
          Sur le plan organisationnel, l’agence s’articule autour d’un noyau permanent d’une quinzaine de salariés spécialisés (10 à 19, Pappers, 2022), répartis en quatre pôles fonctionnels complémentaires : la direction de production et la logistique événementielle, le pôle commercial dédié au sponsoring et aux hospitalités B2B, le pôle communication et billetterie grand public, ainsi que la cellule audiovisuelle intégrée via TV Sport Events. Cette ossature resserrée permet de maîtriser les charges fixes structurelles tout au long de l’année.
        </p>

        <h2 className="academic-h1">
          1.8 Modèle d’Entreprise Étendue et Mobilisation des Compétences Externes
        </h2>

        <p>
          Pour absorber les pics d’activité inhérents au calendrier sportif (accueil de 15 912 spectateurs à l’Accor Arena, LNB 2025, montage de la terre battue indoor au Kindarena ou sécurisation des 42,195 km du Seine-Marathon 76), Sport Plus Conseil fonctionne selon un modèle d’entreprise étendue. Lors de chaque événement majeur, l’équipe permanente pilote un écosystème de plusieurs centaines de prestataires spécialisés (régisseurs techniques, agents de sécurité agréés par le Conseil national des activités privées de sécurité (CNAPS), prestataires de restauration VIP) et de bénévoles locaux.
        </p>

        <p>
          Cette organisation modulaire exige une forte polyvalence managériale des chefs de projet permanents, capables de passer d’une fonction de négociation institutionnelle à une fonction de coordination opérationnelle le jour J. La fidélisation d’un vivier récurrent de freelances, d’intermittents du spectacle et d’équipes bénévoles (plus de 700 bénévoles sur le marathon rouennais, organisation 2025) garantit la qualité d’exécution et la transmission des savoir-faire tacites d’une édition à l’autre.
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
