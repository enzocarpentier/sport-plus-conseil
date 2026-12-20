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
        <span className="uppercase tracking-wide whitespace-nowrap shrink-0">Stratégie des OS : Cas Sport Plus Conseil</span>
        <span className="italic whitespace-nowrap shrink-0">Partie 3 : Modèle d&apos;Affaires dans les OS 2</span>
      </div>

      {/* Corps du texte */}
      <div className="academic-body flex-1 flex flex-col justify-start">
        <h2 className="academic-h1">
          3.1 Définition Conceptuelle du Business Model et Distinction avec la Stratégie
        </h2>

        <p>
          Pour David Teece (2010) et Joan Magretta (2002), le modèle économique (Business Model) explique « comment l&apos;entreprise crée, livre et vend de la valeur pour gagner de l&apos;argent ». Joan Magretta montre qu&apos;un bon modèle doit réussir deux tests simples : le <em>test du récit</em> (est-ce que l&apos;offre a du sens pour les clients ?) et le <em>test des chiffres</em> (est-ce que l&apos;activité est rentable durablement ?). En France, le modèle RCOV (Lecocq, Demil et Warnier, 2006) complète cette vision en reliant Ressources et compétences (R), Coordination et organisation (C), Offre (O) et Volume de revenus et coûts (V).
        </p>

        <p>
          Pour Michael Porter (2001), le modèle d&apos;affaires explique comment l&apos;entreprise crée et capte de la valeur pour gagner de l&apos;argent. Alexander Osterwalder (2010) le présente comme l&apos;architecture qui transforme les ressources en une offre, crée de la valeur pour le client et en capte une part pour l&apos;organisation.
        </p>

        <p>
          Comme le rappelle Aurélien François en cours, il ne faut pas confondre modèle économique et stratégie : le modèle économique décrit comment l&apos;entreprise fonctionne et gagne de l&apos;argent en interne, tandis que la stratégie regroupe les choix faits pour devancer ses concurrents. Le modèle économique est donc la mise en pratique concrète et financière des décisions prises par la direction de l&apos;agence.
        </p>

        <h2 className="academic-h1">
          3.2 La Spécificité des Organisations Sportives de Niveau 2 (OS 2)
        </h2>

        <p>
          Dans le sport spectacle, il faut bien séparer les organisations de niveau 1 et de niveau 2. Les organisations de niveau 1 (fédérations internationales comme le CIO ou la FIFA, ligues et clubs) ont d&apos;abord une mission sportive et d&apos;intérêt général : leur priorité est l&apos;utilité sociale, l&apos;équité des compétitions et la promotion de leur sport, pas le profit à tout prix.
        </p>

        <p>
          À l&apos;inverse, Sport Plus Conseil est une organisation sportive de niveau 2 (OS 2). En tant qu&apos;agence commerciale privée, elle doit absolument être rentable pour survivre. L&apos;agence investit son propre argent, prend le risque financier sur la billetterie et le sponsoring, et doit dégager assez de bénéfices pour payer ses salariés permanents, rentabiliser TV Sport Events et couvrir les imprévus techniques de chaque événement.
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
