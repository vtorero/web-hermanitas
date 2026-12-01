import React, { useState, useEffect } from 'react';
import { useInventory } from '../context/InventoryContext';
import {
  MessageSquare,
  Package,
  Menu,
  X,
  PhoneCall,
  ShieldCheck,
  Truck,
  MapPin,
  Clock,
  Layers,
  ChevronRight,
  ExternalLink,
  Zap,
  HardHat,
  Droplets,
  Paintbrush,
  Hammer
} from 'lucide-react';
import { buildWhatsAppInquiryUrl } from '../utils/whatsapp';

interface NavbarProps {
  currentTab: 'catalog' | 'inventory' | 'contact';
  onSelectTab: (tab: 'catalog' | 'inventory' | 'contact') => void;
  onSelectCategory?: (category: string) => void;
}

const LOGO_URL = '/assets/aistudio/WhatsApp_Image_2026-11-13_at_8.25.52_AM_a60311ec.jpeg';

const QUICK_CATEGORIES = [
  { name: 'Herramientas Eléctricas', icon: Zap },
  { name: 'Herramientas Manuales', icon: Hammer },
  { name: 'Plomería y Fontanería', icon: Droplets },
  { name: 'Seguridad Industrial (EPP)', icon: HardHat },
  { name: 'Pinturas y Acabados', icon: Paintbrush },
];

