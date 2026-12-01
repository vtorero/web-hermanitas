import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, StoreSettings } from '../types/hardware';
import { INITIAL_PRODUCTS, INITIAL_STORE_SETTINGS } from '../data/initialCatalog';

interface InventoryContextType {
  products: Product[];
  settings: StoreSettings;
  addProduct: (product: Omit<Product, 'id'>) => void;
  updateProduct: (id: string, updates: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  quickAdjustStock: (id: string, delta: number) => void;
  updateSettings: (updates: Partial<StoreSettings>) => void;
  resetDefaults: () => void;
  exportCatalogJSON: () => void;
  importCatalogJSON: (jsonString: string) => { success: boolean; message: string };
  exportCatalogCSV: () => void;
  stats: {
    totalProducts: number;
    totalUnits: number;
    lowStockCount: number;
    outOfStockCount: number;
    totalValuation: number;
  };
}

const STORAGE_KEY_PRODUCTS = 'lashermanitas_ferreteria_products_v2';
const STORAGE_KEY_SETTINGS = 'lashermanitas_ferreteria_settings_v2';

const InventoryContext = createContext<InventoryContextType | undefined>(undefined);

export const InventoryProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_PRODUCTS);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch (e) {
      console.error('Error reading products from localStorage', e);
    }
    return INITIAL_PRODUCTS;
  });

  const [settings, setSettings] = useState<StoreSettings>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_SETTINGS);
      if (saved) {
        return { ...INITIAL_STORE_SETTINGS, ...JSON.parse(saved) };
      }
    } catch (e) {
      console.error('Error reading settings from localStorage', e);
    }
    return INITIAL_STORE_SETTINGS;
  });

  // Save changes to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_PRODUCTS, JSON.stringify(products));
    } catch (e) {
      console.error('Failed to save products', e);
    }
  }, [products]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_SETTINGS, JSON.stringify(settings));
    } catch (e) {
      console.error('Failed to save settings', e);
    }
  }, [settings]);

  const addProduct = (newProdData: Omit<Product, 'id'>) => {
    const newId = `prod-${Date.now().toString(36)}`;
    const newProduct: Product = {
      ...newProdData,
      id: newId,
      lastUpdated: new Date().toISOString(),
    };
    setProducts((prev) => [newProduct, ...prev]);
  };

  const updateProduct = (id: string, updates: Partial<Product>) => {
    setProducts((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, ...updates, lastUpdated: new Date().toISOString() }
          : item
      )
    );
  };

  const deleteProduct = (id: string) => {
    setProducts((prev) => prev.filter((item) => item.id !== id));
  };

  const quickAdjustStock = (id: string, delta: number) => {
    setProducts((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          const newStock = Math.max(0, item.stock + delta);
          return {
            ...item,
            stock: newStock,
            lastUpdated: new Date().toISOString(),
          };
        }
        return item;
      })
    );
  };

  const updateSettings = (updates: Partial<StoreSettings>) => {
    setSettings((prev) => ({ ...prev, ...updates }));
  };

  const resetDefaults = () => {
    setProducts(INITIAL_PRODUCTS);
    setSettings(INITIAL_STORE_SETTINGS);
    try {
      localStorage.removeItem(STORAGE_KEY_PRODUCTS);
      localStorage.removeItem(STORAGE_KEY_SETTINGS);
    } catch (e) {
      console.error(e);
    }
  };

  const exportCatalogJSON = () => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(products, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `inventario_${settings.storeName.replace(/\s+/g, '_').toLowerCase()}_${new Date().toISOString().slice(0, 10)}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const importCatalogJSON = (jsonString: string): { success: boolean; message: string } => {
    try {
      const parsed = JSON.parse(jsonString);
      if (!Array.isArray(parsed)) {
        return { success: false, message: 'El archivo JSON debe contener una lista de productos.' };
      }
      // Basic validation
      const validProducts: Product[] = parsed.map((item, index) => ({
        id: item.id || `prod-imp-${Date.now()}-${index}`,
        name: item.name || 'Producto sin nombre',
        sku: item.sku || `SKU-${index + 100}`,
        category: item.category || 'Herramientas Eléctricas',
        brand: item.brand || 'Genérico',
        price: Number(item.price) || 0,
        currency: item.currency || '$',
        unit: item.unit || 'unid.',
        stock: Number(item.stock) || 0,
        minStockAlert: Number(item.minStockAlert) || 3,
        description: item.description || '',
        features: Array.isArray(item.features) ? item.features : [],
        specs: typeof item.specs === 'object' && item.specs !== null ? item.specs : {},
        image: item.image || '/src/assets/images/prod_taladro_percutor_1794414555370.jpg',
        featured: Boolean(item.featured),
        badge: item.badge || undefined,
        lastUpdated: new Date().toISOString(),
      }));

      setProducts(validProducts);
      return { success: true, message: `Se importaron ${validProducts.length} productos con éxito.` };
    } catch (err: unknown) {
      const errorMsg = err instanceof Error ? err.message : 'Error desconocido';
      return { success: false, message: `Error al procesar el archivo: ${errorMsg}` };
    }
  };

  const exportCatalogCSV = () => {
    const headers = ['ID', 'Nombre', 'SKU', 'Categoría', 'Marca', 'Precio', 'Unidad', 'Stock', 'Alerta Mínima'];
    const rows = products.map((p) => [
      `"${p.id}"`,
      `"${p.name.replace(/"/g, '""')}"`,
      `"${p.sku}"`,
      `"${p.category}"`,
      `"${p.brand}"`,
      p.price,
      `"${p.unit}"`,
      p.stock,
      p.minStockAlert,
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,\uFEFF' + [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', encodeURI(csvContent));
    downloadAnchor.setAttribute('download', `inventario_ferreteria_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const stats = {
    totalProducts: products.length,
    totalUnits: products.reduce((sum, p) => sum + p.stock, 0),
    lowStockCount: products.filter((p) => p.stock > 0 && p.stock <= p.minStockAlert).length,
    outOfStockCount: products.filter((p) => p.stock === 0).length,
    totalValuation: products.reduce((sum, p) => sum + p.stock * p.price, 0),
  };

  return (
    <InventoryContext.Provider
      value={{
        products,
        settings,
        addProduct,
        updateProduct,
        deleteProduct,
        quickAdjustStock,
        updateSettings,
        resetDefaults,
        exportCatalogJSON,
        importCatalogJSON,
        exportCatalogCSV,
        stats,
      }}
    >
      {children}
    </InventoryContext.Provider>
  );
};

export const useInventory = () => {
  const context = useContext(InventoryContext);
  if (!context) {
    throw new Error('useInventory must be used within an InventoryProvider');
  }
  return context;
};
