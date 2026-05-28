import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronLeft, 
  ChevronRight, 
  Play, 
  Pause, 
  Maximize2, 
  Minimize2, 
  Layers, 
  ShieldCheck, 
  AlertTriangle, 
  TrendingUp, 
  RefreshCw, 
  Check, 
  Target, 
  Eye, 
  Menu, 
  X, 
  Mail, 
  Globe, 
  HelpCircle, 
  Sparkles, 
  Users, 
  FileCheck2, 
  Building2,
  ListRestart,
  Coins,
  Handshake,
  Download
} from 'lucide-react';

// Subcomponents
import DashboardMockup from './components/DashboardMockup';
import ColombiaMapVisual from './components/ColombiaMapVisual';
import ComparisonTable from './components/ComparisonTable';
import TransactionCalculator from './components/TransactionCalculator';
import StellarIntegrationDemo from './components/StellarIntegrationDemo';
import BalanceTraceSimulator from './components/BalanceTraceSimulator';
import { generatePitchDeckPDF } from './utils/pdfGenerator';

const StellarLogo = ({ className = "w-5 h-5" }) => (
  <svg viewBox="0 0 32 32" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <path 
      d="M23.13 9.292l-2.4 1.224-11.598 5.907A6.909 6.909 0 0119.35 9.498l1.374-.7.205-.105a8.439 8.439 0 00-13.371 7.472 1.535 1.535 0 01-.834 1.484l-.725.37v1.724l2.134-1.088.691-.353.681-.347 12.226-6.23 1.374-.699 2.84-1.447V7.856L23.13 9.292zm2.816 2.012L10.201 19.32l-1.374.7L6 21.463v1.723l2.808-1.43 2.401-1.224 11.61-5.916a6.909 6.909 0 01-10.229 6.93l-.085.045-1.49.76a8.439 8.439 0 0013.372-7.475 1.536 1.536 0 01.833-1.483l.726-.37v-1.718z" 
      fill="currentColor"
    />
  </svg>
);

const TeamAvatar = ({ name }: { name: string }) => {
  switch (name) {
    case "Ariel R":
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full align-bottom select-none pointer-events-none" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Collar & Neck */}
          <path d="M42 75 L42 85 L58 85 L58 75 Z" fill="#211b02" />
          <path d="M35 85 L65 85 L50 97 Z" fill="#ffffff" />
          <path d="M30 90 L70 90 C 70 100, 30 100, 30 90" fill="#211b02" />
          {/* Head */}
          <circle cx="50" cy="55" r="22" fill="#fed7aa" stroke="#211b02" strokeWidth="3" />
          {/* Hair */}
          <path d="M28 48 C28 30, 72 30, 72 48 C66 45, 60 48, 50 44 C40 48, 34 45, 28 48 Z" fill="#211b02" />
          <path d="M28 48 C 26 55, 30 55, 30 48" fill="#211b02" />
          <path d="M72 48 C 74 55, 70 55, 70 48" fill="#211b02" />
          {/* Glasses */}
          <rect x="33" y="49" width="14" height="11" rx="2" stroke="#211b02" strokeWidth="3" fill="none" />
          <rect x="53" y="49" width="14" height="11" rx="2" stroke="#211b02" strokeWidth="3" fill="none" />
          <path d="M47 54 L53 54" stroke="#211b02" strokeWidth="3" />
          {/* Eyes */}
          <circle cx="40" cy="54" r="1.5" fill="#211b02" />
          <circle cx="60" cy="54" r="1.5" fill="#211b02" />
          {/* Nose */}
          <path d="M49 57 C51 60, 52 60, 52 57" stroke="#211b02" strokeWidth="2.5" strokeLinecap="round" />
          {/* Mustache / Beard shadow stubble */}
          <path d="M42 66 C 45 68, 55 68, 58 66" stroke="#211b02" strokeWidth="3" strokeLinecap="round" />
          {/* Smile */}
          <path d="M45 61 Q50 66 55 61" stroke="#211b02" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        </svg>
      );
    case "Sebas M":
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full align-bottom select-none pointer-events-none" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Neck */}
          <path d="M44 72 L44 85 L56 85 L56 72 Z" fill="#211b02" />
          <path d="M30 85 L70 85 L65 100 L35 100 Z" fill="#211b02" stroke="#211b02" strokeWidth="2" />
          {/* Head */}
          <circle cx="50" cy="54" r="21" fill="#ffedd5" stroke="#211b02" strokeWidth="3" />
          {/* Messy Hair / Beanie Cap */}
          <path d="M26 48 C26 30, 74 30, 74 48 Z" fill="#211b02" />
          {/* Cap front peak */}
          <path d="M22 41 C30 31, 70 31, 78 41 Z" fill="#F6DC12" stroke="#211b02" strokeWidth="3" />
          <path d="M28 41 C50 38, 50 38, 72 41" stroke="#211b02" strokeWidth="2.5" />
          {/* Cap button */}
          <circle cx="50" cy="30" r="4" fill="#211b02" />
          {/* Eyes */}
          <circle cx="42" cy="52" r="2.5" fill="#211b02" />
          <circle cx="58" cy="52" r="2.5" fill="#211b02" />
          {/* Nose */}
          <path d="M48 56 L50 58 L52 56" stroke="#211b02" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          {/* Smile */}
          <path d="M42 61 Q50 68 58 61" stroke="#211b02" strokeWidth="3" strokeLinecap="round" fill="none" />
        </svg>
      );
    case "Pedro P":
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full align-bottom select-none pointer-events-none" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Neck */}
          <path d="M43 73 L43 85 L57 85 L57 73 Z" fill="#211b02" />
          <path d="M32 85 C32 85, 35 100, 50 100 C65 100, 68 85, 68 85 Z" fill="#1e1b4b" stroke="#211b02" strokeWidth="3" />
          <path d="M42 85 L50 94 L58 85 Z" fill="#ffedd5" />
          {/* Head */}
          <circle cx="50" cy="54" r="21" fill="#ffedd5" stroke="#211b02" strokeWidth="3" />
          {/* Hair */}
          <path d="M28 45 C32 30, 65 24, 72 38 C72 38, 55 33, 40 40 C35 43, 30 40, 28 45 Z" fill="#211b02" />
          <path d="M29 45 L29 53 L32 50 Z" fill="#211b02" />
          <path d="M71 42 L71 50 L68 47 Z" fill="#211b02" />
          {/* Eyebrows */}
          <path d="M37 47 L45 47" stroke="#211b02" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M55 47 L63 47" stroke="#211b02" strokeWidth="2.5" strokeLinecap="round" />
          {/* Eyes */}
          <circle cx="41" cy="53" r="2.5" fill="#211b02" />
          <circle cx="59" cy="53" r="2.5" fill="#211b02" />
          {/* Nose */}
          <path d="M49 54 L50 58 L52 54" stroke="#211b02" strokeWidth="2.5" strokeLinecap="round" />
          {/* Smile */}
          <path d="M44 63 Q50 67 56 63" stroke="#211b02" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        </svg>
      );
    case "Jose P":
    case "Jose p":
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full align-bottom select-none pointer-events-none" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Neck */}
          <path d="M43 73 L43 85 L57 85 L57 73 Z" fill="#211b02" />
          <path d="M30 85 C30 85, 35 100, 50 100 C65 100, 68 85, 68 85 Z" fill="#4f46e5" stroke="#211b02" strokeWidth="3" />
          <path d="M42 85 L50 94 L58 85 Z" fill="#fed7aa" />
          {/* Head */}
          <circle cx="50" cy="54" r="21" fill="#fed7aa" stroke="#211b02" strokeWidth="3" />
          {/* Curly Hair */}
          <path d="M26 43 C26 28, 74 28, 74 43 C67 36, 50 38, 50 38 C50 38, 33 36, 26 43 Z" fill="#451a03" />
          <circle cx="34" cy="34" r="5" fill="#451a03" />
          <circle cx="42" cy="30" r="5" fill="#451a03" />
          <circle cx="50" cy="28" r="5" fill="#451a03" />
          <circle cx="58" cy="30" r="5" fill="#451a03" />
          <circle cx="66" cy="34" r="5" fill="#451a03" />
          {/* Glasses */}
          <rect x="33" y="47" width="13" height="10" rx="1.5" stroke="#211b02" strokeWidth="2.5" fill="none" />
          <rect x="54" y="47" width="13" height="10" rx="1.5" stroke="#211b02" strokeWidth="2.5" fill="none" />
          <path d="M46 51 L54 51" stroke="#211b02" strokeWidth="2.5" />
          {/* Eyes */}
          <circle cx="39.5" cy="52" r="1.5" fill="#211b02" />
          <circle cx="60.5" cy="52" r="1.5" fill="#211b02" />
          {/* Nose */}
          <path d="M49 55 L50 58 L52 55" stroke="#211b02" strokeWidth="2" strokeLinecap="round" />
          {/* Smile */}
          <path d="M43 62 Q50 67 57 62" stroke="#211b02" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        </svg>
      );
    case "Yeison B":
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full align-bottom select-none pointer-events-none" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Neck */}
          <path d="M43 72 L43 85 L57 85 L57 72 Z" fill="#211b02" />
          {/* Jacket */}
          <path d="M28 85 C28 85, 30 98, 50 98 C70 98, 72 85, 72 85 Z" fill="#15803d" stroke="#211b02" strokeWidth="3" />
          <path d="M40 85 L50 95 L60 85" stroke="#211b02" strokeWidth="3" />
          {/* Head */}
          <circle cx="50" cy="53" r="21" fill="#ffedd5" stroke="#211b02" strokeWidth="3" />
          {/* Spiky hair */}
          <path d="M26 44 C24 33, 35 25, 45 28 C50 25, 60 25, 67 30 C74 34, 76 43, 73 49 C70 45, 65 48, 58 45 C50 49, 44 43, 35 46 C31 48, 28 47, 26 44 Z" fill="#211b02" />
          {/* Winking Face */}
          <circle cx="41" cy="52" r="2.5" fill="#211b02" />
          <path d="M55 52 Q59 48 63 52" stroke="#211b02" strokeWidth="3" strokeLinecap="round" fill="none" />
          {/* Nose */}
          <path d="M48 56 C50 58, 51 58, 51 56" stroke="#211b02" strokeWidth="2.5" strokeLinecap="round" />
          {/* Smile */}
          <path d="M43 61 Q50 69 57 61" stroke="#211b02" strokeWidth="3" strokeLinecap="round" fill="none" />
        </svg>
      );
    case "Dianna M":
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full align-bottom select-none pointer-events-none" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Neck */}
          <path d="M43 73 L43 85 L57 85 L57 73 Z" fill="#211b02" />
          {/* Clothes */}
          <path d="M30 85 L70 85 C70 100, 30 100, 30 85 Z" fill="#be123c" stroke="#211b02" strokeWidth="3" />
          <path d="M45 85 L50 91 L55 85 Z" fill="#fecdd3" />
          {/* Hair behind */}
          <path d="M25 55 C25 80, 75 80, 75 55 Z" fill="#211b02" />
          {/* Head */}
          <circle cx="50" cy="53" r="21" fill="#fecdd3" stroke="#211b02" strokeWidth="3" />
          {/* Bangs */}
          <path d="M26 46 C32 32, 68 32, 74 46 C74 46, 62 38, 50 43 C38 38, 26 46, 26 46 Z" fill="#211b02" />
          <path d="M26 46 C24 55, 27 60, 27 60" stroke="#211b02" strokeWidth="3" strokeLinecap="round" />
          <path d="M74 46 C76 55, 73 60, 73 60" stroke="#211b02" strokeWidth="3" strokeLinecap="round" />
          {/* Elegant Circular Glasses */}
          <circle cx="40" cy="52" r="7" stroke="#211b02" strokeWidth="2.5" fill="none" />
          <circle cx="60" cy="52" r="7" stroke="#211b02" strokeWidth="2.5" fill="none" />
          <path d="M47 52 L53 52" stroke="#211b02" strokeWidth="2.5" />
          {/* Eyes */}
          <circle cx="40" cy="52" r="1.5" fill="#211b02" />
          <circle cx="60" cy="52" r="1.5" fill="#211b02" />
          {/* Nose */}
          <path d="M49 56 C50 58, 51 58, 51 56" stroke="#211b02" strokeWidth="2" strokeLinecap="round" />
          {/* Smile */}
          <path d="M44 61 Q50 66 56 61" stroke="#211b02" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        </svg>
      );
    default:
      return null;
  }
};

