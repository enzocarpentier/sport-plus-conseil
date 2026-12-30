import React from 'react'

interface DossierPageProps {
  id?: string
  pageNumber: number
  totalPages: number
}

export const DossierPage05Mergers: React.FC<DossierPageProps> = ({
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
        <span className="italic whitespace-nowrap shrink-0">Partie 1 : Rapprochements, TV &amp; Rachat du Club</span>
      </div>

      {/* Corps du texte */}
      <div className="academic-body flex-1 flex flex-col justify-start">
        <h2 className="academic-h1">
          1.3 TV Sport Events (2019) : Comment l’Agence a Intégré la Production Télé
        </h2>

        <p>
          Le lien de Sport Plus Conseil avec la télévision s’est construit par un rapprochement d’entreprises, pas par l’achat de droits télévisés. En 2015, l’agence fusionne d’abord avec GM Sports Consulting, dirigée par Gaëtan Muller, qui devient président du groupe. En 2019, elle réalise une « fusion majoritaire » avec TV Sport Events, l’agence de production audiovisuelle dirigée par Samir Boudjemaa (site de l’agence). Sporsora (2025/2026) confirme que les deux agences « se sont réunies au sein du même groupe » depuis 2019.
        </p>

        <p>
          TV Sport Events est une SAS immatriculée en 1986 (annuaire des entreprises, 2026). Elle s’appelait auparavant Canal+ Events et a pris son nom actuel en février 2014 (Sport Buzz Business, 2014). Son intégration apporte la production vidéo en interne : direct, caméras multiples, diffusion pour les chaînes et écrans géants. Les droits de diffusion des tournois appartiennent aux ligues (WTA, LNB, NBA), qui les cèdent à des chaînes, comme beIN Sports pour l’Open de Rouen en 2024 (Tennis Actu, 2024) : le « rachat » télévision est donc celui d’une agence de production, pas de droits TV.
        </p>

        <h2 className="academic-h1">
          1.4 Le Rachat des Dragons de Rouen (RHE 76) : Une Transmission en Deux Temps
        </h2>

        <p>
          L’opération s’est faite en deux étapes. Le 16 avril 2024, après le 18e titre de champion de France, le président Thierry Chaix et le manager général Guy Fournier annoncent leur départ pour la fin de la saison suivante (L’Équipe, 2024). Gaëtan Muller et Sport Plus Conseil prennent alors 30 % du club, avec une année de transition, avant de devenir actionnaires majoritaires (France 3 Régions, 27 avril 2024).
        </p>

        <p>
          Le 11 juin 2025, Gaëtan Muller devient actionnaire majoritaire à 76 % (Paris Normandie, 23 juin 2025). Le 23 juin 2025, il prend la présidence du Rouen Hockey Élite 76, avec Charles Roche, directeur de l’Open de Rouen, comme vice-président (ICI, 23 juin 2025). Le club, une société immatriculée en 1997, emploie 20 à 49 salariés en 2024 (annuaire des entreprises, 2026). Ce rachat ancre le groupe en Normandie toute l’année et porte un projet de nouvelle patinoire de 10 000 places, au moins en partie financée par des fonds publics (ICI, 23 juin 2025).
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
