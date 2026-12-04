import React from 'react'

interface DossierPageProps {
  id?: string
  pageNumber: number
  totalPages: number
}

export const DossierPageMediaStrategy: React.FC<DossierPageProps> = ({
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
        <span className="italic whitespace-nowrap shrink-0">Partie 4 : Stratégie Audiovisuelle &amp; Médias</span>
      </div>

      {/* Corps du texte */}
      <div className="academic-body flex-1 flex flex-col justify-start">
        <h2 className="academic-h1">
          4.9 L&apos;Intégration Verticale Audiovisuelle via TV Sport Events
        </h2>

        <p>
          Contrairement à la majorité des agences événementielles qui sous-traitent intégralement la captation vidéo à des prestataires externes, Sport Plus Conseil a fait le choix stratégique de l&apos;intégration verticale en intégrant la structure TV Sport Events. Cette internalisation transforme profondément la proposition de valeur de l&apos;agence : elle maîtrise en propre la production du signal international en direct, la réalisation multi-caméras, l&apos;habillage graphique et la post-production des contenus numériques.
        </p>

        <p>
          Sur le plan économique, cette intégration permet de capter une marge additionnelle qui échappe habituellement aux organisateurs d&apos;événements, tout en garantissant une réactivité éditoriale totale. Pour des tournois exigeants comme l&apos;Open Capfinances Rouen Métropole (WTA 250) ou les rencontres de la LNB, la capacité à livrer un flux conforme aux standards des diffuseurs nationaux et internationaux (beIN SPORTS, La Chaîne L&apos;Équipe, plateformes OTT fédérales) constitue un argument décisif lors des appels d&apos;offres.
        </p>

        <h2 className="academic-h1">
          4.10 Valorisation des Droits Médias, Contenus Sociaux et Visibilité Sponsors
        </h2>

        <p>
          Dans l&apos;économie contemporaine du spectacle sportif, la valeur d&apos;un événement ne se mesure plus uniquement à la jauge physique de l&apos;enceinte, mais à son empreinte médiatique globale. Grâce à TV Sport Events, Sport Plus Conseil orchestre une stratégie de production de contenus multicanale : diffusion linéaire pour les temps forts sportifs, flux OTT en continu pour les premiers tours, et formats courts verticaux optimisés pour les réseaux sociaux (Instagram, TikTok, YouTube).
        </p>

        <p>
          Cette maîtrise de la chaîne de valeur audiovisuelle démultiplie directement l&apos;attractivité des offres de sponsoring. L&apos;agence peut ainsi garantir aux partenaires privés et aux collectivités territoriales une exposition mesurable (temps de présence à l&apos;écran de la panneautique LED, mentions éditoriales, reprises presse), transformant chaque événement en véritable plateforme médiatique génératrice de retour sur investissement quantifiable.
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
