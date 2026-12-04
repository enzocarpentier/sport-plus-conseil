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
        <span className="uppercase tracking-wide whitespace-nowrap shrink-0">Stratégie des OS : Cas Sport Plus Conseil</span>
        <span className="italic whitespace-nowrap shrink-0">Partie 1 : Rapprochements &amp; Alliances Clés</span>
      </div>

      {/* Corps du texte */}
      <div className="academic-body flex-1 flex flex-col justify-start">
        <h2 className="academic-h1">
          1.3 La Fusion avec GM Sports Consulting (2015) et le Renouvellement du Leadership
        </h2>

        <p>
          L&apos;année 2015 marque un tournant majeur pour l&apos;agence avec son rapprochement avec GM Sports Consulting, société créée par Gaëtan Muller. Ancien basketteur professionnel et président délégué du club d&apos;EuroLeague LDLC ASVEL, Gaëtan Muller devient président du groupe. Classé en tête du classement Choiseul Sport &amp; Business, il apporte à l&apos;agence un réseau de contacts très solide auprès des grandes entreprises et des instances sportives internationales.
        </p>

        <p>
          Cette fusion a permis d&apos;associer le savoir-faire logistique de Pascal Biojout à une approche commerciale plus offensive, tournée vers les grands sponsors et l&apos;accueil VIP des entreprises. Cette direction à deux têtes a permis à Sport Plus Conseil de grandir de façon maîtrisée et de devenir un partenaire de confiance incontournable pour la Ligue Nationale de Basket et la Fédération Française de Basket-Ball, avec plusieurs contrats sur le long terme.
        </p>

        <h2 className="academic-h1">
          1.4 L&apos;Intégration de TV Sport Events (2019) et le Lien avec le Territoire
        </h2>

        <p>
          Sachant que la valeur d&apos;un événement sportif passe aussi par sa diffusion à l&apos;écran, l&apos;agence intègre en 2019 TV Sport Events, dirigée par Samir Boudjemaa. Cette étape permet de réaliser en interne toute la production vidéo : tournage en direct, caméras multiples, diffusion pour les chaînes TV et animation des écrans géants dans les salles. En maîtrisant ces outils, Sport Plus Conseil évite de payer cher des sous-traitants et propose des spectacles plus modernes et attractifs.
        </p>

        <p>
          Cet ancrage local s&apos;est encore renforcé en 2024-2025 avec le rachat majoritaire du club de hockey Rouen Hockey Élite 76 (les Dragons de Rouen), le club le plus titré de Ligue Magnus, par Gaëtan Muller et Charles Roche. Ce rachat installe durablement le groupe en Normandie et crée un lien direct entre l&apos;organisation d&apos;événements ponctuels et la gestion d&apos;un club professionnel tout au long de l&apos;année, tout en renforçant les partenariats avec la Métropole de Rouen Normandie.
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
