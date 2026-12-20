import { useState, useEffect } from 'react'
import { DossierCoverPage } from './components/dossier/DossierCoverPage'
import { DossierPage02Sommaire } from './components/dossier/DossierPage02Sommaire'
import { DossierPage03Intro } from './components/dossier/DossierPage03Intro'
import { DossierPage04Genesis } from './components/dossier/DossierPage04Genesis'
import { DossierPage05Mergers } from './components/dossier/DossierPage05Mergers'
import { DossierPage06Portfolio } from './components/dossier/DossierPage06Portfolio'
import { DossierPage07Governance } from './components/dossier/DossierPage07Governance'
import { DossierPage08Benchmark } from './components/dossier/DossierPage08Benchmark'
import { DossierPage07PestelPolEco } from './components/dossier/DossierPage07PestelPolEco'
import { DossierPage08PestelSocTech } from './components/dossier/DossierPage08PestelSocTech'
import { DossierPage09PestelEnvLeg } from './components/dossier/DossierPage09PestelEnvLeg'
import { DossierPagePestelSynthesis } from './components/dossier/DossierPagePestelSynthesis'
import { DossierPage10PorterForces } from './components/dossier/DossierPage10PorterForces'
import { DossierPage11Swot } from './components/dossier/DossierPage11Swot'
import { DossierPageTowsOperational } from './components/dossier/DossierPageTowsOperational'
import { DossierPage12BusinessModel } from './components/dossier/DossierPage12BusinessModel'
import { DossierPageRcovFinancial } from './components/dossier/DossierPageRcovFinancial'
import { DossierPage13Stakeholders } from './components/dossier/DossierPage13Stakeholders'
import { DossierPageStakeholdersMatrix } from './components/dossier/DossierPageStakeholdersMatrix'
import { DossierPage14ResourcesRbv } from './components/dossier/DossierPage14ResourcesRbv'
import { DossierPage15VrioModel } from './components/dossier/DossierPage15VrioModel'
import { DossierPage16SportStrategy } from './components/dossier/DossierPage16SportStrategy'
import { DossierPage17CommercialStrategy } from './components/dossier/DossierPage17CommercialStrategy'
import { DossierPage18TerritorialStrategy } from './components/dossier/DossierPage18TerritorialStrategy'
import { DossierPage19RseStrategy } from './components/dossier/DossierPage19RseStrategy'
import { DossierPageMediaStrategy } from './components/dossier/DossierPageMediaStrategy'
import { DossierPageRiskStrategy } from './components/dossier/DossierPageRiskStrategy'
import { DossierPage20ProspectiveMintzberg } from './components/dossier/DossierPage20ProspectiveMintzberg'
import { DossierPageRoadmap } from './components/dossier/DossierPageRoadmap'
import { DossierPage21Bibliography } from './components/dossier/DossierPage21Bibliography'
import { Td1EvaluationPage } from './components/Td1EvaluationPage'

import { CommentsPanel } from './components/CommentsPanel'
import {
  type DossierComment,
  fetchDossierComments,
  subscribeToDossierComments,
  deleteDossierComment,
  toggleDossierCommentResolved
} from './lib/supabase'
import { Printer, MessageSquare, ChevronDown, FileText, Target } from 'lucide-react'

interface DossierPageConfig {
  num: number
  title: string
  render: (p: number, t: number, onNav?: (pn: number) => void) => React.ReactNode
}

