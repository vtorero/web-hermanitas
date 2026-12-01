import React, { useState } from 'react';
import { useInventory } from '../context/InventoryContext';
import { buildWhatsAppInquiryUrl } from '../utils/whatsapp';
import {
  MapPin,
  Phone,
  Clock,
  Mail,
  MessageSquare,
  Send,
  CheckCircle2,
  ChevronDown,
  Navigation,
  CreditCard,
  Truck,
  FileText
} from 'lucide-react';

export const ContactSection: React.FC = () => {
  const { settings } = useInventory();

  // Contact form state
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    inquiryType: 'Cotización para obra',
    message: '',
  });

  const [formSent, setFormSent] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const handleSubmitForm = (e: React.FormEvent, viaWhatsApp = false) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.message.trim()) {
      alert('Por favor completa tu nombre y el mensaje de consulta.');
      return;
    }

    if (viaWhatsApp) {
      const cleanPhone = settings.whatsappNumber.replace(/[^0-9]/g, '');
      const textLines = [
        `*Consulta desde la Web - ${settings.storeName}*`,
        `👤 *Nombre:* ${formData.name}`,
        `📞 *Teléfono:* ${formData.phone || 'No especificado'}`,
        `📧 *Email:* ${formData.email || 'No especificado'}`,
        `📌 *Asunto:* ${formData.inquiryType}`,
        `💬 *Mensaje:* ${formData.message}`,
      ];
      const url = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(textLines.join('\n'))}`;
      window.open(url, '_blank', 'noopener,noreferrer');
      setFormSent(true);
    } else {
      setFormSent(true);
    }
  };

  const FAQS = [
    {
      q: '¿Cómo funciona la compra sin carrito de compras?',
      a: 'Para mayor agilidad y sin necesidad de crear contraseñas ni ingresar tarjetas de crédito en la web, puedes presionar "Pedir por WhatsApp" en cualquier producto. Se generará un mensaje automático con el código del producto y cantidad, y un asesor de ventas te confirmará stock, costo de flete y medios de pago al instante.',
    },
    {
      q: '¿Qué medios de pago aceptan?',
      a: 'Aceptamos transferencias bancarias directas, tarjetas de débito y crédito en mostrador o mediante link de pago oficial, efectivo en local y cobro contra entrega al recibir en obra o domicilio.',
    },
    {
      q: '¿Emiten Factura A para empresas y contratistas?',
      a: 'Sí, emitimos Factura A y B. Al realizar tu pedido indícanos tu número de CUIT / RUT / RFC y razón social para enviarte la factura electrónica en formato PDF junto con el remito correspondiente.',
    },
    {
      q: '¿Hacen envíos a obras en el día?',
      a: 'Contamos con servicio de despacho programado en 24 a 48 hs. Para pedidos de urgencia en zonas cercanas al local comercial, coordinamos fletes express en el día según disponibilidad de stock.',
    },
    {
      q: '¿Los productos tienen garantía?',
      a: 'Absolutamente. Todas nuestras herramientas y maquinarias son 100% originales y cuentan con garantía oficial de fábrica respaldada por marcas como DeWalt, Makita, Bosch y Stanley.',
    },
  ];

  return (
    <section id="contacto" className="py-16 bg-[#F6F9F8] border-t border-[#DCE6E4]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-bold text-[#F7941D] uppercase tracking-wider block mb-1">
            Atención al Cliente y Ubicación
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#054A44] font-display">
            Contacto, Ventas y Mostrador
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-2">
            Visítanos en nuestra tienda física o escríbenos directamente por WhatsApp para asistencia técnica y cotizaciones personalizadas.
          </p>
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left: Contact Channels & Map Preview */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-2xl border border-slate-200/90 p-6 shadow-2xs space-y-5">
              <h3 className="text-base font-bold text-slate-900 font-display border-b border-slate-100 pb-3">
                Información del Local
              </h3>

              <div className="space-y-4 text-xs">
                {/* Address */}
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-[#FEF3E6] text-[#F7941D] shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-bold text-[#054A44] block">Dirección Mostrador</span>
                    <span className="text-slate-600">{settings.address}</span>
                    <span className="text-[11px] text-slate-400 block">{settings.zone} · Estacionamiento para clientes</span>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-[#FEF3E6] text-[#F7941D] shrink-0">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-bold text-[#054A44] block">Horarios de Atención</span>
                    <span className="text-slate-600 block">{settings.scheduleWeekday}</span>
                    <span className="text-slate-600 block">{settings.scheduleSaturday}</span>
                    <span className="text-[11px] text-emerald-600 font-medium">Domingos y feriados cerrado</span>
                  </div>
                </div>

                {/* Phones */}
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-[#FEF3E6] text-[#F7941D] shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-bold text-[#054A44] block">Líneas Telefónicas</span>
                    <span className="text-slate-700 font-mono">{settings.phone}</span>
                    <span className="text-[11px] text-slate-400 block">Atención de mostrador y pedidos telefónicos</span>
                  </div>
                </div>

                {/* WhatsApp */}
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-600 shrink-0">
                    <MessageSquare className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-bold text-slate-900 block">WhatsApp de Ventas & Obras</span>
                    <span className="text-slate-700 font-mono font-bold">+{settings.whatsappNumber}</span>
                    <span className="text-[11px] text-slate-400 block">Respuesta rápida en horario comercial</span>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-slate-100 text-slate-600 shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-bold text-slate-900 block">Correo Electrónico</span>
                    <span className="text-slate-700 font-mono">{settings.email}</span>
                  </div>
                </div>
              </div>

              {/* Direct WhatsApp Action Button */}
              <div className="pt-2">
                <a
                  href={`https://wa.me/${settings.whatsappNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(`¡Hola ${settings.storeName}! Quisiera hacer una consulta comercial.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 px-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-xs flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4 fill-white" />
                  <span>Iniciar Chat en WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Stylized Simulated Map / Location Box */}
            <div className="bg-[#03312D] text-white rounded-2xl p-5 border border-[#0D5952] space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#F7941D]">
                  <Navigation className="w-4 h-4" />
                  <span>Zona de Despachos y Cobertura</span>
                </div>
                <span className="text-[11px] text-teal-200/70">Radio de 40 km</span>
              </div>

              <div className="h-36 bg-[#022421] rounded-xl relative overflow-hidden flex flex-col items-center justify-center border border-[#0D5952] p-4 text-center">
                {/* Stylized grid pattern */}
                <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#F7941D_1px,transparent_1px)] [background-size:16px_16px]" />
                <div className="relative z-10 space-y-1">
                  <div className="w-8 h-8 rounded-full bg-[#F7941D] text-white flex items-center justify-center mx-auto shadow-lg">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-bold text-white block">
                    {settings.storeName}
                  </span>
                  <span className="text-[11px] text-teal-100/80 block">
                    {settings.address}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 text-center text-[10px] text-teal-100 pt-1">
                <div className="p-2 rounded bg-[#054A44]/70 border border-[#0D5952]">
                  <Truck className="w-3.5 h-3.5 text-[#F7941D] mx-auto mb-1" />
                  <span>Entrega en 24h</span>
                </div>
                <div className="p-2 rounded bg-[#054A44]/70 border border-[#0D5952]">
                  <CreditCard className="w-3.5 h-3.5 text-[#F7941D] mx-auto mb-1" />
                  <span>Pago a recibir</span>
                </div>
                <div className="p-2 rounded bg-[#054A44]/70 border border-[#0D5952]">
                  <FileText className="w-3.5 h-3.5 text-[#F7941D] mx-auto mb-1" />
                  <span>Factura A/B</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Interactive Contact Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-2xl border border-[#DCE6E4] p-6 md:p-8 shadow-2xs space-y-6">
              <div>
                <span className="text-xs font-bold text-[#F7941D] uppercase tracking-wider block mb-1">
                  Formulario Directo
                </span>
                <h3 className="text-xl font-bold text-[#054A44] font-display">
                  Envíanos tu Consulta o Solicitud de Cotización
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  Completa los datos y elige enviarla por WhatsApp directo o registrarla en nuestro sistema.
                </p>
              </div>

              {formSent ? (
                <div className="p-6 bg-emerald-50 rounded-2xl border border-emerald-200 text-center space-y-3">
                  <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h4 className="text-sm font-bold text-emerald-950">
                    ¡Consulta enviada con éxito!
                  </h4>
                  <p className="text-xs text-emerald-800 max-w-sm mx-auto">
                    Nos pondremos en contacto a la brevedad con la información de precios, stock y alternativas técnicas solicitadas.
                  </p>
                  <button
                    onClick={() => {
                      setFormSent(false);
                      setFormData({
                        name: '',
                        phone: '',
                        email: '',
                        inquiryType: 'Cotización para obra',
                        message: '',
                      });
                    }}
                    className="text-xs font-semibold text-emerald-900 underline cursor-pointer"
                  >
                    Enviar otra consulta
                  </button>
                </div>
              ) : (
                <form className="space-y-4 text-xs" onSubmit={(e) => handleSubmitForm(e, false)}>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="font-semibold text-slate-700 block mb-1">
                        Nombre completo o Razón Social *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Ej: Marcelo Gómez / Arquitectura MG"
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-slate-900"
                      />
                    </div>

                    <div>
                      <label className="font-semibold text-slate-700 block mb-1">
                        Teléfono / WhatsApp de contacto *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="Ej: +54 9 11 3344-5566"
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-slate-900"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="font-semibold text-slate-700 block mb-1">
                        Correo electrónico
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="ejemplo@constructora.com"
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-slate-900"
                      />
                    </div>

                    <div>
                      <label className="font-semibold text-slate-700 block mb-1">
                        Tipo de Consulta
                      </label>
                      <select
                        value={formData.inquiryType}
                        onChange={(e) => setFormData({ ...formData, inquiryType: e.target.value })}
                        className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-slate-900 cursor-pointer"
                      >
                        <option value="Cotización para obra">Cotización para obra / Lista de materiales</option>
                        <option value="Consulta sobre disponibilidad de stock">Disponibilidad de stock inmediato</option>
                        <option value="Asesoría técnica y especificaciones">Asesoría técnica y especificaciones</option>
                        <option value="Cuenta corriente para empresas">Apertura de cuenta corriente para empresas</option>
                        <option value="Garantías y repuestos oficiales">Garantías y repuestos oficiales</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="font-semibold text-slate-700 block mb-1">
                      Detalle de materiales o consulta *
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Indica qué herramientas o materiales necesitas, cantidades estimadas, o si requieres entrega en una dirección particular..."
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-slate-900"
                    />
                  </div>

                  {/* Dual Submit Options */}
                  <div className="pt-2 flex flex-col sm:flex-row items-stretch gap-3">
                    <button
                      type="button"
                      onClick={(e) => handleSubmitForm(e, true)}
                      className="flex-1 py-3 px-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl shadow-xs flex items-center justify-center gap-2 transition-colors cursor-pointer"
                    >
                      <MessageSquare className="w-4 h-4 fill-white" />
                      <span>Enviar directo por WhatsApp</span>
                    </button>

                    <button
                      type="submit"
                      className="flex-1 py-3 px-4 bg-[#054A44] hover:bg-[#03312D] text-white font-bold rounded-xl shadow-xs flex items-center justify-center gap-2 transition-colors cursor-pointer"
                    >
                      <Send className="w-4 h-4" />
                      <span>Enviar Consulta Web</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* FAQ Accordion */}
        <div className="bg-white rounded-2xl border border-slate-200/90 p-6 md:p-8 shadow-2xs space-y-6">
          <div className="text-center max-w-xl mx-auto">
            <h3 className="text-lg font-bold text-slate-900 font-display">
              Preguntas Frecuentes
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Todo lo que necesitas saber sobre pedidos, pagos y garantías.
            </p>
          </div>

          <div className="divide-y divide-slate-100 max-w-3xl mx-auto">
            {FAQS.map((faq, idx) => {
              const isOpen = activeFaq === idx;
              return (
                <div key={idx} className="py-3">
                  <button
                    onClick={() => setActiveFaq(isOpen ? null : idx)}
                    className="w-full text-left flex items-center justify-between text-xs font-bold text-[#054A44] hover:text-[#F7941D] transition-colors cursor-pointer py-1"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-400 transition-transform duration-200 shrink-0 ml-2 ${
                        isOpen ? 'rotate-180 text-[#F7941D]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="text-xs text-slate-600 mt-2 leading-relaxed animate-in fade-in duration-150">
                      {faq.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