export const Navbar: React.FC<NavbarProps> = ({
  currentTab,
  onSelectTab,
  onSelectCategory,
}) => {
  const { settings, stats } = useInventory();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [bannerDismissed, setBannerDismissed] = useState(false);

  // Prevent body scrolling when mobile hamburger drawer is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  // Handle ESC key to close drawer
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const directWhatsAppUrl = buildWhatsAppInquiryUrl(
    settings,
    'Hola, me gustaría consultar por disponibilidad y precios de productos'
  );

  const handleNavClick = (tab: 'catalog' | 'inventory' | 'contact') => {
    onSelectTab(tab);
    setMobileMenuOpen(false);
  };

  const handleCategoryClick = (categoryName: string) => {
    onSelectTab('catalog');
    if (onSelectCategory) {
      onSelectCategory(categoryName);
    }
    setMobileMenuOpen(false);
  };

  return (
    <>
      <header className="sticky top-0 z-40 bg-white border-b border-[#D6E3E0] text-[#054A44] shadow-xs">
        {/* Top announcement bar in Brand Deep Teal */}
        {!bannerDismissed && settings.noticeBanner && (
          <div className="bg-[#054A44] text-white px-4 py-1.5 text-xs font-medium flex items-center justify-between">
            <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 text-center w-full">
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#F7941D] shrink-0"></span>
              <span className="truncate">{settings.noticeBanner}</span>
            </div>
            <button
              onClick={() => setBannerDismissed(true)}
              className="text-white/70 hover:text-white p-1 ml-2 cursor-pointer touch-manipulation shrink-0"
              aria-label="Cerrar aviso"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* Main 3-Zone Navigation conforming to Top Bar Contract */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4 md:gap-8 h-16 sm:h-18">
            {/* Zone 1: Official Logo Lockup */}
            <div className="flex items-center shrink-0">
              <button
                onClick={() => handleNavClick('catalog')}
                className="text-left cursor-pointer flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F7941D] rounded-lg"
                aria-label={settings.storeName}
              >
                <img
                  src={LOGO_URL}
                  alt={`${settings.storeName} - ${settings.tagline}`}
                  className="h-11 sm:h-13 w-auto object-contain select-none"
                  referrerPolicy="no-referrer"
                />
              </button>
            </div>

            {/* Zone 2: 4 concise single-line navigation links (Desktop) */}
            <nav className="hidden md:flex items-center gap-6 lg:gap-7 text-sm font-semibold text-[#183C38]">
              <button
                onClick={() => handleNavClick('catalog')}
                className={`hover:text-[#F7941D] transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1 border-b-2 ${
                  currentTab === 'catalog'
                    ? 'text-[#054A44] border-[#F7941D]'
                    : 'border-transparent'
                }`}
              >
                Catálogo de Productos
              </button>
              <a
                href="#servicios"
                onClick={() => onSelectTab('catalog')}
                className="hover:text-[#F7941D] transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent"
              >
                Servicios a Obra
              </a>
              <button
                onClick={() => handleNavClick('contact')}
                className={`hover:text-[#F7941D] transition-colors whitespace-nowrap shrink-0 cursor-pointer py-1 border-b-2 ${
                  currentTab === 'contact'
                    ? 'text-[#054A44] border-[#F7941D]'
                    : 'border-transparent'
                }`}
              >
                Contacto & Horarios
              </button>
              <button
                onClick={() => handleNavClick('inventory')}
                className={`flex items-center gap-1.5 hover:border-[#F7941D] transition-colors whitespace-nowrap shrink-0 cursor-pointer px-2.5 py-1.5 rounded-lg border ${
                  currentTab === 'inventory'
                    ? 'bg-[#054A44] text-white border-[#054A44]'
                    : 'bg-[#EDF5F4] text-[#054A44] border-[#CCE0DD]'
                }`}
              >
                <Package className="w-3.5 h-3.5" />
                <span>Inventario</span>
                {stats.lowStockCount > 0 && (
                  <span className="text-[10px] font-bold bg-[#F7941D] text-white rounded px-1.5 ml-0.5 tabular-nums">
                    {stats.lowStockCount}
                  </span>
                )}
              </button>
            </nav>

            {/* Zone 3: 1 primary action & Hamburger Menu Toggle on Mobile */}
            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              <a
                href={directWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 sm:gap-2 px-3.5 py-2 text-xs font-bold text-white bg-[#F7941D] hover:bg-[#E07E0B] rounded-lg transition-colors whitespace-nowrap shadow-xs min-h-[40px]"
                title="Chatear con un asesor de Las Hermanitas"
              >
                <MessageSquare className="w-4 h-4 fill-white" />
                <span className="hidden sm:inline">Pedir por WhatsApp</span>
                <span className="sm:hidden">WhatsApp</span>
              </a>

              {/* Hamburger Button for Mobile View */}
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                className="md:hidden flex items-center justify-center w-11 h-11 rounded-lg text-[#054A44] hover:text-[#03312D] bg-[#EDF5F4] hover:bg-[#DCEBE9] border border-[#C6DCD8] transition-colors cursor-pointer touch-manipulation focus:outline-none focus:ring-2 focus:ring-[#F7941D]"
                aria-label="Abrir menú de navegación"
                aria-expanded={mobileMenuOpen}
              >
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Off-Canvas Mobile Hamburger Drawer & Backdrop */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex justify-end" role="dialog" aria-modal="true">
          {/* Backdrop Overlay */}
          <div
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 bg-[#022421]/80 backdrop-blur-xs transition-opacity animate-in fade-in duration-200"
            aria-hidden="true"
          />

          {/* Sliding Drawer Container */}
          <div className="relative w-full max-w-xs sm:max-w-sm bg-[#03312D] border-l border-[#0D5952] text-white h-full flex flex-col shadow-2xl z-10 animate-in slide-in-from-right duration-250">
            {/* Drawer Header with crisp white logo badge */}
            <div className="p-4 border-b border-[#0D5952] flex items-center justify-between bg-[#022421]">
              <div className="bg-white rounded-lg px-2.5 py-1 flex items-center">
                <img
                  src={LOGO_URL}
                  alt={settings.storeName}
                  className="h-9 w-auto object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>

              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="w-10 h-10 flex items-center justify-center rounded-lg text-teal-200 hover:text-white hover:bg-[#054A44] transition-colors cursor-pointer touch-manipulation"
                aria-label="Cerrar menú"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Drawer Body */}
            <div className="flex-1 overflow-y-auto p-4 space-y-6">
              {/* Primary Navigation Links */}
              <div className="space-y-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-teal-300/70 px-3 block mb-2">
                  Navegación
                </span>

                <button
                  type="button"
                  onClick={() => handleNavClick('catalog')}
                  className={`w-full flex items-center justify-between p-3 rounded-xl text-left text-xs font-semibold transition-colors cursor-pointer ${
                    currentTab === 'catalog'
                      ? 'bg-[#F7941D]/20 text-[#F7941D] border border-[#F7941D]/40'
                      : 'text-teal-50 hover:bg-[#054A44]'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Layers className="w-4 h-4 text-[#F7941D]" />
                    <span>Catálogo de Productos</span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-teal-300/60" />
                </button>

                <a
                  href="#servicios"
                  onClick={() => handleNavClick('catalog')}
                  className="w-full flex items-center justify-between p-3 rounded-xl text-left text-xs font-semibold text-teal-50 hover:bg-[#054A44] transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <Truck className="w-4 h-4 text-[#F7941D]" />
                    <span>Servicios a Obra y Fletes</span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-teal-300/60" />
                </a>

                <button
                  type="button"
                  onClick={() => handleNavClick('contact')}
                  className={`w-full flex items-center justify-between p-3 rounded-xl text-left text-xs font-semibold transition-colors cursor-pointer ${
                    currentTab === 'contact'
                      ? 'bg-[#F7941D]/20 text-[#F7941D] border border-[#F7941D]/40'
                      : 'text-teal-50 hover:bg-[#054A44]'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <MapPin className="w-4 h-4 text-[#F7941D]" />
                    <span>Contacto y Ubicación</span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-teal-300/60" />
                </button>

                <button
                  type="button"
                  onClick={() => handleNavClick('inventory')}
                  className={`w-full flex items-center justify-between p-3 rounded-xl text-left text-xs font-semibold transition-colors cursor-pointer ${
                    currentTab === 'inventory'
                      ? 'bg-[#F7941D]/20 text-[#F7941D] border border-[#F7941D]/40'
                      : 'text-teal-50 hover:bg-[#054A44]'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Package className="w-4 h-4 text-[#F7941D]" />
                    <span>Gestión de Inventario (Admin)</span>
                  </div>
                  {stats.lowStockCount > 0 ? (
                    <span className="text-[10px] font-bold bg-[#F7941D] text-white px-2 py-0.5 rounded-full">
                      {stats.lowStockCount} alertas
                    </span>
                  ) : (
                    <ChevronRight className="w-4 h-4 text-teal-300/60" />
                  )}
                </button>
              </div>

              {/* Quick Jump into Catalog Categories */}
              <div className="space-y-2 pt-2 border-t border-[#0D5952]">
                <span className="text-[10px] font-bold uppercase tracking-wider text-teal-300/70 px-3 block">
                  Rubros del Catálogo
                </span>
                <div className="space-y-1">
                  {QUICK_CATEGORIES.map((cat) => {
                    const IconComponent = cat.icon;
                    return (
                      <button
                        key={cat.name}
                        type="button"
                        onClick={() => handleCategoryClick(cat.name)}
                        className="w-full flex items-center justify-between px-3 py-2 text-xs text-teal-100/80 hover:text-white hover:bg-[#054A44] rounded-lg transition-colors cursor-pointer text-left"
                      >
                        <div className="flex items-center gap-2.5 truncate">
                          <IconComponent className="w-3.5 h-3.5 text-[#F7941D] shrink-0" />
                          <span className="truncate">{cat.name}</span>
                        </div>
                        <span className="text-[10px] text-teal-300/70">Ver</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Direct Actions & Support */}
              <div className="space-y-2.5 pt-2 border-t border-[#0D5952]">
                <span className="text-[10px] font-bold uppercase tracking-wider text-teal-300/70 px-3 block">
                  Atención Directa
                </span>

                <a
                  href={directWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full p-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow-md flex items-center justify-center gap-2 transition-colors cursor-pointer min-h-[44px]"
                >
                  <MessageSquare className="w-4 h-4 fill-white" />
                  <span>Pedir o Cotizar por WhatsApp</span>
                  <ExternalLink className="w-3 h-3 opacity-70" />
                </a>

                <a
                  href={`tel:${settings.phone.replace(/[^0-9]/g, '')}`}
                  className="w-full p-3 bg-[#054A44] hover:bg-[#075E56] text-white font-semibold text-xs rounded-xl border border-[#0F6E65] flex items-center justify-center gap-2 transition-colors cursor-pointer min-h-[44px]"
                >
                  <PhoneCall className="w-4 h-4 text-[#F7941D]" />
                  <span>Llamar al Mostrador</span>
                </a>
              </div>

              {/* Store Details Box */}
              <div className="p-3.5 rounded-xl bg-[#022421]/80 border border-[#0D5952] space-y-2 text-xs text-teal-100/80">
                <div className="flex items-start gap-2">
                  <Clock className="w-3.5 h-3.5 text-[#F7941D] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-white block">Horario Corrido</span>
                    <span>{settings.scheduleWeekday}</span>
                  </div>
                </div>
                <div className="flex items-start gap-2 pt-1 border-t border-[#0D5952]">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#F7941D] shrink-0 mt-0.5" />
                  <span>Garantía oficial y factura comercial A/B</span>
                </div>
              </div>
            </div>

            {/* Drawer Footer */}
            <div className="p-4 border-t border-[#0D5952] text-center bg-[#022421]">
              <span className="text-[11px] text-teal-200/60">
                {settings.storeName} · {settings.tagline}
              </span>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
