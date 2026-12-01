import React, { useState, useEffect, useRef } from 'react';
import {
  Search,
  Truck,
  MessageCircle,
  FileText,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Play,
  Pause
} from 'lucide-react';
import { useInventory } from '../context/InventoryContext';
import { buildWhatsAppInquiryUrl } from '../utils/whatsapp';

interface HeroProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onSelectCategory: (category: string) => void;
  onScrollToCatalog: () => void;
}

interface SlideItem {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  image: string;
  badge: string;
  ctaText: string;
  targetCategory: string;
}

const SLIDES: SlideItem[] = [
  {
    id: 'slide-store',
    tag: 'Mostrador Oficial · Atención a obras, talleres y hogar',
    title: 'Ferretería Integral y Materiales de Construcción',
    subtitle: 'Encuentra herramientas eléctricas, manuales, plomería y materiales con disponibilidad inmediata. Realiza tu pedido directo por WhatsApp sin carritos ni registros.',
    image: '/src/assets/images/hero_ferreteria_store_1794414557184.jpg',
    badge: 'Showroom & Stock',
    ctaText: 'Ver Catálogo Completo',
    targetCategory: 'Todas',
  },
  {
    id: 'slide-logistics',
    tag: 'Logística a Pie de Obra · Entregas programadas en 24h',
    title: 'Despacho Directo a Obras y Cotizaciones Mayoristas',
    subtitle: 'Abastecemos a constructoras, arquitectos y contratistas con cañerías, fijaciones estructurales y materiales pesados con Factura A y B.',
    image: '/src/assets/images/hero_obra_despacho_1794428811198.jpg',
    badge: 'Logística a Obra',
    ctaText: 'Ver Construcción y Fijaciones',
    targetCategory: 'Construcción y Fijaciones',
  },
  {
    id: 'slide-workshop',
    tag: 'Distribuidor Oficial · DeWalt, Makita, Bosch, Stanley',
    title: 'Maquinaria de Alto Rendimiento y Seguridad Industrial',
    subtitle: 'Equipos profesionales para corte, perforación y soldadura con garantía directa de fábrica y asesoramiento técnico especializado.',
    image: '/src/assets/images/hero_taller_herramientas_1794428811129.jpg',
    badge: 'Uso Industrial',
    ctaText: 'Ver Herramientas Eléctricas',
    targetCategory: 'Herramientas Eléctricas',
  },
];

