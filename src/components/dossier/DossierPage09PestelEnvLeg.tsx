import React from 'react'

interface DossierPageProps {
  id?: string
  pageNumber: number
  totalPages: number
}

export const DossierPage09PestelEnvLeg: React.FC<DossierPageProps> = ({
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
        <span className="italic whitespace-nowrap shrink-0">Partie 2 : PESTEL (Écologique &amp; Légale)</span>
      </div>

      {/* Corps du texte */}
      <div className="academic-body flex-1 flex flex-col justify-start">
        <h2 className="academic-h1">
          2.5 L&apos;Environnement Écologique : Éco-Responsabilité et Décarbonation des Événements
        </h2>

        <p>
          L&apos;écologie est aujourd&apos;hui un enjeu central. En suivant les recommandations de l&apos;Agenda Olympique 2020+5 du CIO et les règles de responsabilité sociétale (RSE, norme ISO 26000), Sport Plus Conseil cherche à réduire l&apos;impact environnemental de ses événements. Comme les déplacements du public représentent la plus grande part de pollution, l&apos;agence travaille avec les transports locaux (gratuité du réseau Astuce pour les coureurs du Seine-Marathon 76) afin d&apos;encourager les trajets sans voiture.
        </p>

        <p>
          Sur le terrain, l&apos;agence a supprimé les bouteilles en plastique jetables sur ses courses, en les remplaçant par des rampes d&apos;eau et des gobelets réutilisables. Les restes alimentaires des espaces VIP sont aussi triés et redistribués avec des associations locales de compostage et d&apos;aide alimentaire. Cette démarche écologique est devenue indispensable pour remporter les appels d&apos;offres des villes et convaincre les sponsors.
        </p>

        <h2 className="academic-h1">
          2.6 L&apos;Environnement Légal : Sécurité des Salles, Contrats et Données
        </h2>

        <p>
          Les lois qui encadrent les événements sportifs en France sont très strictes. Utiliser de grandes salles comme l&apos;Accor Arena ou le Kindarena oblige à respecter les règles des Établissements Recevant du Public (ERP) de 1re catégorie : contrôles de sécurité en préfecture, sorties de secours, systèmes anti-incendie et accès pour les personnes à mobilité réduite. Avec le niveau élevé du plan Vigipirate, l&apos;agence doit aussi engager des agents de sécurité agréés CNAPS et installer des postes de secours avec le SAMU et la Croix-Rouge.
        </p>

        <p>
          En plus de la loi française, l&apos;agence doit respecter les règles très précises des ligues internationales (NBA, WTA) : gestion des droits à l&apos;image des joueurs, protection des sponsors officiels contre les marques concurrentes non autorisées (<em>ambush marketing</em>) et qualité d&apos;éclairage pour la télévision. Enfin, la gestion des billets numériques et des listes d&apos;invités exige un respect strict du Règlement général sur la protection des données (RGPD) pour protéger les données personnelles.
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