const DOSSIER_PAGES: DossierPageConfig[] = [
  { num: 1, title: 'Page de Garde Académique', render: (p, t) => <DossierCoverPage id={`dossier-page-${p}`} pageNumber={p} totalPages={t} /> },
  { num: 2, title: 'Sommaire Général (Cliquable)', render: (p, t, onNav) => <DossierPage02Sommaire id={`dossier-page-${p}`} pageNumber={p} totalPages={t} onNavigatePage={onNav} /> },
  { num: 3, title: 'Introduction Générale & Problématique', render: (p, t) => <DossierPage03Intro id={`dossier-page-${p}`} pageNumber={p} totalPages={t} /> },
  { num: 4, title: "Genèse, PME & Culture d'Entreprise", render: (p, t) => <DossierPage04Genesis id={`dossier-page-${p}`} pageNumber={p} totalPages={t} /> },
  { num: 5, title: 'Rapprochements & Alliances Stratégiques', render: (p, t) => <DossierPage05Mergers id={`dossier-page-${p}`} pageNumber={p} totalPages={t} /> },
  { num: 6, title: "Portefeuille Multisport d'Événements", render: (p, t) => <DossierPage06Portfolio id={`dossier-page-${p}`} pageNumber={p} totalPages={t} /> },
  { num: 7, title: 'Gouvernance & Organisation Interne', render: (p, t) => <DossierPage07Governance id={`dossier-page-${p}`} pageNumber={p} totalPages={t} /> },
  { num: 8, title: 'Benchmark & Positionnement Concurrentiel', render: (p, t) => <DossierPage08Benchmark id={`dossier-page-${p}`} pageNumber={p} totalPages={t} /> },
  { num: 9, title: 'PESTEL : Dimensions Politique & Économique', render: (p, t) => <DossierPage07PestelPolEco id={`dossier-page-${p}`} pageNumber={p} totalPages={t} /> },
  { num: 10, title: 'PESTEL : Dimensions Sociale & Technologique', render: (p, t) => <DossierPage08PestelSocTech id={`dossier-page-${p}`} pageNumber={p} totalPages={t} /> },
  { num: 11, title: 'PESTEL : Dimensions Écologique & Légale', render: (p, t) => <DossierPage09PestelEnvLeg id={`dossier-page-${p}`} pageNumber={p} totalPages={t} /> },
  { num: 12, title: 'Synthèse PESTEL & Variables Pivots', render: (p, t) => <DossierPagePestelSynthesis id={`dossier-page-${p}`} pageNumber={p} totalPages={t} /> },
  { num: 13, title: 'SWOT 1/2 : Forces & Vulnérabilités Internes', render: (p, t) => <DossierPage10PorterForces id={`dossier-page-${p}`} pageNumber={p} totalPages={t} /> },
  { num: 14, title: 'SWOT 2/2 : Opportunités, Menaces & Matrice TOWS', render: (p, t) => <DossierPage11Swot id={`dossier-page-${p}`} pageNumber={p} totalPages={t} /> },
  { num: 15, title: 'Déploiement Opérationnel de la Matrice TOWS', render: (p, t) => <DossierPageTowsOperational id={`dossier-page-${p}`} pageNumber={p} totalPages={t} /> },
  { num: 16, title: "Modèle d'Affaires dans les OS 2 (RCOV)", render: (p, t) => <DossierPage12BusinessModel id={`dossier-page-${p}`} pageNumber={p} totalPages={t} /> },
  { num: 17, title: 'Architecture Financière RCOV & Point Mort', render: (p, t) => <DossierPageRcovFinancial id={`dossier-page-${p}`} pageNumber={p} totalPages={t} /> },
  { num: 18, title: 'Cartographie des Parties Prenantes', render: (p, t) => <DossierPage13Stakeholders id={`dossier-page-${p}`} pageNumber={p} totalPages={t} /> },
  { num: 19, title: 'Matrice Pouvoir / Intérêt (Mendelow)', render: (p, t) => <DossierPageStakeholdersMatrix id={`dossier-page-${p}`} pageNumber={p} totalPages={t} /> },
  { num: 20, title: 'Théorie des Ressources (RBV)', render: (p, t) => <DossierPage14ResourcesRbv id={`dossier-page-${p}`} pageNumber={p} totalPages={t} /> },
  { num: 21, title: 'Modèle VRIO de Barney', render: (p, t) => <DossierPage15VrioModel id={`dossier-page-${p}`} pageNumber={p} totalPages={t} /> },
  { num: 22, title: "Stratégie Sportive de l'Agence", render: (p, t) => <DossierPage16SportStrategy id={`dossier-page-${p}`} pageNumber={p} totalPages={t} /> },
  { num: 23, title: 'Stratégie Commerciale & Hospitalités B2B', render: (p, t) => <DossierPage17CommercialStrategy id={`dossier-page-${p}`} pageNumber={p} totalPages={t} /> },
  { num: 24, title: 'Stratégie Territoriale & Pouvoirs Publics', render: (p, t) => <DossierPage18TerritorialStrategy id={`dossier-page-${p}`} pageNumber={p} totalPages={t} /> },
  { num: 25, title: 'Stratégie Sociétale, Parité & RSE', render: (p, t) => <DossierPage19RseStrategy id={`dossier-page-${p}`} pageNumber={p} totalPages={t} /> },
  { num: 26, title: 'Stratégie Audiovisuelle & Médias (TV Sport Events)', render: (p, t) => <DossierPageMediaStrategy id={`dossier-page-${p}`} pageNumber={p} totalPages={t} /> },
  { num: 27, title: 'Stratégie de Gestion des Risques & Change USD/EUR', render: (p, t) => <DossierPageRiskStrategy id={`dossier-page-${p}`} pageNumber={p} totalPages={t} /> },
  { num: 28, title: 'Prospective & Fable de Mintzberg', render: (p, t) => <DossierPage20ProspectiveMintzberg id={`dossier-page-${p}`} pageNumber={p} totalPages={t} /> },
  { num: 29, title: 'Feuille de Route Stratégique 2026-2030', render: (p, t) => <DossierPageRoadmap id={`dossier-page-${p}`} pageNumber={p} totalPages={t} /> },
  { num: 30, title: 'Sources & Bibliographie Académique', render: (p, t) => <DossierPage21Bibliography id={`dossier-page-${p}`} pageNumber={p} totalPages={t} /> },
]

