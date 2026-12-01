import React, { useState } from 'react';
import { Product } from '../types/hardware';
import { formatCurrency } from '../utils/whatsapp';
import { MessageSquare, Eye, AlertTriangle, CheckCircle } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onOpenSpecs: (product: Product) => void;
  onOpenOrder: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onOpenSpecs,
  onOpenOrder,
}) => {
  const [imgError, setImgError] = useState(false);

  const isLowStock = product.stock > 0 && product.stock <= product.minStockAlert;
  const isOutOfStock = product.stock === 0;

  return (
    <article className="group bg-white rounded-xl border border-slate-200/90 shadow-xs hover:shadow-md transition-all duration-200 flex flex-col overflow-hidden">
      {/* Product Image Area with Fallback */}
      <div className="relative aspect-4/3 bg-slate-100 overflow-hidden">
        {!imgError ? (
          <img
            src={product.image}
            alt={product.name}
            onError={() => setImgError(true)}
            className="w-full h-full object-cover object-center group-hover:scale-103 transition-transform duration-300"
            referrerPolicy="no-referrer"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-4 bg-gradient-to-br from-slate-100 to-slate-200 text-slate-500">
            <span className="text-2xl font-bold font-display text-slate-400 mb-1">
              {product.brand}
            </span>
            <span className="text-xs text-center line-clamp-2 px-2 text-slate-600 font-medium">
              {product.name}
            </span>
          </div>
        )}

        {/* Clean top badges (restrained, max 1) */}
        {product.badge && (
          <div className="absolute top-2.5 left-2.5 bg-[#054A44] text-white text-[10px] font-semibold tracking-wider uppercase px-2 py-0.5 rounded shadow-xs">
            {product.badge}
          </div>
        )}

        {/* Quick View Overlay on hover */}
        <button
          onClick={() => onOpenSpecs(product)}
          className="absolute inset-0 bg-slate-950/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center cursor-pointer"
          title="Ver ficha técnica completa"
        >
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/95 text-slate-900 text-xs font-semibold rounded-lg shadow-sm backdrop-blur-xs">
            <Eye className="w-3.5 h-3.5 text-slate-700" />
            Ficha técnica
          </span>
        </button>
      </div>

      {/* Card Content */}
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div className="space-y-2">
          {/* Metadata: Brand / SKU / Category (Zero-pill text separators) */}
          <div className="flex items-center gap-1.5 text-xs text-slate-500 flex-wrap">
            <span className="font-semibold text-slate-700">{product.brand}</span>
            <span aria-hidden="true" className="text-slate-300">·</span>
            <span className="font-mono text-[11px] text-slate-500">{product.sku}</span>
            <span aria-hidden="true" className="text-slate-300">·</span>
            <span className="text-[11px] text-slate-500 truncate max-w-[120px]">{product.category}</span>
          </div>

          {/* Product Name */}
          <h3
            onClick={() => onOpenSpecs(product)}
            className="text-sm font-semibold text-[#102A27] group-hover:text-[#F7941D] transition-colors line-clamp-2 cursor-pointer leading-snug"
          >
            {product.name}
          </h3>

          {/* Short description */}
          <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
            {product.description}
          </p>
        </div>

        {/* Pricing & Stock Status */}
        <div className="mt-4 pt-3 border-t border-slate-100 space-y-2.5">
          <div className="flex items-baseline justify-between">
            <div>
              <span className="text-[11px] text-slate-400 block">Precio por {product.unit}</span>
              <span className="text-lg font-bold text-slate-900 font-mono tabular-nums tracking-tight">
                {formatCurrency(product.price, product.currency)}
              </span>
            </div>

            {/* Clean Stock Status */}
            <div className="text-right">
              {isOutOfStock ? (
                <span className="text-xs font-medium text-rose-600 flex items-center justify-end gap-1">
                  <AlertTriangle className="w-3 h-3" />
                  Agotado
                </span>
              ) : isLowStock ? (
                <span className="text-xs font-medium text-[#E07E0B] flex items-center justify-end gap-1">
                  <AlertTriangle className="w-3 h-3" />
                  Stock crítico ({product.stock})
                </span>
              ) : (
                <span className="text-xs font-medium text-emerald-600 flex items-center justify-end gap-1">
                  <CheckCircle className="w-3 h-3" />
                  En stock ({product.stock})
                </span>
              )}
            </div>
          </div>

          {/* Action Button: Pedir por WhatsApp (Direct Order - No Cart!) */}
          <div className="flex items-center gap-2 pt-1">
            <button
              onClick={() => onOpenOrder(product)}
              disabled={isOutOfStock}
              className={`w-full py-2 px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                isOutOfStock
                  ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                  : 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-xs'
              }`}
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Pedir por WhatsApp</span>
            </button>
            <button
              onClick={() => onOpenSpecs(product)}
              className="py-2 px-2.5 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-medium transition-colors shrink-0 cursor-pointer"
              title="Ver detalles"
              aria-label="Ver detalles"
            >
              <Eye className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};
