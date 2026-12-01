import React, { useState } from 'react';
import { Product } from '../types/hardware';
import { useInventory } from '../context/InventoryContext';
import { formatCurrency, buildWhatsAppInquiryUrl } from '../utils/whatsapp';
import { X, MessageSquare, ShieldCheck, CheckCircle2, AlertTriangle, HelpCircle } from 'lucide-react';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onOpenOrder: (product: Product) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  onOpenOrder,
}) => {
  const { settings } = useInventory();
  const [imgError, setImgError] = useState(false);

  if (!product) return null;

  const isLowStock = product.stock > 0 && product.stock <= product.minStockAlert;
  const isOutOfStock = product.stock === 0;

  const technicalQuestionUrl = buildWhatsAppInquiryUrl(
    settings,
    `Consulta técnica sobre: ${product.name} (SKU: ${product.sku}, Marca: ${product.brand})`
  );

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-3xl w-full shadow-2xl border border-slate-200 overflow-hidden flex flex-col my-8 animate-in fade-in duration-150">
        {/* Top Header */}
        <div className="bg-[#054A44] text-white px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono text-[#F7941D] bg-[#F7941D]/15 px-2.5 py-0.5 rounded border border-[#F7941D]/30">
              FICHA TÉCNICA OFICIAL
            </span>
            <span className="text-xs text-teal-200/80 hidden sm:inline">· {product.sku}</span>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1 rounded-lg transition-colors cursor-pointer"
            aria-label="Cerrar modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Area */}
        <div className="p-6 overflow-y-auto max-h-[75vh] space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* Left: Product Image */}
            <div className="md:col-span-5 space-y-3">
              <div className="aspect-4/3 md:aspect-square bg-slate-100 rounded-xl overflow-hidden border border-slate-200 relative">
                {!imgError ? (
                  <img
                    src={product.image}
                    alt={product.name}
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-slate-100 text-slate-400 font-bold">
                    {product.brand}
                  </div>
                )}
                {product.badge && (
                  <div className="absolute top-2.5 left-2.5 bg-[#054A44] text-white text-[10px] font-semibold tracking-wider uppercase px-2 py-0.5 rounded">
                    {product.badge}
                  </div>
                )}
              </div>

              {/* Stock and availability badge */}
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-1.5 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-slate-500">Disponibilidad:</span>
                  {isOutOfStock ? (
                    <span className="font-semibold text-rose-600 flex items-center gap-1">
                      <AlertTriangle className="w-3.5 h-3.5" /> Agotado
                    </span>
                  ) : isLowStock ? (
                    <span className="font-semibold text-amber-600 flex items-center gap-1">
                      <AlertTriangle className="w-3.5 h-3.5" /> Stock crítico ({product.stock} {product.unit})
                    </span>
                  ) : (
                    <span className="font-semibold text-emerald-600 flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" /> {product.stock} {product.unit} en stock
                    </span>
                  )}
                </div>
                <div className="flex items-center justify-between text-slate-500 pt-1 border-t border-slate-200/60">
                  <span>Despacho:</span>
                  <span className="font-medium text-slate-800">24 a 48 hs / Retiro hoy</span>
                </div>
              </div>
            </div>

            {/* Right: Technical Details & Purchase Module */}
            <div className="md:col-span-7 space-y-4">
              <div>
                <div className="flex items-center gap-2 text-xs text-slate-500 mb-1">
                  <span className="font-bold text-slate-700">{product.brand}</span>
                  <span>·</span>
                  <span className="font-mono">{product.sku}</span>
                  <span>·</span>
                  <span>{product.category}</span>
                </div>
                <h2 className="text-xl font-bold text-slate-900 font-display">
                  {product.name}
                </h2>
              </div>

              {/* Price Banner */}
              <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl flex items-baseline justify-between">
                <div>
                  <span className="text-xs text-slate-500 block">Precio final de venta</span>
                  <span className="text-2xl font-extrabold text-slate-900 font-mono tabular-nums">
                    {formatCurrency(product.price, product.currency)}
                  </span>
                  <span className="text-xs text-slate-500 ml-1.5">/ {product.unit}</span>
                </div>
                <span className="text-xs text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md font-medium border border-emerald-200">
                  Facturación oficial
                </span>
              </div>

              {/* Description */}
              <div>
                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-1">
                  Descripción
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {product.description}
                </p>
              </div>

              {/* Key Features */}
              {product.features && product.features.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-2">
                    Características destacadas
                  </h4>
                  <ul className="space-y-1.5 text-xs text-slate-600">
                    {product.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#F7941D] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Action Buttons */}
              <div className="pt-2 flex flex-col sm:flex-row gap-2.5">
                <button
                  onClick={() => {
                    onClose();
                    onOpenOrder(product);
                  }}
                  disabled={isOutOfStock}
                  className={`flex-1 py-3 px-4 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                    isOutOfStock
                      ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                      : 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-md'
                  }`}
                >
                  <MessageSquare className="w-4 h-4 fill-white" />
                  <span>Pedir por WhatsApp</span>
                </button>

                <a
                  href={technicalQuestionUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3 px-4 rounded-xl border border-slate-300 text-slate-700 hover:bg-slate-50 text-xs font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <HelpCircle className="w-4 h-4 text-slate-500" />
                  <span>Hacer consulta técnica</span>
                </a>
              </div>
            </div>
          </div>

          {/* Technical Specifications Table */}
          {product.specs && Object.keys(product.specs).length > 0 && (
            <div className="pt-4 border-t border-slate-200">
              <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-3">
                Especificaciones Técnicas
              </h4>
              <div className="bg-slate-50 rounded-xl border border-slate-200 overflow-hidden">
                <table className="w-full text-xs text-left">
                  <tbody>
                    {Object.entries(product.specs).map(([specKey, specVal], idx) => (
                      <tr
                        key={specKey}
                        className={idx % 2 === 0 ? 'bg-white' : 'bg-slate-50/70'}
                      >
                        <td className="py-2.5 px-4 font-semibold text-slate-600 w-1/3 border-b border-slate-100">
                          {specKey}
                        </td>
                        <td className="py-2.5 px-4 text-slate-900 font-mono tabular-nums border-b border-slate-100">
                          {specVal}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Guarantee banner */}
          <div className="p-3 bg-[#FEF3E6] border border-[#F7941D]/30 rounded-xl flex items-center gap-3 text-xs text-[#03312D]">
            <ShieldCheck className="w-5 h-5 text-[#F7941D] shrink-0" />
            <div>
              <span className="font-bold block">Garantía Directa de Fábrica y Repuestos</span>
              <span className="text-[#183C38]">
                Todos nuestros productos cuentan con garantía oficial y soporte postventa en nuestro mostrador.
              </span>
            </div>
          </div>
        </div>

        {/* Modal Bottom Bar */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
          >
            Cerrar Ficha
          </button>
        </div>
      </div>
    </div>
  );
};
