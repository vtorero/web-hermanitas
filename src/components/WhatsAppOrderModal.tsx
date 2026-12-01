import React, { useState } from 'react';
import { Product } from '../types/hardware';
import { useInventory } from '../context/InventoryContext';
import { formatCurrency, buildWhatsAppOrderUrl, WhatsAppOrderPayload } from '../utils/whatsapp';
import { X, MessageSquare, Plus, Minus, Truck, Store, ExternalLink } from 'lucide-react';

interface WhatsAppOrderModalProps {
  product: Product | null;
  onClose: () => void;
}

export const WhatsAppOrderModal: React.FC<WhatsAppOrderModalProps> = ({
  product,
  onClose,
}) => {
  const { settings } = useInventory();
  const [quantity, setQuantity] = useState<number>(1);
  const [customerName, setCustomerName] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [deliveryMethod, setDeliveryMethod] = useState<'retiro' | 'despacho'>('retiro');
  const [destinationAddress, setDestinationAddress] = useState<string>('');
  const [needInvoice, setNeedInvoice] = useState<boolean>(false);
  const [companyTaxId, setCompanyTaxId] = useState<string>('');
  const [notes, setNotes] = useState<string>('');

  if (!product) return null;

  const maxAllowed = product.stock > 0 ? product.stock : 1;

  const handleQuantityChange = (delta: number) => {
    setQuantity((prev) => {
      const next = prev + delta;
      if (next < 1) return 1;
      if (product.stock > 0 && next > product.stock) return product.stock;
      return next;
    });
  };

  const payload: WhatsAppOrderPayload = {
    product,
    quantity,
    customerName,
    phone,
    deliveryMethod,
    destinationAddress: deliveryMethod === 'despacho' ? destinationAddress : undefined,
    needInvoice,
    companyTaxId: needInvoice ? companyTaxId : undefined,
    notes,
  };

  const targetWhatsAppUrl = buildWhatsAppOrderUrl(settings, payload);
  const subtotal = product.price * quantity;

  const handleSendWhatsApp = () => {
    window.open(targetWhatsAppUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-lg w-full shadow-2xl border border-slate-200 overflow-hidden flex flex-col my-8 animate-in fade-in duration-150">
        {/* Header */}
        <div className="bg-[#054A44] text-white px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-emerald-500/20 text-emerald-300 rounded-lg">
              <MessageSquare className="w-5 h-5 fill-emerald-300" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white font-display">
                Pedido Directo por WhatsApp
              </h3>
              <p className="text-xs text-teal-100/80">
                Atención rápida sin registro ni tarjetas de crédito
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1 rounded-lg transition-colors cursor-pointer"
            aria-label="Cerrar modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-5 overflow-y-auto max-h-[75vh]">
          {/* Product Summary Box */}
          <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 flex items-center gap-4">
            <img
              src={product.image}
              alt={product.name}
              className="w-16 h-16 rounded-lg object-cover bg-white border border-slate-200 shrink-0"
              referrerPolicy="no-referrer"
            />
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 text-[11px] text-slate-500">
                <span className="font-semibold text-slate-700">{product.brand}</span>
                <span>·</span>
                <span className="font-mono">{product.sku}</span>
              </div>
              <h4 className="text-xs font-bold text-slate-900 truncate mt-0.5">
                {product.name}
              </h4>
              <div className="flex items-baseline justify-between mt-1">
                <span className="text-xs font-semibold text-slate-700 font-mono tabular-nums">
                  {formatCurrency(product.price, product.currency)} / {product.unit}
                </span>
                <span className="text-[11px] text-slate-500">
                  Stock actual: <strong className="text-slate-800">{product.stock}</strong>
                </span>
              </div>
            </div>
          </div>

          {/* Quantity Selector */}
          <div className="flex items-center justify-between p-3 bg-slate-50/70 rounded-xl border border-slate-200">
            <div>
              <label className="text-xs font-semibold text-slate-900 block">
                Cantidad deseada
              </label>
              <span className="text-[11px] text-slate-500">
                Unidades a cotizar o pedir ({product.unit})
              </span>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => handleQuantityChange(-1)}
                disabled={quantity <= 1}
                className="w-8 h-8 rounded-lg bg-white border border-slate-300 flex items-center justify-center text-slate-700 hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                aria-label="Disminuir cantidad"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>

              <span className="w-10 text-center font-mono font-bold text-base text-slate-900 tabular-nums">
                {quantity}
              </span>

              <button
                type="button"
                onClick={() => handleQuantityChange(1)}
                disabled={quantity >= maxAllowed}
                className="w-8 h-8 rounded-lg bg-white border border-slate-300 flex items-center justify-center text-slate-700 hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                aria-label="Aumentar cantidad"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Delivery Method Selection */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-900 block">
              Modalidad de entrega
            </label>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setDeliveryMethod('retiro')}
                className={`p-3 rounded-xl border text-left flex items-start gap-2.5 transition-all cursor-pointer ${
                  deliveryMethod === 'retiro'
                    ? 'border-emerald-600 bg-emerald-50/60 ring-1 ring-emerald-600'
                    : 'border-slate-200 hover:bg-slate-50'
                }`}
              >
                <Store className={`w-4 h-4 mt-0.5 ${deliveryMethod === 'retiro' ? 'text-emerald-700' : 'text-slate-500'}`} />
                <div>
                  <span className="text-xs font-bold text-slate-900 block">Retiro en Local</span>
                  <span className="text-[11px] text-slate-500">Mostrador rápido sin costo</span>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setDeliveryMethod('despacho')}
                className={`p-3 rounded-xl border text-left flex items-start gap-2.5 transition-all cursor-pointer ${
                  deliveryMethod === 'despacho'
                    ? 'border-emerald-600 bg-emerald-50/60 ring-1 ring-emerald-600'
                    : 'border-slate-200 hover:bg-slate-50'
                }`}
              >
                <Truck className={`w-4 h-4 mt-0.5 ${deliveryMethod === 'despacho' ? 'text-emerald-700' : 'text-slate-500'}`} />
                <div>
                  <span className="text-xs font-bold text-slate-900 block">Despacho a Obra</span>
                  <span className="text-[11px] text-slate-500">Flete a convenir</span>
                </div>
              </button>
            </div>
          </div>

          {deliveryMethod === 'despacho' && (
            <div className="space-y-1">
              <label className="text-xs font-medium text-slate-700 block">
                Dirección de obra o destino
              </label>
              <input
                type="text"
                value={destinationAddress}
                onChange={(e) => setDestinationAddress(e.target.value)}
                placeholder="Ej: Av. Libertador 2450, Piso 3 / Obra Torre Norte"
                className="w-full text-xs px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
          )}

          {/* Customer Details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-xs font-medium text-slate-700 block">
                Tu nombre o empresa
              </label>
              <input
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Ej: Juan Pérez / Constructora Silva"
                className="w-full text-xs px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-medium text-slate-700 block">
                Teléfono de contacto (opcional)
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Ej: 11 4455-6677"
                className="w-full text-xs px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
          </div>

          {/* Invoice toggle */}
          <div className="pt-1">
            <label className="flex items-center gap-2 cursor-pointer text-xs text-slate-700">
              <input
                type="checkbox"
                checked={needInvoice}
                onChange={(e) => setNeedInvoice(e.target.checked)}
                className="rounded text-emerald-600 focus:ring-emerald-500"
              />
              <span>Requiere Factura comercial con RUT / CUIT para empresa</span>
            </label>
            {needInvoice && (
              <div className="mt-2 pl-5">
                <input
                  type="text"
                  value={companyTaxId}
                  onChange={(e) => setCompanyTaxId(e.target.value)}
                  placeholder="Número de CUIT / RUT / RFC fiscal"
                  className="w-full text-xs px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
            )}
          </div>

          {/* Notes or Technical Questions */}
          <div className="space-y-1">
            <label className="text-xs font-medium text-slate-700 block">
              Consulta adicional o especificaciones
            </label>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="¿Necesitas accesorios, discos extra, o fecha específica de entrega?"
              className="w-full text-xs px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          {/* Subtotal Preview */}
          <div className="p-3 bg-emerald-50/70 border border-emerald-200/80 rounded-xl flex items-center justify-between">
            <div>
              <span className="text-[11px] text-emerald-800 font-medium block">
                Total estimado ({quantity} {product.unit})
              </span>
              <span className="text-xs text-emerald-700">
                Precios con IVA incluido · Pago al recibir o contraentrega
              </span>
            </div>
            <div className="text-right">
              <span className="text-xl font-bold font-mono text-emerald-950 tabular-nums">
                {formatCurrency(subtotal, product.currency)}
              </span>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
          >
            Cancelar
          </button>
          <button
            type="button"
            onClick={handleSendWhatsApp}
            className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-lg shadow-md flex items-center gap-2 transition-all cursor-pointer"
          >
            <MessageSquare className="w-4 h-4 fill-white" />
            <span>Enviar Pedido a WhatsApp</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
