import React from 'react'

interface DossierPageProps {
  id?: string
  pageNumber: number
  totalPages: number
}

export const DossierPage12BusinessModel: React.FC<DossierPageProps> = ({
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
        <span className="italic whitespace-nowrap shrink-0">Partie 3 : Modèle d’Affaires et Positionnement</span>
      </div>

      {/* Corps du texte */}
      <div className="academic-body flex-1 flex flex-col justify-start">
        <h2 className="academic-h1">
          3.1 Définition du Business Model et Distinction avec la Stratégie
        </h2>

        <p>
          Pour David Teece (2010) et Joan Magretta (2002), le modèle économique explique « comment l’entreprise crée, livre et vend de la valeur pour gagner de l’argent ». Magretta montre qu’un bon modèle doit réussir deux tests : le test du récit et le test des chiffres. Le modèle RCOV (Lecocq, Demil et Warnier, 2006) relie Ressources et compétences, Coordination, Offre et Volume de revenus et coûts. Porter (2001) et Osterwalder (2010) le définissent comme l’architecture qui crée et capte de la valeur. Pour Aurélien François (2026), il ne faut pas confondre modèle économique et stratégie : le premier décrit comment l’entreprise gagne de l’argent, la seconde regroupe les choix faits pour devancer ses concurrents.
        </p>

        <h2 className="academic-h1">
          3.2 La Spécificité des Organisations Sportives de Niveau 2 (OS 2)
        </h2>

        <p>
          Les organisations de niveau 1 (CIO, FIFA, ligues, clubs) ont d’abord une mission sportive et d’intérêt général. Sport Plus Conseil, au contraire, est une OS 2 : une agence commerciale privée qui doit être rentable pour survivre. Elle investit son propre argent, prend le risque sur la billetterie et le sponsoring, et doit dégager assez de bénéfices pour payer ses salariés, rentabiliser TV Sport Events et couvrir les imprévus techniques de chaque événement.
        </p>

        <h2 className="academic-h1">
          3.3 Où se Situe Sport Plus Conseil Face aux Autres Agences ?
        </h2>

        <p>
          L’annuaire Sporsora (2025/2026) montre un marché français à deux étages. D’un côté, de grands groupes internationaux ou intégrés : Infront, « leader mondial du marketing sportif » (droits médias, hospitalité VIP, production TV, plus de 180 détenteurs de droits), Wasserman (28 pays), Auditoire (co-producteur des cérémonies des Jeux de Paris 2024), Hopscotch Sport ou On Location, filiale d’Endeavor spécialisée dans l’hospitalité premium. De l’autre, des agences indépendantes à taille humaine : Playground (55 personnes, métiers internalisés), KCO Event (créée en 2005, événements sportifs et solidaires) ou Sport Market (conseil en communication sport, sans détention de droits).
        </p>

        <p>
          Sport Plus Conseil appartient à cette seconde famille, avec un modèle plus intégré que ses pairs. Sporsora le présente comme « un des premiers acteurs indépendants de l’organisation d’événements en France ». Sa taille reste celle d’une PME (10 à 19 salariés en 2024) et son rayon d’action surtout national. Mais, contrairement à Sport Market, elle organise elle-même ses événements, les commercialise, produit ses images et exploite un club professionnel. Face à Infront ou Auditoire, elle n’a ni la taille ni le réseau mondial : sa force est l’ancrage local et la maîtrise complète de l’événement.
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