export function App() {
  const totalPages = 30
  const [comments, setComments] = useState<DossierComment[]>([])
  const [isCommentsOpen, setIsCommentsOpen] = useState(false)
  const [targetPage, setTargetPage] = useState<number>(1)
  const [currentVisiblePage, setCurrentVisiblePage] = useState<number>(1)
  const [activeView, setActiveView] = useState<'dossier' | 'td1'>('dossier')

  // Synchronisation avec l'ancre URL (#td1 ou #dossier)
  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash.toLowerCase()
      if (hash.includes('td1') || hash.includes('evaluation') || hash.includes('point')) {
        setActiveView('td1')
      } else if (hash.includes('dossier')) {
        setActiveView('dossier')
      }
    }
    handleHash()
    window.addEventListener('hashchange', handleHash)
    return () => window.removeEventListener('hashchange', handleHash)
  }, [])

  const handleSwitchView = (view: 'dossier' | 'td1') => {
    setActiveView(view)
    window.location.hash = view === 'td1' ? '#td1' : '#dossier'
    if (view === 'dossier') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const handleNavigateToDossierPage = (pageNum: number) => {
    setActiveView('dossier')
    window.history.replaceState(null, '', '#dossier')
    setTimeout(() => {
      handleScrollToPage(pageNum)
    }, 80)
  }

  // Calcule dynamiquement quelle page A4 est actuellement la plus visible dans le viewport
  const calculateVisiblePage = (): number => {
    const viewportHeight = window.innerHeight
    const viewportMiddle = viewportHeight / 2
    let bestPage = 1
    let bestVisibleArea = -1

    for (let i = 1; i <= totalPages; i++) {
      const el = document.getElementById(`dossier-page-${i}`) || document.getElementById(`page-wrapper-${i}`)
      if (el) {
        const rect = el.getBoundingClientRect()
        // Si le centre de l'écran croise cette page, c'est immédiatement la page active
        if (rect.top <= viewportMiddle && rect.bottom >= viewportMiddle) {
          return i
        }
        // Sinon, on mesure la hauteur visible de cette page à l'écran
        const visibleTop = Math.max(0, rect.top)
        const visibleBottom = Math.min(viewportHeight, rect.bottom)
        const visibleHeight = Math.max(0, visibleBottom - visibleTop)
        if (visibleHeight > bestVisibleArea) {
          bestVisibleArea = visibleHeight
          bestPage = i
        }
      }
    }
    return bestPage
  }

  // Écouteur de défilement pour synchroniser la page active à l'écran
  useEffect(() => {
    let ticking = false
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const visible = calculateVisiblePage()
          setCurrentVisiblePage(visible)
          ticking = false
        })
        ticking = true
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    const initialPage = calculateVisiblePage()
    window.requestAnimationFrame(() => setCurrentVisiblePage(initialPage))

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [totalPages])

  // Chargement initial des commentaires et écoute temps réel
  useEffect(() => {
    fetchDossierComments().then(setComments)

    const unsubscribe = subscribeToDossierComments(
      (newComment) => {
        setComments((prev) => {
          if (prev.some((c) => c.id === newComment.id)) return prev
          return [newComment, ...prev]
        })
      },
      (updatedComment) => {
        setComments((prev) =>
          prev.map((c) => (c.id === updatedComment.id ? updatedComment : c))
        )
      },
      (deletedId) => {
        setComments((prev) => prev.filter((c) => c.id !== deletedId))
      },
      () => {
        fetchDossierComments().then(setComments)
      }
    )

    return () => {
      unsubscribe()
    }
  }, [])

  const handlePrint = () => {
    window.print()
  }

  // Ouverture des commentaires depuis le bouton fixe : détecte la page actuellement à l'écran
  const handleOpenComments = () => {
    const visible = calculateVisiblePage()
    setCurrentVisiblePage(visible)
    setTargetPage(visible)
    setIsCommentsOpen(true)
  }

  // Ouverture des commentaires depuis l'en-tête d'une page spécifique
  const handleOpenCommentsForPage = (pageNum: number) => {
    setTargetPage(pageNum)
    setIsCommentsOpen(true)
  }

  const handleScrollToPage = (pageNum: number) => {
    const el = document.getElementById(`dossier-page-${pageNum}`)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      setCurrentVisiblePage(pageNum)
    }
  }

  const getPageCommentsCount = (pageNum: number) => {
    return comments.filter((c) => c.page_number === pageNum).length
  }

  // Suppression d'un commentaire synchronisée avec Supabase (mise à jour optimiste)
  const handleDeleteComment = async (id: string): Promise<{ success: boolean; error: string | null }> => {
    setComments((prev) => prev.filter((c) => c.id !== id))
    const result = await deleteDossierComment(id)
    if (result.error) {
      const refreshed = await fetchDossierComments()
      setComments(refreshed)
      return result
    }
    return { success: true, error: null }
  }

  // Marquer un commentaire comme réglé ou le rouvrir (synchronisé avec Supabase)
  const handleToggleResolved = async (
    id: string,
    resolved: boolean
  ): Promise<{ success: boolean; error: string | null }> => {
    setComments((prev) =>
      prev.map((c) => (c.id === id ? { ...c, is_resolved: resolved } : c))
    )
    const result = await toggleDossierCommentResolved(id, resolved)
    if (result.error) {
      const refreshed = await fetchDossierComments()
      setComments(refreshed)
      return result
    }
    return { success: true, error: null }
  }

  return (
    <div className="min-h-screen bg-[#e5e7eb] py-12 px-4 flex flex-col items-center justify-start select-text relative print:min-h-0 print:bg-white print:p-0 print:m-0 print:block">
      
      {/* BARRE DE NAVIGATION ET D'ACTIONS FLOTTANTE EN HAUT */}
      <div className="no-print print:hidden fixed top-3 right-4 z-40 flex items-center gap-2 max-w-[calc(100vw-2rem)]">
        
        {/* COMMUTATEUR DE VUE : DOSSIER (30 PAGES) VS FICHE TD 1 */}
        <div className="flex items-center bg-white/95 backdrop-blur-md p-1 rounded-lg border border-gray-300 shadow-md">
          <button
            onClick={() => handleSwitchView('dossier')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all cursor-pointer ${
              activeView === 'dossier'
                ? 'bg-[#1c2d42] text-white shadow-xs font-semibold'
                : 'text-gray-700 hover:text-gray-900 hover:bg-gray-100'
            }`}
            title="Afficher le dossier académique complet au format A4 officiel (30 pages)"
          >
            <FileText size={13} />
            <span className="hidden sm:inline">Dossier Académique</span>
            <span className="sm:hidden">Dossier</span>
            <span className="text-[10px] opacity-80">(30p)</span>
          </button>
          <button
            onClick={() => handleSwitchView('td1')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all cursor-pointer ${
              activeView === 'td1'
                ? 'bg-blue-600 text-white shadow-xs font-semibold'
                : 'text-gray-700 hover:text-gray-900 hover:bg-gray-100'
            }`}
            title="Afficher la fiche d'évaluation et réponses aux questions du TD 1 d'Aurélien François"
          >
            <Target size={13} />
            <span className="hidden sm:inline">Fiche Évaluation</span>
            <span>TD 1</span>
          </button>
        </div>

        {/* SÉLECTEUR RAPIDE DE NAVIGATION ENTRE LES 30 PAGES (ACTIF EN VUE DOSSIER) */}
        {activeView === 'dossier' && (
          <div className="relative hidden lg:block">
            <select
              value={currentVisiblePage}
              onChange={(e) => handleScrollToPage(Number(e.target.value))}
              className="appearance-none bg-white hover:bg-gray-50 text-gray-800 text-xs font-sans font-medium px-3 py-2 pr-7 rounded-md border border-gray-300 shadow-md cursor-pointer transition-all"
              title="Naviguer directement vers une page du dossier"
            >
              {DOSSIER_PAGES.map((page) => (
                <option key={page.num} value={page.num}>
                  P.{page.num} : {page.title}
                </option>
              ))}
            </select>
            <ChevronDown size={13} className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
          </div>
        )}

        {/* BOUTON COMMENTAIRES / COLLABORATION */}
        <button
          onClick={handleOpenComments}
          className="flex items-center gap-2 bg-white hover:bg-gray-50 text-gray-800 px-3 py-2 rounded-md shadow-md hover:shadow-lg transition-all text-xs font-sans font-medium cursor-pointer border border-gray-300"
          title={`Ouvrir les remarques (Page visible à l'écran : P.${currentVisiblePage})`}
        >
          <div className="relative">
            <MessageSquare size={15} className="text-blue-600" />
            {comments.length > 0 && (
              <span
                className={`absolute -top-1.5 -right-2 text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center ${
                  comments.some((c) => !c.is_resolved) ? 'bg-amber-600' : 'bg-emerald-600'
                }`}
                title={
                  comments.some((c) => !c.is_resolved)
                    ? `${comments.filter((c) => !c.is_resolved).length} remarque(s) en attente`
                    : 'Toutes les remarques sont réglées'
                }
              >
                {comments.filter((c) => !c.is_resolved).length > 0
                  ? comments.filter((c) => !c.is_resolved).length
                  : '✓'}
              </span>
            )}
          </div>
          <span className="hidden sm:inline">Commentaires</span>
          {activeView === 'dossier' && (
            <span className="bg-blue-50 text-blue-700 font-semibold text-[10.5pt] px-1.5 py-0.5 rounded border border-blue-200">
              P.{currentVisiblePage}
            </span>
          )}
        </button>

        {/* BOUTON D'IMPRESSION / EXPORT PDF ACADÉMIQUE */}
        <button
          onClick={handlePrint}
          className="flex items-center gap-2 bg-[#1c2d42] hover:bg-[#0f1b29] text-white px-3.5 py-2 rounded-md shadow-md hover:shadow-lg transition-all text-xs font-serif font-medium cursor-pointer border border-[#2b415e]"
          title={activeView === 'dossier' ? "Imprimer ou exporter en PDF officiel A4 (30 pages)" : "Imprimer la fiche d'évaluation TD 1"}
        >
          <Printer size={14} />
          <span className="hidden sm:inline">Imprimer</span>
        </button>
      </div>

      {/* CONTENU PRINCIPAL SELON LA VUE SÉLECTIONNÉE */}
      {activeView === 'td1' ? (
        <Td1EvaluationPage
          onNavigateToDossierPage={handleNavigateToDossierPage}
          onBackToDossier={() => handleSwitchView('dossier')}
        />
      ) : (
        /* LES 30 PAGES A4 DU DOSSIER ACADÉMIQUE */
        <div className="flex flex-col items-center gap-12 w-full max-w-full print:block print:w-auto print:gap-0 print:p-0 print:m-0">
          {DOSSIER_PAGES.map((page) => (
            <div key={page.num} className="dossier-page-item relative flex flex-col items-center w-full print:block print:w-auto print:m-0 print:p-0">
              <div className="no-print print:hidden w-[210mm] max-w-full flex justify-between items-center mb-1.5 px-1 text-xs text-gray-600">
                <span className="font-semibold text-gray-700">
                  Page {page.num} : {page.title}
                </span>
                <button
                  onClick={() => handleOpenCommentsForPage(page.num)}
                  className="flex items-center gap-1.5 text-blue-700 hover:text-blue-900 bg-white/90 hover:bg-white px-2.5 py-1 rounded-md border border-gray-300 shadow-2xs transition-colors cursor-pointer"
                >
                  <MessageSquare size={12} />
                  <span>Commenter cette page</span>
                  {getPageCommentsCount(page.num) > 0 && (
                    <span className="bg-blue-600 text-white text-[10px] font-bold px-1.5 py-0.2 rounded-full">
                      {getPageCommentsCount(page.num)}
                    </span>
                  )}
                </button>
              </div>
              <div id={`page-wrapper-${page.num}`} className="a4-page-wrapper">
                {page.render(page.num, totalPages, handleScrollToPage)}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* PANNEAU LATÉRAL DE COMMENTAIRES */}
      <CommentsPanel
        isOpen={isCommentsOpen}
        onClose={() => setIsCommentsOpen(false)}
        comments={comments}
        onRefreshComments={() => fetchDossierComments().then(setComments)}
        onDeleteComment={handleDeleteComment}
        onToggleResolved={handleToggleResolved}
        targetPage={targetPage}
        onTargetPageChange={setTargetPage}
        onScrollToPage={handleScrollToPage}
        currentVisiblePage={currentVisiblePage}
      />
    </div>
  )
}

export default App
