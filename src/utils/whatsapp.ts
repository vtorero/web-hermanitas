import { Product, StoreSettings } from '../types/hardware';

export interface WhatsAppOrderPayload {
  product: Product;
  quantity: number;
  customerName?: string;
  phone?: string;
  deliveryMethod: 'retiro' | 'despacho';
  destinationAddress?: string;
  needInvoice?: boolean;
  companyTaxId?: string;
  notes?: string;
}

export function formatCurrency(amount: number, symbol: string = '$'): string {
  return `${symbol} ${amount.toLocaleString('es-AR')}`;
}

/**
 * Builds the pre-formatted WhatsApp message and returns the full wa.me URL
 */
export function buildWhatsAppOrderUrl(
  settings: StoreSettings,
  order: WhatsAppOrderPayload
): string {
  const cleanPhone = settings.whatsappNumber.replace(/[^0-9]/g, '');
  const subtotal = order.product.price * order.quantity;
  const deliveryText =
    order.deliveryMethod === 'despacho'
      ? `🚚 Despacho a obra/domicilio${order.destinationAddress ? ` (Dirección: ${order.destinationAddress})` : ''}`
      : '🏬 Retiro en local / mostrador';

  const lines: string[] = [
    `*¡Hola ${settings.storeName}!* Quisiera realizar el siguiente pedido:`,
    '',
    `📌 *Producto:* ${order.product.name}`,
    `🏷️ *Marca:* ${order.product.brand} | *Código/SKU:* ${order.product.sku}`,
    `📦 *Cantidad:* ${order.quantity} ${order.product.unit}`,
    `💰 *Precio unitario:* ${formatCurrency(order.product.price, settings.currencySymbol)}`,
    `💵 *Subtotal estimado:* ${formatCurrency(subtotal, settings.currencySymbol)}`,
    '',
    `📍 *Modalidad:* ${deliveryText}`,
  ];

  if (order.customerName && order.customerName.trim()) {
    lines.push(`👤 *Cliente:* ${order.customerName.trim()}`);
  }

  if (order.phone && order.phone.trim()) {
    lines.push(`📞 *Teléfono de contacto:* ${order.phone.trim()}`);
  }

  if (order.needInvoice) {
    lines.push(
      `📑 *Requiere Factura comercial:* Sí${order.companyTaxId ? ` (RUT/CUIT: ${order.companyTaxId})` : ''}`
    );
  }

  if (order.notes && order.notes.trim()) {
    lines.push(`💬 *Consulta/Comentarios:* ${order.notes.trim()}`);
  }

  lines.push('');
  lines.push('¿Me confirman disponibilidad y tiempo de entrega? ¡Muchas gracias!');

  const messageText = lines.join('\n');
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(messageText)}`;
}

/**
 * Builds a general inquiry WhatsApp URL
 */
export function buildWhatsAppInquiryUrl(
  settings: StoreSettings,
  topic: string = 'Consulta general sobre catálogo o cotización'
): string {
  const cleanPhone = settings.whatsappNumber.replace(/[^0-9]/g, '');
  const text = `¡Hola ${settings.storeName}! Me comunico desde su sitio web. Quisiera realizar una consulta sobre: *${topic}*. ¿Podrían brindarme asesoría?`;
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(text)}`;
}
