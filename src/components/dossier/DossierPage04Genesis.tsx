import React from 'react'

interface DossierPageProps {
  id?: string
  pageNumber: number
  totalPages: number
}

export const DossierPage04Genesis: React.FC<DossierPageProps> = ({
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
        <span className="italic whitespace-nowrap shrink-0">Partie 1 : Genèse &amp; Identité de la Structure</span>
      </div>

      {/* Corps du texte */}
      <div className="academic-body flex-1 flex flex-col justify-start">
        <h2 className="academic-h1">
          1.1 Genèse Historique et Statut Juridique d&apos;Organisation Sportive de Niveau 2
        </h2>

        <p>
          Créée en 1996 par Pascal Biojout, Sport Plus Conseil est née avec l&apos;objectif d&apos;accompagner la professionnalisation du spectacle sportif en France en intervenant sur plusieurs métiers complémentaires : gestion de salles, régie commerciale, conseil aux fédérations, production TV et gestion de club. Sous le statut juridique de Société par Actions Simplifiée (SAS), l&apos;agence représente parfaitement l&apos;organisation sportive de niveau 2 : elle ne produit pas la compétition sportive elle-même, mais organise toute la logistique, la vente et la médiatisation qui permettent de la rentabiliser.
        </p>

        <p>
          En près de trente ans, l&apos;entreprise a suivi l&apos;évolution du sport français, passant de simples animations à l&apos;organisation complète de grands événements. Sa culture d&apos;entreprise repose sur la passion du sport et un grand souci du détail sur le terrain. Pour ses dirigeants, chaque événement doit offrir à la fois de fortes émotions au public, un accueil de qualité pour les partenaires et une sécurité irréprochable.
        </p>

        <h2 className="academic-h1">
          1.2 Modèle PME, Réactivité Terrain et Présence Régionale
        </h2>

        <p>
          À la différence des grands groupes cotés en bourse, Sport Plus Conseil a choisi de rester une PME à taille humaine, avec une équipe stable de 10 à 19 salariés permanents (Pappers, 2022). Cette structure légère lui donne une grande rapidité d&apos;action : les décisions se prennent vite, sans lourdeur administrative, ce qui est précieux face aux imprévus du terrain ou aux demandes urgentes des ligues. En échange, chaque salarié doit être très polyvalent et savoir gérer aussi bien les dossiers commerciaux que la logistique le jour de l&apos;événement.
        </p>

        <p>
          Pour rester proche à la fois des grands décideurs et des territoires locaux, l&apos;agence dispose de quatre bureaux (site de l&apos;agence) : Paris (siège social, lien avec les fédérations et les chaînes TV), Lyon (pôle commercial en Auvergne-Rhône-Alpes), Limoges (ville historique du basket français) et Rouen (base normande pour l&apos;Open de tennis WTA et le Seine-Marathon). Cette implantation répartie lui permet de bien connaître les acteurs locaux tout en gardant un rayonnement national.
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
