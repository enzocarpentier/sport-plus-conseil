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
          4.9 Pourquoi Intégrer TV Sport Events en 2019 ? Facteurs et Métiers
        </h2>

        <p>
          Contrairement à la majorité des agences événementielles du réseau Sporsora qui sous-traitent toute la captation vidéo à des prestataires externes, Sport Plus Conseil s&apos;est réunie dès 2019 avec TV Sport Events au sein d&apos;un même groupe (Sporsora, 2025/2026). Trois raisons principales expliquent ce choix : capter la marge financière de la production télévisée au lieu de la laisser à un sous-traitant, garder la maîtrise totale des délais et de la qualité d&apos;image, et répondre aux cahiers des charges stricts des ligues (WTA, LNB, NBA) sans dépendre d&apos;un prestataire tiers.
        </p>

        <p>
          Ce rapprochement a transformé les métiers internes de l&apos;agence. Les équipes ne se limitent plus à la logistique de salle : elles réunissent désormais des profils de régisseurs techniques, réalisateurs multi-caméras, monteurs et chargés de diffusion qui travaillent directement avec les chefs de projet événementiels. En interne, la conception d&apos;un tournoi ou d&apos;une soirée d&apos;arène intègre dès le départ les angles de caméras, l&apos;habillage graphique et les besoins des diffuseurs (beIN SPORTS, La Chaîne L&apos;Équipe).
        </p>

        <h2 className="academic-h1">
          4.10 Lien avec le Modèle d&apos;Affaires : Droits Médias, Réseaux Sociaux et Sponsors
        </h2>

        <p>
          Cette stratégie média soutient directement le modèle d&apos;affaires du groupe. Dans l&apos;économie actuelle du sport, un événement ne vaut plus seulement par le nombre de spectateurs dans les tribunes, mais par son audience sur les écrans. Grâce à TV Sport Events, l&apos;agence produit à la fois les directs télévisés, les flux en ligne (OTT) et des vidéos courtes pour Instagram, TikTok et YouTube.
        </p>

        <p>
          Cette maîtrise complète renforce les ventes B2B et le sponsoring : Sport Plus Conseil peut garantir aux marques partenaires et aux collectivités un temps de visibilité précis à l&apos;écran (panneaux LED, logos, reprises dans la presse). La production audiovisuelle devient ainsi un levier commercial qui sécurise les revenus privés du modèle d&apos;affaires.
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
