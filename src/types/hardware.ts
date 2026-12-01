export type ProductCategory =
  | 'Todas'
  | 'Herramientas Eléctricas'
  | 'Herramientas Manuales'
  | 'Construcción y Fijaciones'
  | 'Plomería y Fontanería'
  | 'Electricidad e Iluminación'
  | 'Pinturas y Acabados'
  | 'Seguridad Industrial (EPP)'
  | 'Jardinería y Bombas';

export interface Product {
  id: string;
  name: string;
  sku: string;
  category: ProductCategory;
  brand: string;
  price: number;
  currency: string;
  unit: string;
  stock: number;
  minStockAlert: number;
  description: string;
  features: string[];
  specs: Record<string, string>;
  image: string;
  featured?: boolean;
  badge?: string;
  lastUpdated?: string;
}

export interface StoreSettings {
  storeName: string;
  tagline: string;
  whatsappNumber: string; // e.g. "5491145678901"
  phone: string;
  email: string;
  address: string;
  zone: string;
  scheduleWeekday: string;
  scheduleSaturday: string;
  currencySymbol: string;
  deliveryMinAmount?: number;
  noticeBanner?: string;
}

export interface OrderInquiry {
  productId: string;
  productName: string;
  sku: string;
  quantity: number;
  customerName: string;
  phone: string;
  deliveryMethod: 'retiro' | 'despacho';
  destinationAddress?: string;
  companyName?: string;
  needInvoice: boolean;
  notes?: string;
}
