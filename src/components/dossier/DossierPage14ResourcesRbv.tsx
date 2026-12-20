import React from 'react'

interface DossierPageProps {
  id?: string
  pageNumber: number
  totalPages: number
}

export const DossierPage14ResourcesRbv: React.FC<DossierPageProps> = ({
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
        <span className="italic whitespace-nowrap shrink-0">Partie 3 : Théorie des Ressources (RBV)</span>
      </div>

      {/* Corps du texte */}
      <div className="academic-body flex-1 flex flex-col justify-start">
        <h2 className="academic-h1">
          3.5 Les Fondements de la Resource-Based View (RBV) dans les Entreprises de Services
        </h2>

        <p>
          Développée par Jay Barney (1991), la théorie des ressources (<em>Resource-Based View</em> ou RBV) explique que la réussite durable d&apos;une entreprise ne vient pas seulement de son marché, mais surtout de ses propres forces internes : ses équipements, ses compétences et ses atouts difficiles à copier par la concurrence.
        </p>

        <p>
          Pour une agence événementielle de niveau 2 dont l&apos;activité repose sur le service et l&apos;organisation, il faut séparer deux types d&apos;atouts : les ressources matérielles (visibles et concrètes) et les ressources immatérielles (humaines, relationnelles ou liées à l&apos;image). Même si ces dernières n&apos;apparaissent pas dans les comptes financiers, ce sont elles qui font vraiment la différence et assurent les revenus de l&apos;entreprise.
        </p>

        <h2 className="academic-h1">
          3.6 Les Ressources Matérielles et Immatérielles de Sport Plus Conseil
        </h2>

        <p>
          Côté matériel, Sport Plus Conseil possède des équipements techniques de haut niveau. Grâce à TV Sport Events, l&apos;agence est propriétaire de caméras de télévision, de régies vidéo mobiles et de matériel de montage. Elle utilise aussi des logiciels performants pour la billetterie et la gestion de ses bases de données (des dizaines de milliers de contacts de coureurs et de spectateurs). Enfin, sa trésorerie solide lui permet de verser les garanties bancaires importantes demandées par la NBA ou la WTA avant de signer un contrat.
        </p>

        <p>
          Mais ce sont surtout ses ressources humaines et immatérielles qui font sa force. La bonne réputation construite depuis 1996 par Pascal Biojout et le réseau de Gaëtan Muller ouvrent des portes fermées aux autres agences. Surtout, l&apos;agence dispose d&apos;une ressource humaine décisive le jour des événements : un vivier fidèle de bénévoles locaux (plus de 700 sur le Seine-Marathon, organisation 2025 ; 93 sur l&apos;Open de Rouen, Paris-Normandie 2026). Encadrés par des chefs de projet habitués à gérer la pression du direct, ces bénévoles représentent une vraie force opérationnelle et économique qui permet d&apos;organiser de grands rendez-vous sans alourdir les salaires fixes.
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
