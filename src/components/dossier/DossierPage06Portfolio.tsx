import React from 'react'

interface DossierPageProps {
  id?: string
  pageNumber: number
  totalPages: number
}

export const DossierPage06Portfolio: React.FC<DossierPageProps> = ({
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
        <span className="italic whitespace-nowrap shrink-0">Partie 1 : Portefeuille, Gouvernance &amp; Bénévoles</span>
      </div>

      {/* Corps du texte */}
      <div className="academic-body flex-1 flex flex-col justify-start">
        <h2 className="academic-h1">
          1.5 Un Portefeuille Multisport Équilibré
        </h2>

        <p>
          Le portefeuille couvre plusieurs sports, ce qui limite la dépendance à une seule discipline. En basket-ball, l’agence est opérateur des NBA Paris Games à l’Accor Arena, producteur du All Star Game de la Ligue Nationale de Basket depuis 2015 (après treize ans pour Nike), et organisatrice de la Leaders Cup, des finales LNB et de tournois FIBA 3x3 (site de l’agence). Le All Star Game a réuni 15 912 spectateurs en décembre 2025 (LNB, 2025). En tennis féminin, elle organise l’Open Capfinances Rouen Métropole, passé de WTA 125 en 2022 à WTA 250 en 2024 : 22 000 entrées, 12,6 millions de téléspectateurs dans 68 pays et 70 joueuses en 2025 (Rouen Tourisme, 2025). Le tournoi a été élu meilleur tournoi international féminin français 2025 (site du tournoi, décembre 2025). L’agence organise aussi l’Open BLS de Limoges, plus ancien tournoi WTA 125 du monde (site du tournoi, 2026).
        </p>

        <p>
          En course à pied, elle organise le Seine-Marathon 76, créé à l’initiative du Département de la Seine-Maritime, avec près de 17 000 participants en 2025 sur plusieurs formats, dont un relais entreprises (organisation, 2025 ; La Clé Publique, 2026). Depuis juin 2025, le groupe détient 76 % du club de hockey Rouen Hockey Élite 76 (Paris Normandie, 2025). L’agence travaille aussi pour la Fédération Française de Handball et organise le Trophée BNP Paribas de la Famille ou le Human Padel Open (site de l’agence).
        </p>

        <h2 className="academic-h1">
          1.6 Gouvernance, Entreprise Étendue et Poids des Bénévoles
        </h2>

        <p>
          La gouvernance associe Gaëtan Muller, président, Pascal Biojout, fondateur et directeur général, et Samir Boudjemaa, directeur général chargé de l’audiovisuel (annuaire des entreprises, 2026 ; site de l’agence). L’équipe permanente s’organise en quatre pôles : production et logistique, commercial (sponsoring et hospitalités), communication et billetterie, audiovisuel (TV Sport Events).
        </p>

        <p>
          Pour absorber les pics d’activité, l’agence fonctionne en entreprise étendue : elle mobilise des prestataires (sécurité agréée CNAPS, régie technique, restauration, hôtels) et des collaborateurs ponctuels. Elle s’appuie surtout sur ses bénévoles : plus de 700 sur le Seine-Marathon 76 en 2025 et 93 sur l’Open de Rouen 2026 (organisation, 2025 ; Paris Normandie, 2026), avec les bénévoles du Comité et de la Ligue de Tennis de Normandie et les ramasseurs de balles (site du tournoi, 2026). Sans eux, l’agence ne pourrait pas tenir ces événements dans les mêmes conditions : leur travail non rémunéré est une ressource stratégique (voir 3.6 et 3.8).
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
