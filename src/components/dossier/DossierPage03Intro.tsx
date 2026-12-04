import React from 'react'

interface DossierPageProps {
  id?: string
  pageNumber: number
  totalPages: number
}

export const DossierPage03Intro: React.FC<DossierPageProps> = ({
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
        <span className="italic whitespace-nowrap shrink-0">Introduction Générale &amp; Problématique</span>
      </div>

      {/* Corps du texte */}
      <div className="academic-body flex-1 flex flex-col justify-start">
        <h2 className="academic-h1">
          Introduction Générale et Problématique Stratégique
        </h2>

        <p>
          Comme l&apos;expliquent Éric Barget et Patrick Vailleau (2008), le management stratégique d&apos;une organisation sportive répond à trois besoins essentiels : fixer un cap clair en tenant compte du marché et des moyens internes, concentrer les ressources de l&apos;équipe vers un même objectif, et définir clairement l&apos;identité de la structure vis-à-vis de ses partenaires. Dans un secteur du spectacle sportif très médiatisé et soumis à l&apos;incertitude des résultats, avoir une stratégie solide est indispensable pour durer.
        </p>

        <p>
          Dans ce secteur, le modèle d&apos;Emmanuel Bayle (2007), repris dans le cours d&apos;Aurélien François, classe les organisations sportives en quatre niveaux. Le niveau 1 (fédérations, ligues, clubs) gère les compétitions et l&apos;intérêt général, tandis que les organisations de niveau 2 (agences de conseil, régies et organisateurs d&apos;événements) fonctionnent selon une logique commerciale de prestation de services. Pour ces agences privées, la rentabilité économique, l&apos;équilibre des budgets et la gestion des risques sont directement vitaux pour leur indépendance.
        </p>

        <p>
          En France, Sport Plus Conseil est un très bon exemple d&apos;organisation sportive de niveau 2. Créée en 1996 par Pascal Biojout et présidée depuis 2015 par Gaëtan Muller, l&apos;agence est restée une PME indépendante d&apos;une quinzaine de salariés permanents, tout en pilotant des événements majeurs : opérateur des NBA Paris Games, coproducteur du All Star Game LNB à l&apos;Accor Arena, organisateur du Seine-Marathon 76 (plus de 10 000 coureurs), promoteur du tournoi Open Capfinances Rouen Métropole (WTA 250) et actionnaire majoritaire des Dragons de Rouen (RHE 76).
        </p>

        <p>
          La problématique centrale de ce dossier est donc la suivante : <em>comment une agence sportive de niveau 2 à taille humaine réussit-elle à rester rentable et compétitive face aux géants de l&apos;événementiel, en combinant maîtrise terrain, ancrage local et engagement sociétal ?</em> Notre étude suivra six étapes : la présentation de l&apos;entreprise (Partie 1), l&apos;analyse de son environnement (Partie 2), son modèle économique (Partie 3), ses stratégies concrètes (Partie 4), ses perspectives d&apos;avenir avec Mintzberg (Partie 5) et la bibliographie (Partie 6).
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
