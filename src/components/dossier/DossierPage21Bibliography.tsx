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
      <div className="page-header pb-1 mb-2 flex items-center justify-between text-[10pt] text-gray-700 border-b border-gray-400 shrink-0 w-full overflow-hidden">
        <span className="uppercase tracking-wide whitespace-nowrap shrink-0">Stratégie des OS : Cas Sport Plus Conseil</span>
        <span className="italic whitespace-nowrap shrink-0">Partie 6 : Sources &amp; Bibliographie</span>
      </div>

      {/* Corps du texte bibliographique en strict TNR */}
      <div className="academic-body flex-1 flex flex-col justify-start">
        <h2 className="academic-h1 mb-1!">
          6. Sources et Bibliographie Académique de Référence (Normes APA / ISO 690)
        </h2>

        <p className="italic mb-0.5 indent-0! text-[8pt]">
          Corpus théorique du management stratégique, références du cours et sources professionnelles :
        </p>

        {/* 6.1 Ouvrages fondamentaux */}
        <h3 className="font-bold text-black mb-0.5 border-b border-gray-300 pb-0.5 text-[7.6pt]">
          6.1 Ouvrages Fondamentaux et Articles Scientifiques de Référence
        </h3>
        <div className="biblio-compact columns-2 gap-3 mb-0.5">
          <p className="indent-0! text-justify">
            • <strong>BARGET, E., VAILLEAU, P. (2008).</strong> « Management stratégique des organisations sportives », dans <em>Management du sport</em>, De Boeck Supérieur.
          </p>
          <p className="indent-0! text-justify">
            • <strong>BARNEY, J. B. (1991).</strong> « Firm Resources and Sustained Competitive Advantage », <em>Journal of Management</em>, vol. 17, n° 1, p. 99-120.
          </p>
          <p className="indent-0! text-justify">
            • <strong>OSTERWALDER, A., PIGNEUR, Y. (2010).</strong> <em>Business Model Nouvelle Génération</em>, Paris, Pearson.
          </p>
          <p className="indent-0! text-justify">
            • <strong>PORTER, M. E. (2001).</strong> « Strategy and the Internet », <em>Harvard Business Review</em>, vol. 79, n° 3, p. 62-78.
          </p>
          <p className="indent-0! text-justify">
            • <strong>WEIHRICH, H. (1982).</strong> « The TOWS Matrix: A Tool for Situational Analysis », <em>Long Range Planning</em>, vol. 15, n° 2, p. 54-66.
          </p>
          <p className="indent-0! text-justify">
            • <strong>WERNERFELT, B. (1984).</strong> « A Resource-Based View of the Firm », <em>Strategic Management Journal</em>, vol. 5, n° 2, p. 171-180.
          </p>
          <p className="indent-0! text-justify">
            • <strong>BAYLE, E. (2007, 2014).</strong> <em>Les grands dirigeants du sport. 23 portraits de stratégies de management</em>, Bruxelles, De Boeck Éditions.
          </p>
          <p className="indent-0! text-justify">
            • <strong>DETCHENIQUE, G., CEZAR, F. (2023).</strong> « La remise en cause d'un business model dominant : le cas du football français », <em>Innovations</em>, vol. 71, p. 151-178.
          </p>
          <p className="indent-0! text-justify">
            • <strong>FREEMAN, R. E. (1984).</strong> <em>Strategic Management: A Stakeholder Approach</em>, Boston, Pitman Publishing, 276 p.
          </p>
          <p className="indent-0! text-justify">
            • <strong>LECOCQ, X., DEMIL, B., WARNIER, V. (2006).</strong> « Le business model, un outil d&apos;analyse stratégique », <em>Expansion Management Review</em>, n° 123.
          </p>
          <p className="indent-0! text-justify">
            • <strong>MAGRETTA, J. (2002).</strong> « Why Business Models Matter », <em>Harvard Business Review</em>, vol. 80, n° 5, p. 86-92.
          </p>
          <p className="indent-0! text-justify">
            • <strong>MENDELOW, A. L. (1981).</strong> « Environmental Scanning: The Impact of the Stakeholder Concept », <em>Proceedings of the Second International Conference on Information Systems</em>, p. 407-418.
          </p>
          <p className="indent-0! text-justify">
            • <strong>MINTZBERG, H., AHLSTRAND, B., LAMPEL, J. (2009).</strong> <em>Safari en pays stratégie</em>, Paris, Pearson Education France, 496 p.
          </p>
          <p className="indent-0! text-justify">
            • <strong>MORIN, E. (1990).</strong> <em>Introduction à la pensée complexe</em> (concept de « reliance »), Paris, Éditions du Seuil, 158 p.
          </p>
          <p className="indent-0! text-justify">
            • <strong>TEECE, D. J. (2010).</strong> « Business Models, Business Strategy and Innovation », <em>Long Range Planning</em>, vol. 43, n° 2-3, p. 172-194.
          </p>
        </div>

        {/* 6.2 Supports universitaires */}
        <h3 className="font-bold text-black mb-0.5 border-b border-gray-300 pb-0.5 text-[7.6pt]">
          6.2 Supports Pédagogiques Universitaires et Cours Magistraux
        </h3>
        <div className="biblio-compact mb-0.5">
          <p className="indent-0! text-justify">
            • <strong>FRANÇOIS, A. (2026).</strong> <em>Stratégie des Organisations Sportives : Théories des OS, PESTEL, VRIO, RCOV et Business Models</em>, Support de cours magistral et séminaire, UFR STAPS, Université de Rouen Normandie.
          </p>
        </div>

        {/* 6.3 Rapports et sources d'entreprise */}
        <h3 className="font-bold text-black mb-0.5 border-b border-gray-300 pb-0.5 text-[7.6pt]">
          6.3 Rapports Institutionnels, Observatoires Sectoriels et Sources d&apos;Entreprise
        </h3>
        <div className="biblio-compact">
          <p className="indent-0! text-justify">
            • <strong>RAPPORTS &amp; INSTITUTIONS :</strong> SPORSORA (2025/2026), <em>Qui sont les experts du sport business ? Guide officiel, 5e édition</em> (p. 182-189 et fiche Sport Plus Conseil / TV Sport Events p. 212) ; CIO (2021), <em>Agenda Olympique 2020+5</em> ; LNB (2024-2025), <em>Rapports All Star Game</em> ; CDES Limoges (2018), <em>Observatoire du Naming</em> ; Métropole de Rouen Normandie (2024-2025), <em>Dossiers d&apos;impact WTA et Marathon</em> ; Jurisport n° 117 (2012) ; Entretiens de G. Muller et P. Biojout dans <em>L&apos;Équipe</em> et <em>SportBusiness.Club</em>.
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
