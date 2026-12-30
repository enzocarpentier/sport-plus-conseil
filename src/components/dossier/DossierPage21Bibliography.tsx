import React from 'react'

interface DossierPageProps {
  id?: string
  pageNumber: number
  totalPages: number
}

export const DossierPage21Bibliography: React.FC<DossierPageProps> = ({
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
      <div className="page-header pb-1 mb-1 flex items-center justify-between text-[10pt] text-gray-700 border-b border-gray-400 shrink-0 w-full overflow-hidden">
        <span className="uppercase tracking-wide whitespace-nowrap shrink-0">Stratégie des OS : Cas Sport Plus Conseil</span>
        <span className="italic whitespace-nowrap shrink-0">Partie 6 : Sources &amp; Bibliographie</span>
      </div>

      {/* Corps du texte bibliographique en strict TNR */}
      <div className="academic-body flex-1 flex flex-col justify-start">
        <h2 className="academic-h1 mb-1!">
          6. Sources et Bibliographie Académique de Référence (Normes APA / ISO 690)
        </h2>


        {/* 6.1 Ouvrages fondamentaux */}
        <h3 className="font-bold text-black mb-0.5 border-b border-gray-300 pb-0.5">
          6.1 Ouvrages Fondamentaux et Articles Scientifiques de Référence
        </h3>
        <div className="bibliography">
          <p className="bibliography-line">
            • <strong>BARNEY, J. B. (1991).</strong> « Firm Resources and Sustained Competitive Advantage », <em>Journal of Management</em>, 17(1), p. 99-120.
          </p>
          <p className="bibliography-line">
            • <strong>OSTERWALDER, A., PIGNEUR, Y. (2010).</strong> <em>Business Model Nouvelle Génération</em>, Paris, Pearson.
          </p>
          <p className="bibliography-line">
            • <strong>PORTER, M. E. (2001).</strong> « Strategy and the Internet », <em>Harvard Business Review</em>, 79(3), p. 62-78.
          </p>
          <p className="bibliography-line">
            • <strong>FREEMAN, R. E. (1984).</strong> <em>Strategic Management: A Stakeholder Approach</em>, Boston, Pitman, 276 p.
          </p>
          <p className="bibliography-line">
            • <strong>LECOCQ, X., DEMIL, B., WARNIER, V. (2006).</strong> « Le business model, un outil d’analyse stratégique », <em>Expansion Management Review</em>, n° 123.
          </p>
          <p className="bibliography-line">
            • <strong>MAGRETTA, J. (2002).</strong> « Why Business Models Matter », <em>Harvard Business Review</em>, 80(5), p. 86-92.
          </p>
          <p className="bibliography-line">
            • <strong>MINTZBERG, H., AHLSTRAND, B., LAMPEL, J. (2009).</strong> <em>Safari en pays stratégie</em>, Paris, Pearson, 496 p.
          </p>
          <p className="bibliography-line">
            • <strong>MORIN, E. (1990).</strong> <em>Introduction à la pensée complexe</em>, Paris, ESF éditeur, 158 p.
          </p>
          <p className="bibliography-line">
            • <strong>TEECE, D. J. (2010).</strong> « Business Models, Business Strategy and Innovation », <em>Long Range Planning</em>, vol. 43, n° 2-3, p. 172-194.
          </p>
        </div>

        {/* 6.2 Supports universitaires */}
        <h3 className="font-bold text-black mb-0.5 border-b border-gray-300 pb-0.5">
          6.2 Supports Pédagogiques Universitaires et Cours Magistraux
        </h3>
        <div className="bibliography">
          <p className="bibliography-line">
            • <strong>FRANÇOIS, A. (2026).</strong> Cours magistral de <em>Stratégie des OS</em>, UFR STAPS, Université de Rouen Normandie.
          </p>
        </div>

        {/* 6.3 Rapports et sources d'entreprise */}
        <h3 className="font-bold text-black mb-0.5 border-b border-gray-300 pb-0.5">
          6.3 Rapports, Presse, Sites et Bases Publiques (Décembre 2026)
        </h3>
        <div className="bibliography">
          <p className="bibliography-line">
            • <strong>RAPPORTS &amp; INSTITUTIONS :</strong> Sporsora (2025/2026), <em>Qui sont les experts du sport business ?</em>, 5e éd. (p. 182-189, 212-213) ; CIO (2021), <em>Agenda 2020+5</em> ; LNB (2025), <em>Bilan All Star Game</em> ; CDES Limoges (2018), <em>Observatoire du Naming</em> ; Métropole Rouen Normandie, WTA et Seine-Marathon 76 (2025), <em>dossiers d’impact</em> ; Rouen Tourisme (2025).
          </p>
          <p className="bibliography-line">
            • <strong>PRESSE :</strong> <em>L’Équipe</em> (16 avril 2024 ; 12 août 2025) ; <em>France 3 Régions</em> (27 avril 2024) ; <em>ICI</em> (23 juin 2025 ; 28 décembre 2026) ; <em>Paris Normandie</em> (2025-2026) ; <em>La Clé Publique</em> (20 septembre 2026) ; <em>Hockey Hebdo</em> (16 septembre 2026) ; <em>Tendance Ouest</em> (26 septembre 2026) ; <em>SportBusiness.Club</em> (15 avril 2026) ; <em>Sport Buzz Business</em> (13 février 2014) ; <em>Tennis Actu</em> (20 avril 2024).
          </p>
          <p className="bibliography-line">
            • <strong>SITES &amp; BASES :</strong> annuaire des entreprises (recherche-entreprises.api.gouv.fr) ; Pappers (SIREN 403 544 281) ; échange avec l’agence (décembre 2026).
          </p>
        </div>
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
