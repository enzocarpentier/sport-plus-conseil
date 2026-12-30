import React from 'react'

interface DossierPageProps {
  id?: string
  pageNumber: number
  totalPages: number
}

export const DossierPage18TerritorialStrategy: React.FC<DossierPageProps> = ({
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
        <span className="italic whitespace-nowrap shrink-0">Partie 4 : Stratégie Territoriale</span>
      </div>

      {/* Corps du texte */}
      <div className="academic-body flex-1 flex flex-col justify-start">
        <h2 className="academic-h1">
          4.5 Le Grand Événement comme Levier d’Attractivité et de Marketing Territorial
        </h2>

        <p>
          Sport Plus Conseil travaille en lien étroit avec les villes et les régions. Aujourd’hui, les grandes agglomérations utilisent les événements sportifs pour faire connaître leur territoire, renforcer la fierté des habitants et attirer des visiteurs. L’agence a su devenir un partenaire fiable capable de transformer ces projets publics en réussites concrètes sur le terrain.
        </p>

        <p>
          L’installation de l’Open Capfinances Rouen Métropole au Kindarena en est l’exemple le plus visible. Diffusé dans 68 pays pour 12,6 millions de téléspectateurs (Rouen Tourisme, 2025) grâce aux chaînes partenaires de la WTA, le tournoi a attiré 22 000 entrées et 70 joueuses en 2025 (Métropole Rouen Normandie, 2025), pour une dotation de 275 094 dollars (WTA, 2025). Il offre aussi à la Métropole Rouen Normandie une belle exposition à l’international, en associant le nom de la ville à de grandes joueuses mondiales. De la même façon, le parcours du Seine-Marathon 76 le long des quais met en valeur les monuments et les paysages de Rouen.
        </p>

        <h2 className="academic-h1">
          4.6 Retombées Économiques Locales et Partenariat Public-Privé
        </h2>

        <p>
          Au-delà de l’image, les événements organisés par Sport Plus Conseil rapportent concrètement de l’argent à l’économie locale. Pendant la semaine de l’Open de tennis et le week-end du Seine-Marathon, les hôtels de l’agglomération rouennaise accueillent les joueuses, les arbitres, les journalistes et les milliers de coureurs venus de toute la France. Les restaurants, les commerces et les transports locaux profitent directement de cette activité.
        </p>

        <p>
          Ces retombées justifient un partenariat équilibré entre le privé et le public. L’agence ne se contente pas de demander des aides : elle aide la ville à faire vivre et à rentabiliser ses grands équipements sportifs. En organisant du tennis international au Kindarena ou du hockey à la patinoire de l’Île Lacroix, Sport Plus Conseil permet à la Métropole de valoriser ses infrastructures publiques, ce qui satisfait à la fois les élus et l’agence.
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