export const Hero: React.FC<HeroProps> = ({
  searchQuery,
  onSearchChange,
  onSelectCategory,
  onScrollToCatalog,
}) => {
  const { settings, stats } = useInventory();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const slideTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Auto-play timer (5.5 seconds per slide)
  useEffect(() => {
    if (isPaused) return;

    slideTimerRef.current = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
    }, 5500);

    return () => {
      if (slideTimerRef.current) clearInterval(slideTimerRef.current);
    };
  }, [isPaused]);

  const handleNextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
  };

  const handlePrevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  };

  const handleSlideSelect = (index: number) => {
    setCurrentSlide(index);
  };

  const handleQuickSearch = (cat: string) => {
    onSelectCategory(cat);
    onScrollToCatalog();
  };

  const handleCtaClick = (category: string) => {
    onSelectCategory(category);
    onScrollToCatalog();
  };

  const activeSlideData = SLIDES[currentSlide];

  const currentWhatsAppInquiry = buildWhatsAppInquiryUrl(
    settings,
    `Consulta sobre ${activeSlideData.title}`
  );

  return (
    <section
      aria-label="Presentación y carrusel principal"
      className="relative bg-[#022421] text-white overflow-hidden border-b border-[#0D5952]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Background Image Slider Track */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div
          className="flex h-full w-full transition-transform duration-700 ease-out"
          style={{ transform: `translateX(-${currentSlide * 100}%)` }}
        >
          {SLIDES.map((slide) => (
            <div key={slide.id} className="relative min-w-full h-full shrink-0">
              <img
                src={slide.image}
                alt={slide.title}
                className="w-full h-full object-cover object-center"
                referrerPolicy="no-referrer"
              />
              {/* Measured Deep Teal contrast scrims: readable text left, vivid photography right */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#022421] via-[#022421]/85 to-[#022421]/30" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#022421] via-transparent to-[#022421]/35" />
            </div>
          ))}
        </div>
      </div>

      {/* Side Edge Arrow Controls (Desktop/Tablet) */}
      <button
        type="button"
        onClick={handlePrevSlide}
        className="hidden sm:flex absolute left-3 lg:left-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-[#03312D]/85 hover:bg-[#F7941D] text-white border border-white/15 hover:border-[#F7941D] items-center justify-center transition-all shadow-lg backdrop-blur-xs cursor-pointer"
        aria-label="Imagen anterior del carrusel"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      <button
        type="button"
        onClick={handleNextSlide}
        className="hidden sm:flex absolute right-3 lg:right-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-[#03312D]/85 hover:bg-[#F7941D] text-white border border-white/15 hover:border-[#F7941D] items-center justify-center transition-all shadow-lg backdrop-blur-xs cursor-pointer"
        aria-label="Siguiente imagen del carrusel"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Main Hero Content Area */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-14 lg:px-16 pt-10 pb-8 md:pt-14 md:pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center min-h-[400px]">
          {/* Main Slide Copy */}
          <div className="lg:col-span-8 space-y-5">
            {/* Slide Kicker */}
            <div className="flex items-center gap-2.5 flex-wrap">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#F7941D] bg-[#03312D]/90 border border-[#F7941D]/35 px-3 py-1 rounded-md backdrop-blur-xs">
                <span className="w-1.5 h-1.5 rounded-full bg-[#F7941D]"></span>
                <span>{activeSlideData.tag}</span>
              </div>
              <span className="text-xs text-teal-100/80 font-medium hidden sm:inline">
                · {activeSlideData.badge}
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white font-display [text-wrap:balance] leading-[1.15]">
              {activeSlideData.title}
            </h1>

            {/* Subtitle */}
            <p className="text-sm sm:text-base lg:text-lg text-teal-50/90 max-w-2xl font-normal leading-relaxed">
              {activeSlideData.subtitle}
            </p>

            {/* Primary Slide Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                onClick={() => handleCtaClick(activeSlideData.targetCategory)}
                className="px-5 py-2.5 bg-[#F7941D] hover:bg-[#E07E0B] text-white font-bold text-xs rounded-xl shadow-md flex items-center gap-2 transition-all cursor-pointer"
              >
                <span>{activeSlideData.ctaText}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href={currentWhatsAppInquiry}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 bg-emerald-600/95 hover:bg-emerald-500 text-white font-semibold text-xs rounded-xl shadow-sm flex items-center gap-2 transition-colors cursor-pointer border border-emerald-400/30"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                <span>Consultar por WhatsApp</span>
              </a>
            </div>

            {/* Interactive Live Search Bar */}
            <div className="max-w-2xl pt-3">
              <div className="relative flex items-center shadow-xl rounded-xl bg-[#03312D]/95 border border-[#146B62] p-1.5 focus-within:border-[#F7941D] focus-within:ring-2 focus-within:ring-[#F7941D]/25 transition-all backdrop-blur-sm">
                <Search className="w-5 h-5 text-teal-200/70 ml-3 shrink-0" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="Buscar por producto, marca (DeWalt, Makita, Bosch...) o código SKU..."
                  className="w-full bg-transparent border-0 px-3 py-2 text-sm text-white placeholder-teal-200/60 focus:outline-none"
                />
                {searchQuery && (
                  <button
                    onClick={() => onSearchChange('')}
                    className="text-xs text-teal-200 hover:text-white px-2 py-1 mr-1 cursor-pointer"
                  >
                    Limpiar
                  </button>
                )}
                <button
                  onClick={onScrollToCatalog}
                  className="px-4 py-2 bg-[#054A44] hover:bg-[#07635B] text-[#F7941D] font-bold text-xs rounded-lg transition-colors shrink-0 cursor-pointer border border-[#146B62]"
                >
                  Buscar
                </button>
              </div>

              {/* Quick Category Links */}
              <div className="flex flex-wrap items-center gap-2 mt-2.5 text-xs text-teal-100/75">
                <span className="text-teal-200/60 font-medium">Búsquedas rápidas:</span>
                <button
                  onClick={() => handleQuickSearch('Herramientas Eléctricas')}
                  className="hover:text-[#F7941D] transition-colors text-teal-50 underline underline-offset-4 cursor-pointer"
                >
                  Eléctricas
                </button>
                <span className="text-teal-700">·</span>
                <button
                  onClick={() => handleQuickSearch('Herramientas Manuales')}
                  className="hover:text-[#F7941D] transition-colors text-teal-50 underline underline-offset-4 cursor-pointer"
                >
                  Llaves & Maletines
                </button>
                <span className="text-teal-700">·</span>
                <button
                  onClick={() => handleQuickSearch('Plomería y Fontanería')}
                  className="hover:text-[#F7941D] transition-colors text-teal-50 underline underline-offset-4 cursor-pointer"
                >
                  Plomería
                </button>
                <span className="text-teal-700">·</span>
                <button
                  onClick={() => handleQuickSearch('Seguridad Industrial (EPP)')}
                  className="hover:text-[#F7941D] transition-colors text-teal-50 underline underline-offset-4 cursor-pointer"
                >
                  Seguridad EPP
                </button>
              </div>
            </div>
          </div>

          {/* Right Slide Info Card */}
          <div className="lg:col-span-4 space-y-3">
            <div className="bg-[#03312D]/90 backdrop-blur-md border border-[#146B62] rounded-2xl p-5 space-y-4 shadow-xl">
              <div className="flex items-center justify-between border-b border-[#0D5952] pb-3">
                <div>
                  <span className="text-xs font-mono uppercase tracking-wider text-[#F7941D]">Mostrador Directo</span>
                  <h3 className="text-sm font-bold text-white">Pedidos sin Carrito ni Registro</h3>
                </div>
                <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  En línea
                </span>
              </div>

              <p className="text-xs text-teal-100/90 leading-relaxed">
                Elige cualquier producto del catálogo y pulsa <strong className="text-[#F7941D]">"Pedir por WhatsApp"</strong>. Confirmamos stock y coordinamos entrega al instante.
              </p>

              <div className="space-y-2 pt-1 text-xs">
                <div className="flex items-center justify-between py-1 border-b border-[#0D5952]/80 text-teal-100">
                  <span className="text-teal-200/70">Lunes a Viernes:</span>
                  <span className="font-medium text-white">{settings.scheduleWeekday}</span>
                </div>
                <div className="flex items-center justify-between py-1 border-b border-[#0D5952]/80 text-teal-100">
                  <span className="text-teal-200/70">Sábados:</span>
                  <span className="font-medium text-white">{settings.scheduleSaturday}</span>
                </div>
                <div className="flex items-center justify-between py-1 text-teal-100">
                  <span className="text-teal-200/70">Catálogo activo:</span>
                  <span className="font-mono font-bold text-[#F7941D] tabular-nums">
                    {stats.totalProducts} productos ({stats.totalUnits} unid.)
                  </span>
                </div>
              </div>

              <div className="pt-1">
                <button
                  onClick={onScrollToCatalog}
                  className="w-full py-2.5 px-3 bg-[#054A44] hover:bg-[#07635B] border border-[#146B62] text-white text-xs font-bold rounded-xl text-center transition-colors cursor-pointer"
                >
                  Explorar Catálogo Completo
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Slider Navigation Bar & Thumbnail Pills */}
        <div className="mt-8 pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
          {/* Named Slide Tabs */}
          <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0">
            {SLIDES.map((slide, idx) => (
              <button
                key={slide.id}
                onClick={() => handleSlideSelect(idx)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer whitespace-nowrap flex items-center gap-2 border ${
                  idx === currentSlide
                    ? 'bg-[#F7941D] text-white border-[#F7941D] shadow-sm'
                    : 'bg-[#03312D]/80 text-teal-100/80 border-[#146B62] hover:text-white hover:bg-[#054A44]'
                }`}
              >
                <span className="font-mono opacity-80">0{idx + 1}</span>
                <span>{slide.badge}</span>
              </button>
            ))}
          </div>

          {/* Mobile Arrows + Play/Pause + Counter */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setIsPaused(!isPaused)}
              className="w-8 h-8 rounded-lg bg-[#03312D]/90 hover:bg-[#054A44] border border-[#146B62] text-teal-100 flex items-center justify-center transition-colors cursor-pointer"
              title={isPaused ? 'Reanudar carrusel' : 'Pausar carrusel'}
              aria-label={isPaused ? 'Reanudar carrusel' : 'Pausar carrusel'}
            >
              {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
            </button>

            <span className="text-xs font-mono text-teal-200 px-1.5 tabular-nums">
              <strong className="text-white">0{currentSlide + 1}</strong> / 0{SLIDES.length}
            </span>

            <div className="flex items-center gap-1 sm:hidden">
              <button
                type="button"
                onClick={handlePrevSlide}
                className="w-8 h-8 rounded-lg bg-[#03312D] border border-[#146B62] text-white flex items-center justify-center cursor-pointer"
                aria-label="Slide anterior"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNextSlide}
                className="w-8 h-8 rounded-lg bg-[#03312D] border border-[#146B62] text-white flex items-center justify-center cursor-pointer"
                aria-label="Slide siguiente"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 4-Column Feature Strip Below Hero */}
      <div className="border-t border-[#0D5952] bg-[#03312D]/95 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-teal-50">
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-[#F7941D]/15 text-[#F7941D] shrink-0">
                <MessageCircle className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-white uppercase tracking-wider">Pedidos por WhatsApp</h4>
                <p className="text-xs text-teal-200/80 mt-0.5">
                  1-Click para enviar producto, SKU y cantidad directo a mostrador.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-[#F7941D]/15 text-[#F7941D] shrink-0">
                <Truck className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-white uppercase tracking-wider">Despacho a Obra</h4>
                <p className="text-xs text-teal-200/80 mt-0.5">
                  Entregas programadas en 24h a obras o retiro rápido en local.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-[#F7941D]/15 text-[#F7941D] shrink-0">
                <FileText className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-white uppercase tracking-wider">Facturas y Cotizaciones</h4>
                <p className="text-xs text-teal-200/80 mt-0.5">
                  Emisión de Factura A y B, cuentas corrientes a empresas y obras.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-[#F7941D]/15 text-[#F7941D] shrink-0">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-white uppercase tracking-wider">Garantía y Asesoría</h4>
                <p className="text-xs text-teal-200/80 mt-0.5">
                  Marcas líderes originales con respaldo técnico y servicio oficial.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
