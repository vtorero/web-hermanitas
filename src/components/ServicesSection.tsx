import React from 'react';
import { Truck, FileCheck, Wrench, Shield, ArrowRight, HardHat, PhoneCall } from 'lucide-react';
import { useInventory } from '../context/InventoryContext';
import { buildWhatsAppInquiryUrl } from '../utils/whatsapp';

export const ServicesSection: React.FC = () => {
  const { settings } = useInventory();

  const handleContractorQuote = () => {
    const url = buildWhatsAppInquiryUrl(
      settings,
      'Cotización de lista de materiales y herramientas para obra / empresa contratista'
    );
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="servicios" className="py-16 bg-white border-t border-[#DCE6E4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#F7941D] uppercase tracking-wider mb-2">
            <HardHat className="w-4 h-4" />
            <span>Servicios Especializados para Construcción e Industria</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#054A44] font-display [text-wrap:balance]">
            Soluciones Integrales para Obras, Talleres y Profesionales
          </h2>
          <p className="text-sm text-slate-600 mt-2">
            Abasteciendo a constructoras, arquitectos, instaladores y maestros mayor de obras con atención personalizada.
          </p>
        </div>

        {/* 4 Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="p-6 rounded-2xl bg-[#F6F9F8] border border-[#DCE6E4] flex flex-col justify-between hover:border-[#F7941D] transition-colors">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#FEF3E6] text-[#F7941D] flex items-center justify-center">
                <Truck className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-bold text-[#054A44]">
                Despacho y Logística a Pie de Obra
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Flota propia para entrega puntual de herramientas, tuberías, cables y materiales de construcción.
              </p>
            </div>
            <div className="pt-4 text-xs font-semibold text-[#054A44]">
              Coordinación directa por WhatsApp
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-[#F6F9F8] border border-[#DCE6E4] flex flex-col justify-between hover:border-[#F7941D] transition-colors">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#FEF3E6] text-[#F7941D] flex items-center justify-center">
                <FileCheck className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-bold text-[#054A44]">
                Cotizaciones y Cuenta Corriente
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Precios mayoristas por volumen para empresas, emisión de Factura A y B con CUIT/RUT y condiciones especiales de pago.
              </p>
            </div>
            <div className="pt-4">
              <button
                onClick={handleContractorQuote}
                className="text-xs font-semibold text-[#F7941D] hover:text-[#E07E0B] inline-flex items-center gap-1 cursor-pointer"
              >
                <span>Solicitar cotización</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-[#F6F9F8] border border-[#DCE6E4] flex flex-col justify-between hover:border-[#F7941D] transition-colors">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#FEF3E6] text-[#F7941D] flex items-center justify-center">
                <Wrench className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-bold text-[#054A44]">
                Asesoría Técnica en Mostrador
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Personal capacitado en electricidad, plomería, fijaciones de carga y soldadura para recomendarte la herramienta justa.
              </p>
            </div>
            <div className="pt-4 text-xs font-semibold text-[#054A44]">
              Soporte telefónico y presencial
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-[#F6F9F8] border border-[#DCE6E4] flex flex-col justify-between hover:border-[#F7941D] transition-colors">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#FEF3E6] text-[#F7941D] flex items-center justify-center">
                <Shield className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-bold text-[#054A44]">
                Garantía y Servicio Postventa
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Representantes oficiales de DeWalt, Makita, Bosch, Stanley y 3M. Tramitamos service oficial y repuestos legítimos.
              </p>
            </div>
            <div className="pt-4 text-xs font-semibold text-[#054A44]">
              100% productos originales
            </div>
          </div>
        </div>

        {/* Contractor CTA banner */}
        <div className="mt-12 bg-[#03312D] rounded-2xl p-8 text-white flex flex-col md:flex-row items-center justify-between gap-6 border border-[#0D5952] shadow-xl">
          <div className="space-y-2">
            <span className="text-xs font-bold text-[#F7941D] uppercase tracking-wider">
              ¿Tienes una lista de compras o pliego para licitar?
            </span>
            <h3 className="text-xl sm:text-2xl font-bold font-display">
              Envíanos tu lista por WhatsApp o foto del presupuesto
            </h3>
            <p className="text-xs sm:text-sm text-teal-100/85 max-w-xl">
              Nuestros ejecutivos cotizan en el día con los mejores precios del mercado y coordinan la logística completa hasta el lugar de trabajo.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <button
              onClick={handleContractorQuote}
              className="px-5 py-3 bg-[#F7941D] hover:bg-[#E07E0B] text-white font-bold text-xs rounded-xl shadow-lg flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              <PhoneCall className="w-4 h-4" />
              <span>Cotizar Lista por WhatsApp</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
