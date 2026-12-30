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
        <span className="uppercase tracking-wide whitespace-nowrap shrink-0">Stratégie des OS : Cas Sport Plus Conseil</span>
        <span className="italic whitespace-nowrap shrink-0">Partie 1 : Genèse, Statut &amp; Modèle PME</span>
      </div>

      {/* Corps du texte */}
      <div className="academic-body flex-1 flex flex-col justify-start">
        <h2 className="academic-h1">
          1.1 Genèse Historique, Statut Juridique et Chiffres Clés
        </h2>

        <p>
          Créée en 1996 par Pascal Biojout, Sport Plus Conseil et Organisation est une société par actions simplifiée (SAS, SIREN 403 544 281) immatriculée le 1er février 1996 (annuaire des entreprises, 2026). Son siège social se situe au 23 avenue de Poumeyrol à Caluire-et-Cuire, près de Lyon, avec un bureau à Paris, 64 rue Tiquetonne (mentions légales de l’agence ; Sporsora, 2025/2026). Précurseur du marketing sportif, le groupe a scénarisé près de 30 événements à l’Accor Arena de Paris Bercy et accompagné la professionnalisation du spectacle sportif en France (site de l’agence).
        </p>

        <p>
          Sous ce statut, Sport Plus Conseil est une organisation sportive de niveau 2 (OS 2). Elle ne produit pas la compétition elle-même : elle organise la logistique, la vente et la médiatisation qui permettent de la rentabiliser. Son activité couvre trois familles complémentaires : l’organisation d’événements, le conseil aux marques qui veulent communiquer par le sport et la gestion d’image de sportifs de haut niveau (site de l’agence).
        </p>

        <h2 className="academic-h1">
          1.2 Modèle PME, Équipe Permanente et Quatre Bureaux
        </h2>

        <p>
          À la différence des grands groupes, Sport Plus Conseil est restée une PME à taille humaine. En 2024, l’entreprise compte 10 à 19 salariés et sa filiale TV Sport Events 6 à 9 (annuaire des entreprises, 2024). Sporsora (2025/2026) indique « près de 25 collaborateurs permanents » pour le groupe, qui organise « plus de 30 événements » par an. Cette structure légère donne une grande rapidité d’action : les décisions se prennent vite, sans lourdeur administrative. En échange, chaque salarié doit être polyvalent, du dossier commercial à la logistique du jour J.
        </p>

        <p>
          Pour rester proche des décideurs et des territoires, l’agence dispose de quatre implantations (site de l’agence) : Caluire-et-Cuire (siège), Paris (fédérations, ligues et chaînes TV), Limoges (basket et tennis féminin) et Rouen (Open de tennis WTA, Seine-Marathon 76, club de hockey). Son objectif affiché est de devenir « le groupe leader des agences indépendantes dans l’univers du marketing sportif en France ». Elle est membre de Sporsora, l’association professionnelle du secteur.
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
