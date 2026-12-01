import React from 'react';
import { useInventory } from '../context/InventoryContext';
import { Phone, MessageSquare, MapPin, ArrowUp } from 'lucide-react';

interface FooterProps {
  onSelectTab: (tab: 'catalog' | 'inventory' | 'contact') => void;
}

const LOGO_URL = '/assets/aistudio/WhatsApp_Image_2026-11-13_at_8.25.52_AM_a60311ec.jpeg';

export const Footer: React.FC<FooterProps> = ({ onSelectTab }) => {
  const { settings, stats } = useInventory();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#022421] text-teal-100/75 border-t border-[#0D5952] text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand Info with Logo Lockup */}
          <div className="space-y-3">
            <div className="inline-flex bg-white rounded-xl px-3 py-1.5 shadow-sm">
              <img
                src={LOGO_URL}
                alt={`${settings.storeName} - ${settings.tagline}`}
                className="h-9 w-auto object-contain"
                referrerPolicy="no-referrer"
              />
            </div>
            <p className="text-teal-100/75 leading-relaxed text-xs">
              Ferretería y materiales de construcción para contratistas, talleres y proyectos residenciales.
            </p>
            <div className="text-[11px] text-[#F7941D] font-mono">
              Catálogo activo: {stats.totalProducts} productos registrados
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              Navegación
            </h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => onSelectTab('catalog')}
                  className="hover:text-[#F7941D] transition-colors cursor-pointer text-left"
                >
                  Catálogo Técnico
                </button>
              </li>
              <li>
                <a
                  href="#servicios"
                  onClick={() => onSelectTab('catalog')}
                  className="hover:text-[#F7941D] transition-colors"
                >
                  Servicios y Despacho a Obra
                </a>
              </li>
              <li>
                <button
                  onClick={() => onSelectTab('contact')}
                  className="hover:text-[#F7941D] transition-colors cursor-pointer text-left"
                >
                  Contacto y Ubicación
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectTab('inventory')}
                  className="hover:text-[#F7941D] transition-colors cursor-pointer text-left flex items-center gap-1 text-teal-100"
                >
                  <span>Panel de Inventario (Admin)</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Hours & Attention */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              Horario de Mostrador
            </h4>
            <div className="space-y-1.5 text-teal-100/75">
              <p className="text-white font-medium">{settings.scheduleWeekday}</p>
              <p className="text-white font-medium">{settings.scheduleSaturday}</p>
              <p className="text-teal-200/60 text-[11px] pt-1">
                Atención continua sin corte al mediodía.
              </p>
            </div>
          </div>

          {/* Direct channels */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              Canales Directos
            </h4>
            <div className="space-y-2">
              <a
                href={`https://wa.me/${settings.whatsappNumber.replace(/[^0-9]/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-emerald-400 hover:text-emerald-300 transition-colors"
              >
                <MessageSquare className="w-4 h-4 fill-emerald-400" />
                <span className="font-mono">+{settings.whatsappNumber}</span>
              </a>
              <div className="flex items-center gap-2 text-teal-100">
                <Phone className="w-4 h-4 text-[#F7941D]" />
                <span className="font-mono">{settings.phone}</span>
              </div>
              <div className="flex items-center gap-2 text-teal-100">
                <MapPin className="w-4 h-4 text-[#F7941D]" />
                <span>{settings.address}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[#0D5952] flex flex-col sm:flex-row items-center justify-between gap-4 text-teal-200/60 text-[11px]">
          <div>
            © {new Date().getFullYear()} {settings.storeName}. Todos los derechos reservados.
            <span className="mx-2">·</span>
            <span>Pedidos directos vía WhatsApp · Sin comisión</span>
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 hover:text-[#F7941D] transition-colors cursor-pointer"
            aria-label="Volver arriba"
          >
            <span>Volver arriba</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
