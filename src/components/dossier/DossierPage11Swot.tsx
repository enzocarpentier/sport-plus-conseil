import React from 'react'

interface DossierPageProps {
  id?: string
  pageNumber: number
  totalPages: number
}

export const DossierPage11Swot: React.FC<DossierPageProps> = ({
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
        <span className="italic whitespace-nowrap shrink-0">Partie 2 : Diagnostic SWOT Croisé (SWOT 2/2)</span>
      </div>

      {/* Corps du texte */}
      <div className="academic-body flex-1 flex flex-col justify-start">
        <h2 className="academic-h1">
          2.11 Diagnostic Externe : Opportunités de Croissance et Menaces Environnementales
        </h2>

        <p>
          À l’extérieur de l’entreprise, plusieurs opportunités soutiennent la croissance de Sport Plus Conseil. Les entreprises cherchent de plus en plus à inviter leurs clients dans des espaces VIP conviviaux, ce qui rapporte de bonnes marges sur les grands événements. De plus, le succès du « sportainment », la montée en puissance du sport féminin (WTA) et l’importance des projets écologiques (RSE) attirent de nouveaux sponsors. Enfin, les Dragons de Rouen (76 % du capital depuis juin 2025) fidélisent un public local toute l’année, et leur projet de patinoire de 10 000 places ouvre un chantier à financer (ICI, 2025).
        </p>

        <p>
          Cependant, l’agence doit rester vigilante face à plusieurs menaces. De grands groupes internationaux du spectacle (Live Nation, Infront, IMG) disposent d’énormes moyens financiers pour tenter de récupérer des droits d’événements. À cela s’ajoutent la hausse continue des prix (sécurité privée CNAPS, chauffage de la terre battue en salle, loyers des salles) et le risque de baisse des subventions publiques après les Jeux de Paris 2024.
        </p>

        <h2 className="academic-h1">
          2.12 Matrice Croisée (TOWS) : Passer du Constat à l’Action
        </h2>

        <p>
          En croisant les éléments internes et externes avec la matrice TOWS, quatre pistes d’action claires se dessinent pour Sport Plus Conseil :
        </p>

        <p>
          D’abord, utiliser ses forces et les opportunités (<em>Maxi-Maxi</em>) en s’appuyant sur les labels NBA et WTA pour vendre plus d’espaces VIP aux entreprises locales. Ensuite, compenser sa petite équipe permanente (<em>Mini-Maxi</em>) grâce à des accords durables avec les mairies. Troisièmement, se protéger des grands groupes (<em>Maxi-Mini</em>) grâce à son outil vidéo interne (TV Sport Events), à son ancrage local et surtout à la force de ses centaines de bénévoles fidèles, qui assurent un accueil humain impossible à copier. Enfin, sécuriser ses budgets (<em>Mini-Mini</em>) en signant des contrats de sponsoring avant le début des événements pour éviter de perdre de l’argent si les coûts augmentent.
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