export default function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const playIntervalRef = useRef<NodeJS.Timeout | null>(null);
  
  const TOTAL_SLIDES = 16;

  // Slide Metadata for the navigator/drawer
  const slidesInfo = [
    { title: 'Portada - Zeroblanqueo', type: 'Intro' },
    { title: 'El Gran Desafío Fiscal', type: 'Problema' },
    { title: 'Nuestro Norte Estratégico', type: 'Visión' },
    { title: 'Obligaciones y DIAN', type: 'DIAN' },
    { title: 'La Realidad del Trader', type: 'Contexto' },
    { title: 'Presentamos Zeroblanqueo', type: 'Solución' },
    { title: 'Un Mercado en Crecimiento', type: 'Mercado' },
    { title: 'Cómo Transformamos Datos', type: 'Tecnología' },
    { title: 'El Valor de la Automatización', type: 'Comparativa' },
    { title: 'Seguridad Jurídica Total', type: 'Garantía' },
    { title: 'El Auge del Reporte Digital', type: 'Tendencias' },
    { title: 'La Alternativa Inteligente', type: 'Interactiva' },
    { title: 'Ecosistema de Monetización', type: 'Monetización' },
    { title: 'Ejemplo Protocolo Stellar', type: 'Stellar' },
    { title: 'Trazabilidad de Saldos', type: 'Trazabilidad' },
    { title: 'Contacto y Cierre', type: 'Contacto' }
  ];

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'Space') {
        nextSlide();
      } else if (e.key === 'ArrowLeft') {
        prevSlide();
      } else if (e.key === 'Home') {
        setCurrentSlide(0);
      } else if (e.key === 'End') {
        setCurrentSlide(TOTAL_SLIDES - 1);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentSlide]);

  // Autoplay function
  useEffect(() => {
    if (isPlaying) {
      playIntervalRef.current = setInterval(() => {
        nextSlide();
      }, 7000); // 7 seconds slide duration
    } else {
      if (playIntervalRef.current) {
        clearInterval(playIntervalRef.current);
      }
    }
    return () => {
      if (playIntervalRef.current) {
        clearInterval(playIntervalRef.current);
      }
    };
  }, [isPlaying, currentSlide]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % TOTAL_SLIDES);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + TOTAL_SLIDES) % TOTAL_SLIDES);
  };

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  // Listen to fullscreen changes (like Esc key)
  useEffect(() => {
    const onFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange);
  }, []);

  return (
    <div className="min-h-screen bg-[#F6DC12] text-[#211b02] flex flex-col font-sans select-none relative overflow-hidden">
      
      {/* HEADER BAR */}
      <header className="px-6 py-4 flex items-center justify-between border-b border-[#211b02]/15 z-20 backdrop-blur-md bg-[#F6DC12]/90">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="p-2 hover:bg-[#211b02]/10 rounded-lg transition-colors text-[#211b02] relative group"
            title="Índice de Diapositivas"
          >
            {isSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
          
          <div className="flex items-center gap-2">
            <span className="font-display font-black text-lg tracking-tight uppercase border-2 border-[#211b02] px-2.5 py-0.5 rounded-md bg-[#211b02] text-[#F6DC12]">
              ZB
            </span>
            <span className="font-display font-bold text-sm hidden sm:inline-block tracking-wider uppercase text-[#211b02]">
              Zeroblanqueo
            </span>
          </div>
        </div>

        {/* TOP STATUS (Shows current presentation stage) */}
        <div className="text-xs bg-[#211b02] text-white px-3.5 py-1.5 rounded-full font-mono hidden md:flex items-center gap-2 border border-[#211b02]/10">
          <span className="w-2 h-2 rounded-full bg-yellow-400 animate-pulse" />
          <span className="text-[10px] tracking-widest uppercase font-bold text-yellow-300">Tema: Pitch Stellar</span>
          <span className="text-[#999] font-normal">|</span>
          <span className="font-semibold text-yellow-100">Diapositiva {currentSlide + 1} de {TOTAL_SLIDES}</span>
        </div>

        {/* POWER CONTROLS */}
        <div className="flex items-center gap-2">
          {/* Download PDF button */}
          <button
            id="download-pdf-btn"
            onClick={generatePitchDeckPDF}
            className="p-2 bg-[#211b02] hover:bg-[#3d3305] text-yellow-300 rounded-lg transition-all text-xs font-bold flex items-center gap-1.5 cursor-pointer shadow-[2px_2px_0px_0px_rgba(33,27,2,0.3)] hover:scale-[1.02] active:scale-[0.98]"
            title="Descargar Presentación Completa (PDF)"
          >
            <Download className="w-4 h-4" />
            <span className="hidden md:inline">Descargar PDF</span>
          </button>

          {/* Autoplay toggler */}
          <button
            onClick={togglePlay}
            className={`p-2 rounded-lg border border-[#211b02]/25 transition-all text-xs font-semibold flex items-center gap-1.5 cursor-pointer hover:bg-[#211b02]/10 ${
              isPlaying ? 'bg-[#211b02] text-[#F6DC12] border-transparent' : 'text-[#211b02]'
            }`}
            title={isPlaying ? "Pausar presentación" : "Iniciar autoplay (7 seg)"}
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            <span className="hidden md:inline">{isPlaying ? 'Autoplay On' : 'Autoplay'}</span>
          </button>

          {/* Fullscreen toggler */}
          <button
            onClick={toggleFullscreen}
            className="p-2 border border-[#211b02]/25 rounded-lg text-[#211b02] cursor-pointer hover:bg-[#211b02]/10 transition-colors"
            title="Pantalla Completa"
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
        </div>
      </header>

      {/* FLOATING INDEX SIDEBAR */}
      <AnimatePresence>
        {isSidebarOpen && (
          <>
            {/* Backdrop click-away */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSidebarOpen(false)}
              className="absolute inset-0 bg-black/40 z-30 pointer-events-auto"
            />
            {/* Sidebar drawer list */}
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="absolute left-0 top-0 bottom-0 w-80 bg-white border-r-4 border-[#211b02] z-45 p-6 shadow-2xl overflow-y-auto pointer-events-auto text-[#211b02]"
            >
              <div className="flex items-center justify-between pb-4 border-b-2 border-[#211b02]/15 mb-4">
                <div className="font-display font-extrabold text-md tracking-wider uppercase text-[#211b02]">
                  Índice del Deck
                </div>
                <button 
                  onClick={() => setIsSidebarOpen(false)}
                  className="p-1 hover:bg-[#211b02]/10 rounded transition-colors"
                >
                  <X className="w-5 h-5 font-bold" />
                </button>
              </div>

              <div className="space-y-2">
                {slidesInfo.map((slide, idx) => {
                  const isActive = idx === currentSlide;
                  return (
                    <button
                      key={idx}
                      onClick={() => {
                        setCurrentSlide(idx);
                        setIsSidebarOpen(false);
                      }}
                      className={`w-full text-left p-3 rounded-xl border-2 transition-all flex items-start justify-between gap-3 group cursor-pointer ${
                        isActive 
                        ? 'bg-[#F6DC12] border-[#211b02] shadow-[3px_3px_0px_#211b02]' 
                        : 'bg-[#fafafa] border-[#211b02]/15 hover:border-[#211b02]/40 hover:bg-[#f1f1f1]'
                      }`}
                    >
                      <div>
                        <div className="font-mono text-[9px] uppercase tracking-wider text-neutral-500">
                          DIAPOSITIVA {idx + 1} · {slide.type}
                        </div>
                        <div className="font-display font-bold text-xs uppercase text-[#211b02] mt-0.5 group-hover:text-amber-950">
                          {slide.title}
                        </div>
                      </div>
                      <div className={`text-[10px] px-1.5 py-0.5 rounded font-mono font-bold uppercase shrink-0 ${
                        isActive ? 'bg-[#211b02] text-white' : 'bg-neutral-200 text-neutral-600'
                      }`}>
                        #{idx + 1}
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="pt-6 mt-6 border-t-2 border-[#211b02]/10 text-center text-[10px] text-neutral-500 font-mono">
                💡 Presiona las teclas ← / → en tu teclado para avanzar rápidamente.
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* PRESENTATION MAIN SLIDE VIEWPORT */}
      <main className="flex-1 flex items-center justify-center p-2 sm:p-4 md:p-8 relative min-h-0 w-full">
        <div className="w-full max-w-6xl h-auto min-h-[500px] md:min-h-[550px] md:aspect-[16/9] bg-[#F6DC12] rounded-2xl md:rounded-3xl p-4 sm:p-8 md:p-12 border-4 border-[#211b02] shadow-[4px_4px_0px_rgba(33,27,2,1)] md:shadow-[8px_8px_0px_0px_rgba(33,27,2,1)] flex flex-col justify-between relative overflow-y-auto md:overflow-hidden select-text">
          
          {/* Stellar logos in all four corners without background fill - hidden on small mobile to avoid overlaying content */}
          <div className="absolute top-5 left-5 text-[#211b02] opacity-20 md:opacity-65 select-none pointer-events-none z-10 transition-opacity hidden sm:block">
            <StellarLogo className="w-10 h-10 md:w-16 h-16" />
          </div>
          <div className="absolute top-5 right-5 text-[#211b02] opacity-20 md:opacity-65 select-none pointer-events-none z-10 transition-opacity hidden sm:block">
            <StellarLogo className="w-10 h-10 md:w-16 h-16" />
          </div>
          <div className="absolute bottom-5 left-4 md:left-5 text-[#211b02] opacity-20 md:opacity-65 select-none pointer-events-none z-10 transition-opacity hidden sm:block">
            <StellarLogo className="w-10 h-10 md:w-16 h-16" />
          </div>
          <div className="absolute bottom-5 right-4 md:right-5 text-[#211b02] opacity-20 md:opacity-65 select-none pointer-events-none z-10 transition-opacity hidden sm:block">
            <StellarLogo className="w-10 h-10 md:w-16 h-16" />
          </div>

          {/* Subtle decoration background pattern consistent with yellow theme */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -z-10 pointer-events-none" />
          <div className="absolute -bottom-48 -left-48 w-96 h-96 bg-black/5 rounded-full blur-3xl -z-10 pointer-events-none" />

          {/* Animating the slides */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.35, ease: 'easeInOut' }}
              className="flex-1 flex flex-col justify-between"
            >
              
              {/* SLIDE 1: PORTADA */}
              {currentSlide === 0 && (
                <div className="flex-1 flex flex-col justify-center items-center text-center space-y-6 md:space-y-8">
                  <motion.div
                    initial={{ scale: 0.95 }}
                    animate={{ scale: 1 }}
                    className="space-y-4"
                  >
                    <h1 className="text-6xl md:text-8xl font-display font-black tracking-tight text-[#211b02]">
                      Zeroblanqueo
                    </h1>
                    <div className="inline-block bg-[#211b02]/5 px-4 py-2 rounded-xl border border-[#211b02]/10">
                      <p className="text-lg md:text-2xl italic font-serif text-[#3f2f05] font-semibold">
                        “Amigos del ecosistema cripto y las leyes.”
                      </p>
                    </div>
                  </motion.div>
                  
                  <p className="text-md md:text-xl font-display font-medium text-[#4b3c06] uppercase tracking-wider max-w-xl">
                    Solución inteligente para cumplimiento tributario en Colombia
                  </p>
                </div>
              )}

              {/* SLIDE 2: EL GRAN DESAFÍO FISCAL */}
              {currentSlide === 1 && (
                <div className="flex-1 flex flex-col justify-center space-y-6">
                  <div>
                    <span className="text-[10px] md:text-xs font-mono font-bold tracking-widest text-neutral-600 block uppercase mb-1">
                      01 / El Problema Inmediato
                    </span>
                    <h2 className="text-3xl md:text-5xl font-display font-black tracking-tight uppercase text-[#211b02]">
                      El Gran Desafío Fiscal
                    </h2>
                    <div className="w-16 h-1 bg-[#211b02]/85 mt-3 rounded" />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-5 gap-6 items-center">
                    <div className="md:col-span-3 space-y-5">
                      <p className="text-xl md:text-3xl font-display font-extrabold text-[#3a2f02] leading-snug">
                        Invertir es fácil, reportar a la DIAN es una pesadilla.
                      </p>
                      
                      <p className="text-sm md:text-base text-neutral-800 leading-relaxed">
                        Los exchanges no están diseñados para fines fiscales de Colombia. La falta de reportes organizados empuja a los usuarios a riesgos insostenibles de evasión involuntaria o multas catastróficas.
                      </p>
                    </div>

                    {/* Conceptual crypto-chaos vs order flowchart */}
                    <div className="md:col-span-2 bg-white/30 border-2 border-[#211b02] p-5 rounded-2xl flex flex-col gap-3 font-mono text-[11px] font-semibold shadow-sm">
                      <span className="text-[9px] text-[#211b02]/60 uppercase tracking-widest">Flujo Caótico Actual</span>
                      <div className="flex items-center gap-1.5 p-2 bg-rose-500/10 border border-rose-500/20 rounded text-rose-900">
                        <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
                        Exchanges + Wallets (Múltiples APIs)
                      </div>
                      <div className="text-center text-rose-850">↓ EXCEL MANUAL DISPERSO ↓</div>
                      <div className="flex items-center justify-between p-2 bg-rose-500/15 border border-rose-500/30 rounded text-rose-900">
                        <span>Errores de Costo Base (FIFO)</span>
                        <span className="text-[9px] bg-rose-600 text-white px-1 rounded uppercase font-bold">Riesgo</span>
                      </div>
                      <div className="text-center text-[#211b02]/40 font-bold">VS.</div>
                      <div className="flex items-center gap-1.5 p-2 bg-[#211b02] border border-[#211b02] rounded text-yellow-300 font-bold justify-center uppercase tracking-wider">
                        <Check className="w-4 h-4 text-emerald-400 stroke-[3px]" />
                        Zeroblanqueo Automático
                    </div>
                  </div>
                </div>
              </div>
            )}

              {/* SLIDE 3: NUESTRO NORTE ESTRATÉGICO */}
              {currentSlide === 2 && (
                <div className="flex-1 flex flex-col justify-center space-y-6">
                  <div>
                    <span className="text-[10px] md:text-xs font-mono font-bold tracking-widest text-[#211b02]/60 block uppercase mb-1">
                      02 / Visión de Futuro
                    </span>
                    <h2 className="text-3xl md:text-5xl font-display font-black tracking-tight uppercase text-[#211b02]">
                      Nuestro Norte Estratégico
                    </h2>
                    <div className="w-16 h-1 bg-[#211b02]/85 mt-3 rounded" />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Mission Card */}
                    <div className="bg-white/45 border-2 border-[#211b02] p-6 rounded-2xl shadow-sm flex flex-col space-y-3 justify-between">
                      <div className="space-y-2">
                        <div className="p-3 bg-[#211b02] text-[#F6DC12] w-fit rounded-xl border border-[#211b02]">
                          <Target className="w-6 h-6" />
                        </div>
                        <h3 className="text-xl font-display font-black uppercase text-[#211b02]">Misión</h3>
                        <p className="text-xs md:text-sm text-neutral-800 leading-relaxed">
                          Facilitar el cumplimiento tributario mediante tecnología que automatiza la trazabilidad de criptoactivos en Colombia.
                        </p>
                      </div>
                      <span className="text-[9px] uppercase tracking-widest text-[#211b02]/40 font-mono font-bold">PROCESO INTEGRAL automáticO</span>
                    </div>

                    {/* Vision Card */}
                    <div className="bg-white/45 border-2 border-[#211b02] p-6 rounded-2xl shadow-sm flex flex-col space-y-3 justify-between">
                      <div className="space-y-2">
                        <div className="p-3 bg-[#211b02] text-[#F6DC12] w-fit rounded-xl border border-[#211b02]">
                          <Eye className="w-6 h-6" />
                        </div>
                        <h3 className="text-xl font-display font-black uppercase text-[#211b02]">Visión</h3>
                        <p className="text-xs md:text-sm text-neutral-800 leading-relaxed">
                          Ser el estándar de referencia en Latinoamérica para el reporte fiscal cripto, eliminando el estrés de la volatilidad.
                        </p>
                      </div>
                      <span className="text-[9px] uppercase tracking-widest text-[#211b02]/40 font-mono font-bold">ESCALA LATINOAMERICANA</span>
                    </div>
                  </div>
                </div>
              )}

              {/* SLIDE 4: OBLIGACIONES Y DIAN */}
              {currentSlide === 3 && (
                <div className="flex-1 flex flex-col justify-center space-y-6">
                  <div>
                    <span className="text-[10px] md:text-xs font-mono font-bold tracking-widest text-neutral-600 block uppercase mb-1">
                      03 / Obligaciones y Cumplimiento
                    </span>
                    <h2 className="text-3xl md:text-5xl font-display font-black tracking-tight uppercase text-[#211b02]">
                      Declarar es un Deber
                    </h2>
                    <div className="w-16 h-1 bg-[#211b02]/85 mt-3 rounded" />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-5 gap-6 items-center">
                    <div className="md:col-span-3 space-y-4">
                      <p className="text-lg md:text-2xl font-display font-semibold text-[#3a2f02] leading-snug">
                        ¿Tienes Bitcoin, Ethereum u otras criptomonedas y no sabes cómo declararlas ante la DIAN?
                      </p>
                      <p className="text-sm md:text-base text-neutral-800 leading-relaxed font-serif italic bg-white/30 border-l-4 border-[#211b02] pl-3 py-1">
                        Conoce tus obligaciones tributarias, las sanciones por no declarar y cómo regularizar tu situación antes de que la DIAN actúe. Por ello nace <strong className="font-extrabold uppercase text-[#211b02]">zeroblanqueo</strong>.
                      </p>
                      
                      <div className="flex flex-col gap-2 pt-2">
                        <div className="flex items-center gap-2 text-xs font-medium text-neutral-900 bg-white/20 p-2.5 rounded-xl border border-black/5">
                          <span className="w-2.5 h-2.5 rounded-full bg-rose-600 animate-pulse shrink-0" />
                          <span>Evita multas catastróficas y sanciones por inexactitud del patrimonio.</span>
                        </div>
                        <div className="flex items-center gap-2 text-xs font-medium text-neutral-900 bg-white/20 p-2.5 rounded-xl border border-black/5">
                          <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 shrink-0" />
                          <span>Limpia el desorden de tus wallets con reportes unificados listos para tu contador.</span>
                        </div>
                      </div>
                    </div>

                    <div className="md:col-span-2 relative overflow-hidden rounded-2xl border-2 border-[#211b02] shadow-[4px_4px_0px_0px_rgba(33,27,2,1)] bg-neutral-900 aspect-video md:aspect-[4/3] flex items-center justify-center">
                      <img 
                        src="/src/assets/images/crypto_dian_magnifier_1779932624846.png" 
                        alt="Bitcoin bajo la lupa de la DIAN" 
                        className="w-full h-full object-cover rounded-xl"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* SLIDE 5: LA REALIDAD DEL TRADER EN COLOMBIA */}
              {currentSlide === 4 && (
                <div className="flex-1 flex flex-col justify-center space-y-6">
                  <div>
                    <span className="text-[10px] md:text-xs font-mono font-bold tracking-widest text-neutral-600 block uppercase mb-1">
                      04 / Contexto Local
                    </span>
                    <h2 className="text-3xl md:text-5xl font-display font-black tracking-tight uppercase text-[#211b02]">
                      La Realidad del Trader en Colombia
                    </h2>
                    <div className="w-16 h-1 bg-[#211b02]/85 mt-3 rounded" />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Chaos Card */}
                    <div className="bg-white/40 border-2 border-[#211b02] p-5 rounded-2xl flex flex-col justify-between">
                      <div className="space-y-2">
                        <div className="text-[#991b1b] bg-rose-500/10 border border-rose-500/20 px-3 py-1 rounded-full text-[10px] font-mono font-bold w-fit uppercase tracking-wider">
                          Peligro de Desorden
                        </div>
                        <h3 className="text-lg font-display font-extrabold text-[#211b02] uppercase">
                          Caos Operativo
                        </h3>
                        <p className="text-xs text-neutral-800 leading-relaxed md:text-sm">
                          Cientos de transacciones dispersas en múltiples exchanges and wallets frías. La trazabilidad manual es casi imposible y propensa a errores humanos costosos.
                        </p>
                      </div>
                      <div className="text-[10px] text-[#211b02]/60 font-mono pt-3 border-t border-[#211b02]/5 mt-3">
                        ⚠️ Errores habituales en rebalanceo de carteras
                      </div>
                    </div>

                    {/* Penalty Card */}
                    <div className="bg-white/40 border-2 border-[#211b02] p-5 rounded-2xl flex flex-col justify-between">
                      <div className="space-y-2">
                        <div className="text-rose-950 bg-rose-500/20 border border-rose-500/30 px-3 py-1 rounded-full text-[10px] font-mono font-bold w-fit uppercase tracking-wider">
                          Resolución DIAN 2026
                        </div>
                        <h3 className="text-lg font-display font-extrabold text-[#211b02] uppercase">
                          Riesgo Legal
                        </h3>
                        <p className="text-xs text-neutral-800 leading-relaxed md:text-sm">
                          Nuevas reglas de la DIAN para 2026. El incumplimiento puede generar multas de hasta el 1% del valor no reportado y auditorías exhaustivas.
                        </p>
                      </div>
                      <div className="text-[10px] text-rose-800 font-mono font-bold pt-3 border-t border-[#211b02]/5 mt-3">
                        🛑 Riesgos de sanción por inexactitud del reporte
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* SLIDE 6: PRESENTAMOS ZEROBLANQUEO */}
              {currentSlide === 5 && (
                <div className="flex-1 flex flex-col justify-center space-y-4">
                  <div>
                    <span className="text-[10px] md:text-xs font-mono font-bold tracking-widest text-[#211b02]/60 block uppercase mb-0.5">
                      05 / La Solución Completa
                    </span>
                    <h2 className="text-3xl md:text-4xl font-display font-black tracking-tight uppercase text-[#211b02]">
                      Presentamos Zeroblanqueo
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-5 gap-6 items-center">
                    {/* Features checklist column */}
                    <div className="md:col-span-2 space-y-3.5">
                      <div className="space-y-1">
                        <h3 className="text-lg font-display font-black text-[#211b02] uppercase">
                          Información lista para reportar
                        </h3>
                        <p className="text-xs text-neutral-800 leading-relaxed">
                          Software inteligente que captura, organiza y resume automáticamente todos tus movimientos, sin importar la plataforma.
                        </p>
                      </div>

                      <div className="space-y-2 font-mono text-xs">
                        <div className="flex items-center gap-2.5 bg-[#211b02]/5 px-3 py-2 rounded-xl border border-[#211b02]/10 text-neutral-800">
                          <div className="bg-[#211b02] text-[#F6DC12] rounded-full p-0.5">
                            <Check className="w-3.5 h-3.5 stroke-[3px]" />
                          </div>
                          <span>Captura automática de APIs</span>
                        </div>

                        <div className="flex items-center gap-2.5 bg-[#211b02]/5 px-3 py-2 rounded-xl border border-[#211b02]/10 text-neutral-800">
                          <div className="bg-[#211b02] text-[#F6DC12] rounded-full p-0.5">
                            <Check className="w-3.5 h-3.5 stroke-[3px]" />
                          </div>
                          <span>Cálculo de costos base y PnL</span>
                        </div>

                        <div className="flex items-center gap-2.5 bg-[#211b02]/5 px-3 py-2 rounded-xl border border-[#211b02]/10 text-neutral-800">
                          <div className="bg-[#211b02] text-[#F6DC12] rounded-full p-0.5">
                            <Check className="w-3.5 h-3.5 stroke-[3px]" />
                          </div>
                          <span className="font-extrabold text-[#211b02]">Reportes 100% compliant DIAN</span>
                        </div>
                      </div>
                    </div>

                    {/* Animated Tablet Mockup Column */}
                    <div className="md:col-span-3 flex justify-center">
                      <DashboardMockup />
                    </div>
                  </div>
                </div>
              )}

              {/* SLIDE 7: UN MERCADO EN CRECIMIENTO */}
              {currentSlide === 6 && (
                <div className="flex-1 flex flex-col justify-center space-y-4">
                  <div>
                    <span className="text-[10px] md:text-xs font-mono font-bold tracking-widest text-[#211b02]/60 block uppercase mb-0.5">
                      06 / Tracción de Mercado
                    </span>
                    <h2 className="text-3xl md:text-4xl font-display font-black tracking-tight uppercase text-[#211b02]">
                      Un Mercado en Crecimiento
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-5 gap-6 items-center">
                    <div className="md:col-span-2 space-y-4 text-xs md:text-sm">
                      <div className="space-y-1">
                        <h3 className="text-lg font-display font-extrabold uppercase text-[#211b02]">
                          Colombia: Top 20 Global
                        </h3>
                        <p className="text-neutral-800 leading-relaxed">
                          Con más de 5 millones de usuarios y $44.200 millones procesados anualmente, el país demanda soluciones de formalización ante la creciente supervisión estatal.
                        </p>
                      </div>

                      <div className="bg-[#211b02]/5 p-3 rounded-xl border border-[#211b02]/10">
                        <p className="italic text-neutral-700 leading-relaxed text-[11px] font-mono">
                          La adopción institucional y el marco CARF de la OCDE aceleran la necesidad de Zeroblanqueo como estándar fiscal indispensable.
                        </p>
                      </div>
                    </div>

                    {/* Interactive Colombia Hotspot Indicator */}
                    <div className="md:col-span-3 h-[280px]">
                      <ColombiaMapVisual />
                    </div>
                  </div>
                </div>
              )}

              {/* SLIDE 8: CÓMO TRANSFORMAMOS TUS DATOS */}
              {currentSlide === 7 && (
                <div className="flex-1 flex flex-col justify-center space-y-5">
                  <div>
                    <span className="text-[10px] md:text-xs font-mono font-bold tracking-widest text-[#211b02]/60 block uppercase mb-1">
                      07 / Funcionalidades Núcleo
                    </span>
                    <h2 className="text-3xl md:text-5xl font-display font-black tracking-tight uppercase text-[#211b02]">
                      Cómo Transformamos tus Datos
                    </h2>
                    <div className="w-16 h-1 bg-[#211b02]/85 mt-3 rounded" />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* Strategy Column 1 */}
                    <div className="bg-white/40 border-2 border-[#211b02] p-5 rounded-2xl flex flex-col space-y-2 justify-between">
                      <div className="space-y-2">
                        <div className="p-2.5 bg-[#211b02] text-yellow-300 w-fit rounded-lg">
                          <TrendingUp className="w-5 h-5" />
                        </div>
                        <h3 className="text-md font-display font-black uppercase text-[#211b02]">Volatilidad</h3>
                        <p className="text-xs text-neutral-800 leading-relaxed">
                          Rastreo automático de ganancias o pérdidas por precio de mercado, incluso sin transacciones activas.
                        </p>
                      </div>
                      <span className="text-[9px] font-mono text-[#211b02]/40 font-bold uppercase">Precios por minuto</span>
                    </div>

                    {/* Strategy Column 2 */}
                    <div className="bg-white/40 border-2 border-[#211b02] p-5 rounded-2xl flex flex-col space-y-2 justify-between">
                      <div className="space-y-2">
                        <div className="p-2.5 bg-[#211b02] text-yellow-300 w-fit rounded-lg">
                          <RefreshCw className="w-5 h-5 animate-spin" style={{ animationDuration: '6s' }} />
                        </div>
                        <h3 className="text-md font-display font-black uppercase text-[#211b02]">Trading & Swaps</h3>
                        <p className="text-xs text-neutral-800 leading-relaxed">
                          Cálculo preciso de utilidades en intercambios constantes, rebalanceos y operaciones complejas.
                        </p>
                      </div>
                      <span className="text-[9px] font-mono text-[#211b02]/40 font-bold uppercase">FIFO Avanzado</span>
                    </div>

                    {/* Strategy Column 3 */}
                    <div className="bg-white/40 border-2 border-[#211b02] p-5 rounded-2xl flex flex-col space-y-2 justify-between">
                      <div className="space-y-2">
                        <div className="p-2.5 bg-[#211b02] text-yellow-300 w-fit rounded-lg">
                          <Layers className="w-5 h-5" />
                        </div>
                        <h3 className="text-md font-display font-black uppercase text-[#211b02]">Multisource</h3>
                        <p className="text-xs text-neutral-800 leading-relaxed">
                          Unificación total: Binance, Coinbase, Kraken y Wallets de almacenamiento en un solo reporte.
                        </p>
                      </div>
                      <span className="text-[9px] font-mono text-[#211b02]/40 font-bold uppercase">+150 Fuentes Conectadas</span>
                    </div>
                  </div>
                </div>
              )}

              {/* SLIDE 9: EL VALOR DE LA AUTOMATIZACIÓN */}
              {currentSlide === 8 && (
                <div className="flex-1 flex flex-col justify-center space-y-4">
                  <div>
                    <span className="text-[10px] md:text-xs font-mono font-bold tracking-widest text-[#211b02]/60 block uppercase mb-0.5">
                      08 / Tabla de Valor
                    </span>
                    <h2 className="text-3xl md:text-4xl font-display font-black tracking-tight uppercase text-[#211b02]">
                      El Valor de la Automatización
                    </h2>
                  </div>

                  <div className="flex-1 flex items-center">
                    <ComparisonTable />
                  </div>
                </div>
              )}

              {/* SLIDE 10: SEGURIDAD JURÍDICA TOTAL */}
              {currentSlide === 9 && (
                <div className="flex-1 flex flex-col justify-center space-y-6">
                  <div>
                    <span className="text-[10px] md:text-xs font-mono font-bold tracking-widest text-neutral-600 block uppercase mb-1">
                      09 / Certeza Legal
                    </span>
                    <h2 className="text-3xl md:text-5xl font-display font-black tracking-tight uppercase text-[#211b02]">
                      Seguridad Jurídica Total
                    </h2>
                    <div className="w-16 h-1 bg-[#211b02]/85 mt-3 rounded" />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                    {/* Big Metric Box */}
                    <div className="bg-white/50 border-4 border-[#211b02] p-8 rounded-3xl text-center shadow-md space-y-2 flex flex-col justify-center items-center">
                      <div className="text-7xl md:text-9xl font-display font-black tracking-tight text-[#211b02] drop-shadow-[4px_4px_0_rgba(10,5,0,0.15)]">
                        100%
                      </div>
                      <div className="text-xs md:text-sm uppercase font-mono tracking-widest font-extrabold bg-[#211b02] text-white px-4 py-1.5 rounded-full">
                        COMPLIANT CON LA DIAN
                      </div>
                    </div>

                    {/* Description Explanatory */}
                    <div className="space-y-4">
                      <h3 className="text-xl md:text-3xl font-display font-extrabold text-[#211b02] leading-tight">
                        Tranquilidad para el Inversor
                  </h3>
                      
                      <p className="text-xs md:text-sm text-neutral-800 leading-relaxed">
                        Nuestra plataforma se actualiza constantemente con los cambios en el Estatuto Tributario y las resoluciones vigentes, asegurando que tu reporte sea siempre válido ante las autoridades.
                      </p>

                      <div className="flex gap-2.5 items-center font-mono text-[11px] font-bold text-emerald-800 bg-emerald-500/10 px-3.5 py-2.5 rounded-xl border border-emerald-500/20">
                        <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
                        <span>Sintonizado automáticamente para el periodo fiscal actual.</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* SLIDE 11: EL AUGE DEL REPORTE DIGITAL */}
              {currentSlide === 10 && (
                <div className="flex-1 flex flex-col justify-center space-y-5">
                  <div>
                    <span className="text-[10px] md:text-xs font-mono font-bold tracking-widest text-neutral-600 block uppercase mb-1">
                      10 / Tendencias y Tracción
                    </span>
                    <h2 className="text-3xl md:text-5xl font-display font-black tracking-tight uppercase text-[#211b02]">
                      El Auge del Reporte Digital
                    </h2>
                    <div className="w-16 h-1 bg-[#211b02]/85 mt-3 rounded" />
                  </div>

                  {/* High Fidelity Progress Bars */}
                  <div className="space-y-3">
                    {/* Progress Row 1 */}
                    <div className="space-y-1">
                      <div className="flex justify-between text-xs font-bold text-[#1c1501] font-mono">
                        <span className="flex items-center gap-1">
                          <Users className="w-4 h-4 text-[#211b02]" /> Usuarios Cripto (Latam)
                        </span>
                        <span className="bg-[#211b02]/10 px-2 py-0.5 rounded font-black">+40% Anual</span>
                      </div>
                      <div className="w-full bg-white/25 rounded-full h-4 border border-[#211b02]/15 overflow-hidden">
                        <div className="bg-[#211b02] h-full rounded-full" style={{ width: '80%' }} />
                      </div>
                    </div>

                    {/* Progress Row 2 */}
                    <div className="space-y-1">
                      <div className="flex justify-between text-xs font-bold text-[#1c1501] font-mono">
                        <span className="flex items-center gap-1">
                          <Building2 className="w-4 h-4 text-[#211b02]" /> Supervisión DIAN (Fiscalización)
                        </span>
                        <span className="bg-rose-500/10 text-rose-950 px-2 py-0.5 rounded font-black">Máxima Presión</span>
                      </div>
                      <div className="w-full bg-white/25 rounded-full h-4 border border-[#211b02]/15 overflow-hidden">
                        <div className="bg-rose-600 h-full rounded-full" style={{ width: '95%' }} />
                      </div>
                    </div>

                    {/* Progress Row 3 */}
                    <div className="space-y-1">
                      <div className="flex justify-between text-xs font-bold text-[#1c1501] font-mono">
                        <span className="flex items-center gap-1">
                          <FileCheck2 className="w-4 h-4 text-[#211b02]" /> Digitalización Tributaria (OCDE)
                        </span>
                        <span className="bg-emerald-500/10 text-emerald-950 px-2 py-0.5 rounded font-black font-extrabold">Alta Prioridad</span>
                      </div>
                      <div className="w-full bg-white/25 rounded-full h-4 border border-[#211b02]/15 overflow-hidden">
                        <div className="bg-emerald-600 h-full rounded-full" style={{ width: '70%' }} />
                      </div>
                    </div>
                  </div>

                  <p className="text-center font-serif italic text-xs md:text-sm text-[#463a03] pt-2 border-t border-[#211b02]/10">
                    "La convergencia entre regulación y adopción hace de Zeroblanqueo una herramienta esencial."
                  </p>
                </div>
              )}

              {/* SLIDE 12: ALTERNATIVA INTELIGENTE (QUOTE & CALCULADORA SIMULADA) */}
              {currentSlide === 11 && (
                <div className="flex-1 flex flex-col justify-center space-y-4">
                  <div>
                    <span className="text-[10px] md:text-xs font-mono font-bold tracking-widest text-[#211b02]/60 block uppercase mb-0.5">
                      11 / Valor Demostrable
                    </span>
                    <h2 className="text-3xl md:text-4xl font-display font-black tracking-tight uppercase text-[#211b02]">
                      La Alternativa Inteligente
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-5 gap-6 items-center">
                    
                    {/* Vision Quote Section (Replaced background/dentist with clean typography block) */}
                    <div className="md:col-span-2 space-y-4">
                      <div className="space-y-2">
                        <div className="text-4xl font-serif text-[#1c1501]/30 font-extrabold">“</div>
                        <p className="text-lg md:text-2xl font-serif italic font-semibold text-[#1c1501] leading-relaxed">
                          Imagina nunca más perderte entre cientos de transacciones y Excel caóticos.
                        </p>
                      </div>

                      <div className="flex items-center gap-2 pt-2 text-[#3b3208] text-xs font-mono">
                        <span className="w-4 h-[2px] bg-[#3b3208]" />
                        <span>El futuro del cripto es legal y simple.</span>
                      </div>
                    </div>

                    {/* Interactive Calculador block */}
                    <div className="md:col-span-3">
                      <TransactionCalculator />
                    </div>
                  </div>
                </div>
              )}

              {/* SLIDE 13: ECOSISTEMA DE MONETIZACIÓN */}
              {currentSlide === 12 && (
                <div className="flex-1 flex flex-col justify-center space-y-4">
                  <div>
                    <span className="text-[10px] md:text-xs font-mono font-bold tracking-widest text-[#211b02]/60 block uppercase mb-0.5">
                      12 / Sostenibilidad Financiera (COP)
                    </span>
                    <h2 className="text-3xl md:text-4.5xl font-display font-black tracking-tight uppercase text-[#211b02]">
                      Ecosistema de Monetización
                    </h2>
                    <p className="text-xs text-neutral-800 font-sans mt-1">
                      Modelo multicanal diseñado para capturar valor de todos los actores del entorno cripto en Colombia.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* Pillar 1: Traders & Holders */}
                    <div className="bg-white/45 border-2 border-[#211b02] p-4 rounded-2xl flex flex-col justify-between shadow-sm hover:translate-y-[-2px] transition-transform">
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <div className="p-2 bg-[#211b02] text-yellow-300 rounded-xl">
                            <TrendingUp className="w-5 h-5" />
                          </div>
                          <span className="text-[9px] font-mono font-black uppercase text-amber-700 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/15">
                            B2C / Transaccional
                          </span>
                        </div>
                        <h3 className="text-base font-display font-black uppercase text-[#211b02] leading-tight">
                          Traders & Holders
                        </h3>
                        <p className="text-[11px] text-neutral-800 leading-normal">
                          Lote de reportes certificados bajo demanda o mediante suscripción anual de liquidación.
                        </p>
                        
                        <div className="bg-white/30 rounded-lg p-2 border border-black/5 space-y-1.5 font-mono text-[10px]">
                          <div className="flex justify-between items-center text-neutral-900">
                            <span>Plan Básico (50 tx):</span>
                            <span className="font-bold text-[#211b02]">$59.000 COP</span>
                          </div>
                          <div className="flex justify-between items-center text-neutral-900 border-t border-black/5 pt-1.5">
                            <span>Plan Pro (500 tx):</span>
                            <span className="font-bold text-[#211b02]">$149.000 COP</span>
                          </div>
                          <div className="flex justify-between items-center text-neutral-900 border-t border-black/5 pt-1.5">
                            <span>Plan Whale (+500 tx):</span>
                            <span className="font-bold text-[#211b02]">$299.000 COP</span>
                          </div>
                        </div>
                      </div>
                      <div className="text-[9px] font-mono text-neutral-600 font-bold border-t border-[#211b02]/5 pt-2 mt-3 flex items-center gap-1">
                        <Check className="w-3 h-3 text-emerald-600" />
                        <span>Pago por reporte liquidado</span>
                      </div>
                    </div>

                    {/* Pillar 2: Contadores y Firmas */}
                    <div className="bg-white/45 border-2 border-[#211b02] p-4 rounded-2xl flex flex-col justify-between shadow-sm hover:translate-y-[-2px] transition-transform">
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <div className="p-2 bg-[#211b02] text-yellow-300 rounded-xl">
                            <Users className="w-5 h-5" />
                          </div>
                          <span className="text-[9px] font-mono font-black uppercase text-indigo-700 bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/15">
                            B2B / recurrente
                          </span>
                        </div>
                        <h3 className="text-base font-display font-black uppercase text-[#211b02] leading-tight">
                          Contadores & Firmas
                        </h3>
                        <p className="text-[11px] text-neutral-800 leading-normal">
                          Plataforma SaaS para que profesionales gestionen múltiples clientes tributarios en un solo panel.
                        </p>

                        <div className="bg-white/30 rounded-lg p-2 border border-black/5 space-y-1.5 font-mono text-[10px]">
                          <div className="flex justify-between items-center text-neutral-900">
                            <span>Contador (15 cl):</span>
                            <span className="font-bold text-[#211b02]">$189.000 COP <span className="text-[8px] font-normal">/mes</span></span>
                          </div>
                          <div className="flex justify-between items-center text-neutral-900 border-t border-black/5 pt-1.5">
                            <span>Firma Corporativo:</span>
                            <span className="font-bold text-[#211b02]">$499.000 COP <span className="text-[8px] font-normal">/mes</span></span>
                          </div>
                          <div className="flex justify-between items-center text-emerald-900 font-sans font-bold bg-emerald-500/10 p-1 rounded text-center text-[9px]">
                            Ahorro de hasta un 95% en tiempos
                          </div>
                        </div>
                      </div>
                      <div className="text-[9px] font-mono text-neutral-600 font-bold border-t border-[#211b02]/5 pt-2 mt-3 flex items-center gap-1">
                        <Check className="w-3 h-3 text-emerald-600" />
                        <span>Dashboard Multi-cliente</span>
                      </div>
                    </div>

                    {/* Pillar 3: Exchanges & APIs */}
                    <div className="bg-white/45 border-2 border-[#211b02] p-4 rounded-2xl flex flex-col justify-between shadow-sm hover:translate-y-[-2px] transition-transform">
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <div className="p-2 bg-[#211b02] text-yellow-300 rounded-xl">
                            <Handshake className="w-5 h-5" />
                          </div>
                          <span className="text-[9px] font-mono font-black uppercase text-emerald-700 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/15">
                            B2B2C / embedded
                          </span>
                        </div>
                        <h3 className="text-base font-display font-black uppercase text-[#211b02] leading-tight">
                          Exchanges & APIs
                        </h3>
                        <p className="text-[11px] text-neutral-800 leading-normal">
                          API para simulación y reportes embebidos en portales Fintech y Exchanges locales/globales.
                        </p>

                        <div className="bg-white/30 rounded-lg p-2 border border-black/5 space-y-1.5 font-mono text-[10px]">
                          <div className="flex justify-between items-center text-neutral-900">
                            <span>Consulta / API-Call:</span>
                            <span className="font-bold text-[#211b02]">$50 COP <span className="text-[8px] font-normal">/tx</span></span>
                          </div>
                          <div className="flex justify-between items-center text-neutral-900 border-t border-black/5 pt-1.5">
                            <span>Alianzas (Exchanges):</span>
                            <span className="font-bold text-[#211b02]">30% RevShare</span>
                          </div>
                          <div className="flex justify-between items-center text-blue-900 font-sans font-bold bg-blue-500/10 p-1 rounded text-center text-[9px]">
                            Integración nativa vía API Stellar
                          </div>
                        </div>
                      </div>
                      <div className="text-[9px] font-mono text-neutral-600 font-bold border-t border-[#211b02]/5 pt-2 mt-3 flex items-center gap-1">
                        <Check className="w-3 h-3 text-emerald-600" />
                        <span>Suscripción B2B API / Alianzas</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* SLIDE 14: EJEMPLO PROTOCOLO STELLAR */}
              {currentSlide === 13 && (
                <div className="flex-1 flex flex-col justify-center space-y-4">
                  <div>
                    <span className="text-[10px] md:text-xs font-mono font-bold tracking-widest text-[#211b02]/60 block uppercase mb-0.5">
                      13 / Integración Técnica de Vanguardia
                    </span>
                    <h2 className="text-3xl md:text-4.5xl font-display font-black tracking-tight uppercase text-[#211b02]">
                      Conectando Stellar a la DIAN
                    </h2>
                    <p className="text-xs text-neutral-800 font-sans mt-0.5">
                      Zeroblanqueo automatiza la recolección de eventos on-chain del ecosistema Stellar (USDC, vCOP, Soroban Contracts) para convertirlos instantáneamente en reportes fiscales válidos ante la DIAN.
                    </p>
                  </div>

                  <StellarIntegrationDemo />
                </div>
              )}

              {/* SLIDE 15: TRAZABILIDAD DE SALDOS Y JALONES */}
              {currentSlide === 14 && (
                <div className="flex-1 flex flex-col justify-center space-y-4">
                  <div>
                    <span className="text-[10px] md:text-xs font-mono font-bold tracking-widest text-[#211b02]/60 block uppercase mb-0.5">
                      14 / Trazabilidad Integral de Portafolios
                    </span>
                    <h2 className="text-3xl md:text-4.5xl font-display font-black tracking-tight uppercase text-[#211b02]">
                      Trazabilidad de Saldos y Costos
                    </h2>
                    <p className="text-xs text-neutral-800 font-sans mt-0.5 font-medium leading-relaxed">
                      Sigue paso a paso la evolución de un saldo independientemente de devaluaciones, swaps o transferencias externas. Zeroblanqueo deduce los costos administrativos y calcula la utilidad neta para integrarla de forma directa en tu declaración DIAN.
                    </p>
                  </div>

                  <BalanceTraceSimulator />
                </div>
              )}

              {/* SLIDE 16: CONTACTO Y CIERRE */}
              {currentSlide === 15 && (
                <div className="flex-1 flex flex-col justify-between py-2 text-center select-none">
                  <div className="space-y-4 my-auto">
                    <motion.div
                      initial={{ scale: 0.95 }}
                      animate={{ scale: 1 }}
                      className="space-y-1"
                    >
                      <h2 className="text-4xl md:text-6xl font-display font-black tracking-tight text-[#211b02] uppercase">
                        ¿Hablamos?
                      </h2>
                      <p className="text-xs md:text-base font-display text-[#4e3f05] font-semibold tracking-wide uppercase">
                        Únete a la revolución del cumplimiento cripto legal.
                      </p>
                    </motion.div>

                    {/* Team Section with Custom Avatars */}
                    <div className="py-2">
                      <p className="text-[10px] uppercase tracking-widest font-mono font-black text-[#211b02]/60 mb-3.5">
                        Equipo Fundador
                      </p>
                      <div className="flex flex-wrap justify-center items-center gap-4 md:gap-7 max-w-4xl mx-auto">
                        {[
                          { name: "Ariel R", role: "CEO & Co-founder", color: "bg-orange-500 text-white", initials: "AR" },
                          { name: "Sebas M", role: "CTO & Co-founder", color: "bg-sky-500 text-white", initials: "SM" },
                          { name: "Pedro P", role: "Blockchain Architect", color: "bg-indigo-500 text-white", initials: "PP" },
                          { name: "Yeison B", role: "Crypto Operations", color: "bg-emerald-500 text-white", initials: "YB" },
                          { name: "Dianna M", role: "Tax & Legal Advisor", color: "bg-rose-500 text-white", initials: "DM" }
                        ].map((member, idx) => (
                          <div key={idx} className="flex flex-col items-center space-y-1 group">
                            <div className="relative">
                              {/* Avatar circle with thick border and shadow */}
                              <div className={`w-11 h-11 md:w-14 md:h-14 rounded-full border-3 border-[#211b02] ${member.color} shadow-[2.5px_2.5px_0px_0px_rgba(33,27,2,1)] flex items-center justify-center overflow-hidden select-none transition-transform group-hover:-translate-y-1 group-hover:shadow-[4px_4px_0px_0px_rgba(33,27,2,1)]`}>
                                <TeamAvatar name={member.name} />
                              </div>
                              {/* Glowing digital dot on avatar */}
                              <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-[#211b02] border border-[#F6DC12] flex items-center justify-center text-[7px] font-bold text-yellow-300">
                                ★
                              </span>
                            </div>
                            <div className="text-center">
                              <h4 className="font-display font-black text-[11px] md:text-xs text-[#211b02]">
                                {member.name}
                              </h4>
                              <p className="text-[8px] md:text-[9px] font-mono text-neutral-700 tracking-tight font-bold uppercase block max-w-[85px] leading-tight mx-auto">
                                {member.role}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Highly aesthetic contact detail badges for pitch final */}
                    <div className="flex flex-col sm:flex-row justify-center items-center gap-3 pt-3 max-w-xl mx-auto font-mono text-xs md:text-sm">
                      
                      {/* Email tag */}
                      <a 
                        href="mailto:contacto@zeroblanqueo.co"
                        className="flex items-center gap-2.5 bg-[#211b02] text-yellow-300 hover:bg-[#342a03] px-5 py-2.5 rounded-xl border border-transparent shadow-[4px_4px_0_rgba(0,0,0,0.1)] transition-all font-bold w-full sm:w-auto justify-center"
                      >
                        <Mail className="w-4 h-4 shrink-0" />
                        <span>contacto@zeroblanqueo.co</span>
                      </a>

                      {/* Web URL tag */}
                      <a 
                        href="https://www.zeroblanqueo.co" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="flex items-center gap-2.5 bg-white text-[#211b02] hover:bg-neutral-100 px-5 py-2.5 rounded-xl border-2 border-[#211b02] shadow-[4px_4px_0_rgba(33,27,2,0.15)] transition-all font-bold w-full sm:w-auto justify-center"
                      >
                        <Globe className="w-4 h-4 shrink-0 text-[#211b02]" />
                        <span>www.zeroblanqueo.co</span>
                      </a>
                    </div>
                  </div>

                  <p className="text-[10px] font-mono text-neutral-600 block mt-3 border-t border-[#211b02]/10 pt-2">
                    © 2026 Zeroblanqueo S.A.S. Todos los derechos reservados. Compliant con la DIAN y el marco regulatorio del ecosistema financiero criptográfico in situ.
                  </p>
                </div>
              )}

            </motion.div>
          </AnimatePresence>

          {/* SLIDE BOTTOM NAVIGATION/INDICATORS INNER CONTAINER */}
          <div className="border-t border-[#211b02]/15 pt-4 mt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
            
            {/* Action key guides */}
            <div className="text-[10px] font-mono text-[#524504] uppercase hidden md:flex items-center gap-2">
              <span className="bg-[#211b02]/10 border border-[#211b02]/25 px-1.5 py-0.5 rounded font-bold">←</span>
              <span className="bg-[#211b02]/10 border border-[#211b02]/25 px-1.5 py-0.5 rounded font-bold">→</span>
              <span>Usa flechas para navegar</span>
            </div>

            {/* Step Indicators Dots */}
            <div className="flex items-center gap-1.5">
              {slidesInfo.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentSlide(idx)}
                  className={`w-2.5 h-2.5 rounded-full border transition-all duration-300 ${
                    idx === currentSlide 
                      ? 'bg-[#211b02] border-[#211b02] scale-125' 
                      : 'bg-transparent border-[#211b02]/30 hover:border-[#211b02]/60'
                  }`}
                  title={slidesInfo[idx].title}
                />
              ))}
            </div>

            {/* Back / Next Custom styled CTA Buttons */}
            <div className="flex items-center gap-2">
              <button
                onClick={prevSlide}
                className="p-1.5 border border-[#211b02]/30 hover:border-[#211b02] rounded-lg bg-transparent text-[#211b02] hover:bg-[#211b02]/5 transition-all text-xs flex items-center gap-0.5 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Anterior</span>
              </button>
              <button
                onClick={nextSlide}
                className="p-1.5 border border-[#211b02] bg-[#211b02] text-[#F6DC12] hover:bg-[#3d3101] rounded-lg transition-all text-xs flex items-center gap-0.5 cursor-pointer font-bold shadow-[2px_2px_0px_#211b02]"
              >
                <span>Siguiente</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

          </div>

        </div>
      </main>

      {/* FOOTER BAR METRIC */}
      <footer className="py-4 px-6 text-center text-xs text-[#211b02]/60 font-mono select-none z-10 border-t border-[#211b02]/10">
        Creado con precisión técnica para Zeroblanqueo · DIAN 2026 Sandbox Standard
      </footer>

    </div>
  );
}
