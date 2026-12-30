import React from 'react'

interface DossierPageProps {
  id?: string
  pageNumber: number
  totalPages: number
  onNavigatePage?: (pageNum: number) => void
}

interface SommaireItem {
  label: string
  page: number
}

interface SommaireSection {
  title: string
  page: number
  items: SommaireItem[]
}

const SOMMAIRE_SECTIONS: SommaireSection[] = [
  {
    title: "Partie 1 : Présentation de l’Organisation Choisie",
    page: 4,
    items: [
      { label: '1.1 - 1.2 Genèse, statut juridique et modèle PME', page: 4 },
      { label: '1.3 - 1.4 TV Sport Events (2019) et rachat des Dragons de Rouen', page: 5 },
      { label: '1.5 - 1.6 Portefeuille multisport, gouvernance et bénévoles', page: 6 },
    ],
  },
  {
    title: "Partie 2 : Analyse de l’Environnement (Macro et Micro)",
    page: 7,
    items: [
      { label: '2.1 - 2.6 Diagnostic PESTEL complet (6 dimensions macro)', page: 7 },
      { label: '2.7 - 2.8 Synthèse PESTEL et hiérarchisation des variables pivots', page: 10 },
      { label: '2.9 - 2.12 SWOT (éléments de présentation) et matrice TOWS', page: 11 },
    ],
  },
  {
    title: "Partie 3 : Analyse du Modèle d’Affaires (Business Model)",
    page: 13,
    items: [
      { label: '3.1 - 3.3 Modèle d’affaires et positionnement face aux agences', page: 13 },
      { label: '3.4 Bilan et compte de résultat : ce que l’on peut savoir', page: 14 },
      { label: '3.5 - 3.6 Parties prenantes (Freeman) et poids des bénévoles', page: 15 },
      { label: '3.7 - 3.8 Théorie des ressources (RBV)', page: 16 },
      { label: '3.9 - 3.10 Modèle VRIO de Barney', page: 17 },
    ],
  },
  {
    title: "Partie 4 : Analyse des Stratégies à l’Œuvre",
    page: 18,
    items: [
      { label: '4.1 - 4.2 Stratégie sportive et rachat des Dragons de Rouen', page: 18 },
      { label: '4.3 - 4.4 Stratégie commerciale et hospitalités B2B', page: 19 },
      { label: '4.5 - 4.6 Stratégie territoriale', page: 20 },
      { label: '4.7 - 4.8 Stratégie sociétale, RSE et écologie', page: 21 },
      { label: '4.9 Ce qui pousse l’agence à s’engager (moteurs)', page: 22 },
    ],
  },
  {
    title: 'Partie 5 : Analyse Prospective (Valant Conclusion)',
    page: 23,
    items: [
      { label: '5.1 - 5.2 Prospective stratégique et fable de Mintzberg', page: 23 },
      { label: '5.3 - 5.4 Feuille de route 2026-2030 et conclusion générale', page: 24 },
    ],
  },
  {
    title: 'Partie 6 : Sources et Bibliographie Académique Complète',
    page: 25,
    items: [
      { label: '6.1 - 6.3 Ouvrages, supports de cours, presse et sites', page: 25 },
    ],
  },
]

export const DossierPage02Sommaire: React.FC<DossierPageProps> = ({
  id,
  pageNumber,
  onNavigatePage
}) => {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, targetPage: number) => {
    if (onNavigatePage) {
      e.preventDefault()
      onNavigatePage(targetPage)
    }
  }

  return (
    <div
      id={id}
      className="a4-page-container bg-white text-black shadow-md relative flex flex-col justify-between select-text"
      style={{ boxSizing: 'border-box' }}
    >
      {/* En-tête courant académique */}
      <div className="page-header pb-1 mb-2 flex items-center justify-between text-[10pt] text-gray-700 border-b border-gray-400 shrink-0 w-full overflow-hidden">
        <span className="uppercase tracking-wide whitespace-nowrap shrink-0">Stratégie des OS : Cas Sport Plus Conseil</span>
        <span className="italic whitespace-nowrap shrink-0">Sommaire Général</span>
      </div>

      {/* Corps du Sommaire - strict TNR 12pt, interligne 1,5, alignement à gauche strict */}
      <div className="sommaire-container flex-1 flex flex-col justify-start py-1 text-[12pt] leading-[1.5]">
        <div className="text-center mb-2 w-full">
          <h1
            className="text-[14pt] font-bold uppercase tracking-wider text-black"
            style={{ textAlign: 'center' }}
          >
            Sommaire Général
          </h1>
          <div className="w-16 h-0.5 bg-black mx-auto mt-1" />
        </div>

        {/* INTRODUCTION */}
        <div className="mb-1.5">
          <a
            href="#dossier-page-3"
            onClick={(e) => handleClick(e, 3)}
            className="flex items-baseline justify-between w-full text-black hover:text-blue-800 transition-colors group cursor-pointer"
            title="Aller à la page 3"
          >
            <span className="font-bold text-[12pt] shrink min-w-0 text-left" style={{ textAlign: 'left', wordSpacing: 'normal' }}>
              Introduction Générale et Problématique Stratégique
            </span>
            <span className="flex-1 mx-2 border-b border-dotted border-gray-400 group-hover:border-blue-800 min-w-[16px]" />
            <span className="font-bold text-[12pt] shrink-0 whitespace-nowrap ml-2">Page 3</span>
          </a>
        </div>

        {/* PARTIES 1 A 6 */}
        {SOMMAIRE_SECTIONS.map((section) => (
          <div key={section.title} className="mb-1.5">
            <a
              href={`#dossier-page-${section.page}`}
              onClick={(e) => handleClick(e, section.page)}
              className="flex items-baseline justify-between w-full text-black hover:text-blue-800 transition-colors group cursor-pointer"
              title={`Aller à la page ${section.page}`}
            >
              <span className="font-bold text-[12pt] shrink min-w-0 text-left" style={{ textAlign: 'left', wordSpacing: 'normal' }}>
                {section.title}
              </span>
              <span className="flex-1 mx-2 border-b border-dotted border-gray-400 group-hover:border-blue-800 min-w-[16px]" />
              <span className="font-bold text-[12pt] shrink-0 whitespace-nowrap ml-2">Page {section.page}</span>
            </a>
            <div className="pl-5 text-[12pt] leading-[1.5] text-gray-800">
              {section.items.map((item) => (
                <a
                  key={item.label}
                  href={`#dossier-page-${item.page}`}
                  onClick={(e) => handleClick(e, item.page)}
                  className="flex items-baseline justify-between w-full hover:text-blue-800 transition-colors group cursor-pointer"
                >
                  <span className="group-hover:underline shrink min-w-0 text-left" style={{ textAlign: 'left' }}>
                    {item.label}
                  </span>
                  <span className="flex-1 mx-2 border-b border-dotted border-gray-300 min-w-[16px]" />
                  <span className="text-gray-700 shrink-0 whitespace-nowrap ml-2">{item.page}</span>
                </a>
              ))}
            </div>
          </div>
        ))}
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
