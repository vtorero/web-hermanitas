import React, { useState, useMemo } from 'react';
import { Product, ProductCategory, StoreSettings } from '../types/hardware';
import { useInventory } from '../context/InventoryContext';
import { formatCurrency } from '../utils/whatsapp';
import {
  Package,
  Plus,
  Search,
  AlertTriangle,
  CheckCircle,
  Download,
  Upload,
  RotateCcw,
  Edit2,
  Trash2,
  Settings,
  X,
  PlusCircle,
  MinusCircle,
  FileSpreadsheet,
  Layers,
  ArrowUpDown
} from 'lucide-react';

const CATEGORIES: ProductCategory[] = [
  'Herramientas Eléctricas',
  'Herramientas Manuales',
  'Construcción y Fijaciones',
  'Plomería y Fontanería',
  'Electricidad e Iluminación',
  'Pinturas y Acabados',
  'Seguridad Industrial (EPP)',
  'Jardinería y Bombas',
];

const PRESET_IMAGES = [
  { label: 'Taladro Percutor Inalámbrico', url: '/src/assets/images/prod_taladro_percutor_1794414555370.jpg' },
  { label: 'Amoladora Angular de Banco', url: '/src/assets/images/prod_amoladora_disco_1794414556665.jpg' },
  { label: 'Maletín de Herramientas Cr-V', url: '/src/assets/images/prod_caja_herramientas_1794414557121.jpg' },
  { label: 'Seguridad Industrial EPP', url: '/src/assets/images/prod_epp_seguridad_1794414557477.jpg' },
  { label: 'Local Comercial / Suministros', url: '/src/assets/images/hero_ferreteria_store_1794414557184.jpg' },
];

export const InventoryManager: React.FC = () => {
  const {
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
  } = useInventory();

  // Search & Filter state
  const [filterCategory, setFilterCategory] = useState<string>('todas');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [filterLowStockOnly, setFilterLowStockOnly] = useState<boolean>(false);

  // Modals state
  const [showAddModal, setShowAddModal] = useState<boolean>(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [showSettingsModal, setShowSettingsModal] = useState<boolean>(false);
  const [feedbackMsg, setFeedbackMsg] = useState<{ text: string; type: 'success' | 'error' } | null>(null);

  // Form state for new / edited product
  const [formData, setFormData] = useState({
    name: '',
    sku: '',
    category: 'Herramientas Eléctricas' as ProductCategory,
    brand: '',
    price: 0,
    unit: 'unid.',
    stock: 10,
    minStockAlert: 3,
    description: '',
    featuresText: '',
    image: PRESET_IMAGES[0].url,
    badge: '',
    featured: false,
  });

  // Settings form state
  const [settingsForm, setSettingsForm] = useState<StoreSettings>(settings);

  // Filtered list for the inventory table
  const filteredInventory = useMemo(() => {
    return products.filter((p) => {
      if (filterCategory !== 'todas' && p.category !== filterCategory) return false;
      if (filterLowStockOnly && p.stock > p.minStockAlert) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchName = p.name.toLowerCase().includes(q);
        const matchSku = p.sku.toLowerCase().includes(q);
        const matchBrand = p.brand.toLowerCase().includes(q);
        if (!matchName && !matchSku && !matchBrand) return false;
      }
      return true;
    });
  }, [products, filterCategory, filterLowStockOnly, searchQuery]);

  const handleOpenAdd = () => {
    setFormData({
      name: '',
      sku: `FER-${Math.floor(100 + Math.random() * 900)}`,
      category: 'Herramientas Eléctricas',
      brand: '',
      price: 25000,
      unit: 'unid.',
      stock: 12,
      minStockAlert: 3,
      description: '',
      featuresText: 'Garantía oficial\nEntrega inmediata\nCumple normas técnicas',
      image: PRESET_IMAGES[0].url,
      badge: '',
      featured: false,
    });
    setShowAddModal(true);
  };

  const handleOpenEdit = (p: Product) => {
    setEditingProduct(p);
    setFormData({
      name: p.name,
      sku: p.sku,
      category: p.category,
      brand: p.brand,
      price: p.price,
      unit: p.unit,
      stock: p.stock,
      minStockAlert: p.minStockAlert,
      description: p.description,
      featuresText: p.features.join('\n'),
      image: p.image,
      badge: p.badge || '',
      featured: !!p.featured,
    });
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.brand.trim() || !formData.sku.trim()) {
      alert('Por favor completa el nombre, marca y código SKU del producto.');
      return;
    }

    const featuresArray = formData.featuresText
      .split('\n')
      .map((f) => f.trim())
      .filter((f) => f.length > 0);

    if (editingProduct) {
      updateProduct(editingProduct.id, {
        name: formData.name,
        sku: formData.sku,
        category: formData.category,
        brand: formData.brand,
        price: Number(formData.price),
        unit: formData.unit,
        stock: Number(formData.stock),
        minStockAlert: Number(formData.minStockAlert),
        description: formData.description,
        features: featuresArray,
        image: formData.image,
        badge: formData.badge || undefined,
        featured: formData.featured,
      });
      setFeedbackMsg({ text: `Producto "${formData.name}" actualizado correctamente.`, type: 'success' });
      setEditingProduct(null);
    } else {
      addProduct({
        name: formData.name,
        sku: formData.sku,
        category: formData.category,
        brand: formData.brand,
        price: Number(formData.price),
        currency: settings.currencySymbol,
        unit: formData.unit,
        stock: Number(formData.stock),
        minStockAlert: Number(formData.minStockAlert),
        description: formData.description,
        features: featuresArray,
        specs: {
          'Marca': formData.brand,
          'Unidad': formData.unit,
          'Garantía': `Oficial ${settings.storeName}`
        },
        image: formData.image,
        badge: formData.badge || undefined,
        featured: formData.featured,
      });
      setFeedbackMsg({ text: `Nuevo producto "${formData.name}" registrado con éxito.`, type: 'success' });
      setShowAddModal(false);
    }

    setTimeout(() => setFeedbackMsg(null), 4000);
  };

  const handleDelete = (id: string, name: string) => {
    if (window.confirm(`¿Estás seguro de eliminar "${name}" del catálogo? Esta acción no se puede deshacer.`)) {
      deleteProduct(id);
      setFeedbackMsg({ text: `Producto "${name}" eliminado.`, type: 'success' });
      setTimeout(() => setFeedbackMsg(null), 3000);
    }
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      if (content) {
        const res = importCatalogJSON(content);
        if (res.success) {
          setFeedbackMsg({ text: res.message, type: 'success' });
        } else {
          setFeedbackMsg({ text: res.message, type: 'error' });
        }
        setTimeout(() => setFeedbackMsg(null), 4000);
      }
    };
    reader.readAsText(file);
    e.target.value = ''; // Reset input
  };

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings(settingsForm);
    setShowSettingsModal(false);
    setFeedbackMsg({ text: 'Configuración de la ferretería y WhatsApp actualizada.', type: 'success' });
    setTimeout(() => setFeedbackMsg(null), 3000);
  };

  return (
    <div className="py-8 bg-slate-100 min-h-[85vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Top Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-[#DCE6E4] shadow-2xs">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
              <Package className="w-4 h-4 text-[#F7941D]" />
              <span>Panel de Control Ferretero</span>
              <span>·</span>
              <span>Gestión de Inventario en Tiempo Real</span>
            </div>
            <h1 className="text-2xl font-black text-[#054A44] font-display">
              Control de Stock y Catálogo
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Ajusta existencias con 1-clic, añade productos nuevos, exporta para Excel y configura el número de WhatsApp receptor de pedidos.
            </p>
          </div>

          {/* Quick Action Toolbar */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={handleOpenAdd}
              className="px-3.5 py-2 bg-[#F7941D] hover:bg-[#E07E0B] text-white font-bold text-xs rounded-xl shadow-xs flex items-center gap-2 transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Nuevo Producto</span>
            </button>

            <button
              onClick={() => {
                setSettingsForm(settings);
                setShowSettingsModal(true);
              }}
              className="px-3.5 py-2 bg-[#054A44] hover:bg-[#03312D] text-white font-medium text-xs rounded-xl shadow-xs flex items-center gap-2 transition-colors cursor-pointer"
              title="Ajustes de tienda y WhatsApp"
            >
              <Settings className="w-4 h-4" />
              <span>Configuración WhatsApp</span>
            </button>

            <div className="relative inline-block">
              <button
                onClick={exportCatalogCSV}
                className="px-3 py-2 bg-white hover:bg-slate-50 border border-slate-300 text-slate-700 font-medium text-xs rounded-xl flex items-center gap-1.5 transition-colors cursor-pointer"
                title="Descargar Excel / CSV"
              >
                <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-600" />
                <span className="hidden sm:inline">Exportar CSV</span>
              </button>
            </div>

            <label className="px-3 py-2 bg-white hover:bg-slate-50 border border-slate-300 text-slate-700 font-medium text-xs rounded-xl flex items-center gap-1.5 transition-colors cursor-pointer">
              <Upload className="w-3.5 h-3.5 text-slate-600" />
              <span className="hidden sm:inline">Importar JSON</span>
              <input
                type="file"
                accept=".json"
                onChange={handleImportFile}
                className="hidden"
              />
            </label>

            <button
              onClick={exportCatalogJSON}
              className="p-2 bg-white hover:bg-slate-50 border border-slate-300 text-slate-700 text-xs rounded-xl transition-colors cursor-pointer"
              title="Descargar copia de seguridad JSON"
            >
              <Download className="w-3.5 h-3.5" />
            </button>

            <button
              onClick={() => {
                if (window.confirm('¿Deseas restablecer el inventario con los 20 productos de demostración iniciales?')) {
                  resetDefaults();
                  setFeedbackMsg({ text: 'Inventario restablecido a valores iniciales.', type: 'success' });
                  setTimeout(() => setFeedbackMsg(null), 3000);
                }
              }}
              className="p-2 bg-white hover:bg-slate-50 border border-slate-300 text-slate-500 hover:text-slate-800 text-xs rounded-xl transition-colors cursor-pointer"
              title="Restablecer catálogo inicial"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Feedback Alert */}
        {feedbackMsg && (
          <div
            className={`p-3.5 rounded-xl text-xs font-semibold flex items-center justify-between border ${
              feedbackMsg.type === 'success'
                ? 'bg-emerald-50 text-emerald-900 border-emerald-200'
                : 'bg-rose-50 text-rose-900 border-rose-200'
            }`}
          >
            <span>{feedbackMsg.text}</span>
            <button
              onClick={() => setFeedbackMsg(null)}
              className="p-1 hover:opacity-75 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Inventory KPI Cards conforming to math and layout */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
            <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">
              Variedad de Ítems
            </span>
            <div className="mt-1 flex items-baseline justify-between">
              <span className="text-2xl font-bold font-mono text-slate-900 tabular-nums">
                {stats.totalProducts}
              </span>
              <span className="text-xs text-slate-500">productos</span>
            </div>
          </div>

          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
            <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">
              Unidades Físicas
            </span>
            <div className="mt-1 flex items-baseline justify-between">
              <span className="text-2xl font-bold font-mono text-slate-900 tabular-nums">
                {stats.totalUnits}
              </span>
              <span className="text-xs text-slate-500">en depósito</span>
            </div>
          </div>

          <div
            onClick={() => setFilterLowStockOnly(!filterLowStockOnly)}
            className={`p-4 rounded-xl border shadow-2xs cursor-pointer transition-all ${
              filterLowStockOnly
                ? 'bg-amber-500/10 border-amber-500 ring-2 ring-amber-500/30'
                : 'bg-white border-slate-200 hover:border-amber-400'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold text-amber-700 uppercase tracking-wider block">
                Stock Crítico
              </span>
              <AlertTriangle className="w-4 h-4 text-amber-600" />
            </div>
            <div className="mt-1 flex items-baseline justify-between">
              <span className="text-2xl font-bold font-mono text-amber-600 tabular-nums">
                {stats.lowStockCount}
              </span>
              <span className="text-[10px] text-amber-700 font-medium">
                {filterLowStockOnly ? 'Filtro activo' : 'Clic para filtrar'}
              </span>
            </div>
          </div>

          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold text-rose-700 uppercase tracking-wider block">
                Agotados (Stock 0)
              </span>
              <X className="w-4 h-4 text-rose-600" />
            </div>
            <div className="mt-1 flex items-baseline justify-between">
              <span className="text-2xl font-bold font-mono text-rose-600 tabular-nums">
                {stats.outOfStockCount}
              </span>
              <span className="text-xs text-slate-500">requieren pedido</span>
            </div>
          </div>

          <div className="col-span-2 lg:col-span-1 bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
            <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">
              Valorización Estimada
            </span>
            <div className="mt-1">
              <span className="text-xl font-bold font-mono text-emerald-700 tabular-nums block truncate">
                {formatCurrency(stats.totalValuation, settings.currencySymbol)}
              </span>
              <span className="text-[10px] text-slate-500">Costo total inventario</span>
            </div>
          </div>
        </div>

        {/* Filter and search toolbar */}
        <div className="bg-white p-3.5 rounded-xl border border-slate-200 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 text-xs">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar en inventario por nombre, marca o SKU..."
              className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-slate-900"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-200 px-2.5 py-1.5 rounded-lg">
              <Layers className="w-3.5 h-3.5 text-slate-400" />
              <select
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
                className="bg-transparent font-semibold text-slate-800 focus:outline-none cursor-pointer"
              >
                <option value="todas">Todas las categorías</option>
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <button
              onClick={() => setFilterLowStockOnly(!filterLowStockOnly)}
              className={`px-3 py-1.5 rounded-lg border font-medium transition-colors cursor-pointer flex items-center gap-1.5 ${
                filterLowStockOnly
                  ? 'bg-[#F7941D] text-white border-[#E07E0B] font-bold'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              <AlertTriangle className="w-3.5 h-3.5" />
              <span>Ver solo alertas de bajo stock</span>
            </button>
          </div>
        </div>

        {/* Main Inventory Table */}
        <div className="bg-white rounded-2xl border border-[#DCE6E4] shadow-2xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-[#054A44] text-teal-50 text-[11px] uppercase tracking-wider">
                <tr>
                  <th className="py-3 px-4">Producto & Marca</th>
                  <th className="py-3 px-3">Código SKU</th>
                  <th className="py-3 px-3">Categoría</th>
                  <th className="py-3 px-3">Precio Unitario</th>
                  <th className="py-3 px-4 text-center">Ajuste Rápido de Stock</th>
                  <th className="py-3 px-3">Estado Stock</th>
                  <th className="py-3 px-4 text-right">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredInventory.length > 0 ? (
                  filteredInventory.map((prod) => {
                    const isLow = prod.stock > 0 && prod.stock <= prod.minStockAlert;
                    const isOut = prod.stock === 0;

                    return (
                      <tr key={prod.id} className="hover:bg-slate-50/80 transition-colors">
                        {/* Product Info */}
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-3">
                            <img
                              src={prod.image}
                              alt={prod.name}
                              className="w-11 h-11 rounded-lg object-cover bg-slate-100 border border-slate-200 shrink-0"
                              referrerPolicy="no-referrer"
                            />
                            <div className="min-w-0">
                              <span className="font-bold text-slate-900 block truncate max-w-xs">
                                {prod.name}
                              </span>
                              <span className="text-[11px] text-slate-500">
                                {prod.brand} {prod.unit && `· Por ${prod.unit}`}
                              </span>
                            </div>
                          </div>
                        </td>

                        {/* SKU */}
                        <td className="py-3 px-3 font-mono font-semibold text-slate-600">
                          {prod.sku}
                        </td>

                        {/* Category */}
                        <td className="py-3 px-3 text-slate-600">
                          <span className="truncate max-w-[140px] block">
                            {prod.category}
                          </span>
                        </td>

                        {/* Price */}
                        <td className="py-3 px-3 font-mono font-bold text-slate-900 tabular-nums">
                          {formatCurrency(prod.price, prod.currency)}
                        </td>

                        {/* Quick Stock Controls (+ / - buttons and direct input) */}
                        <td className="py-3 px-4">
                          <div className="flex items-center justify-center gap-1.5">
                            <button
                              onClick={() => quickAdjustStock(prod.id, -1)}
                              disabled={prod.stock <= 0}
                              className="p-1 rounded text-slate-600 hover:text-rose-600 hover:bg-rose-50 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
                              title="Restar 1 unidad"
                            >
                              <MinusCircle className="w-4 h-4" />
                            </button>

                            <input
                              type="number"
                              min={0}
                              value={prod.stock}
                              onChange={(e) => {
                                const val = parseInt(e.target.value, 10);
                                if (!isNaN(val)) {
                                  updateProduct(prod.id, { stock: Math.max(0, val) });
                                }
                              }}
                              className="w-14 text-center font-mono font-bold text-xs py-1 border border-slate-300 rounded bg-white focus:outline-none focus:ring-1 focus:ring-slate-900 tabular-nums"
                            />

                            <button
                              onClick={() => quickAdjustStock(prod.id, 1)}
                              className="p-1 rounded text-slate-600 hover:text-emerald-600 hover:bg-emerald-50 cursor-pointer"
                              title="Sumar 1 unidad"
                            >
                              <PlusCircle className="w-4 h-4" />
                            </button>
                          </div>
                        </td>

                        {/* Stock Health Label */}
                        <td className="py-3 px-3">
                          {isOut ? (
                            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-rose-700 bg-rose-50 px-2 py-0.5 rounded border border-rose-200">
                              <AlertTriangle className="w-3 h-3" /> Agotado (0)
                            </span>
                          ) : isLow ? (
                            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-800 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                              <AlertTriangle className="w-3 h-3" /> Crítico ({prod.stock})
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                              <CheckCircle className="w-3 h-3" /> Normal ({prod.stock})
                            </span>
                          )}
                        </td>

                        {/* Actions */}
                        <td className="py-3 px-4 text-right">
                          <div className="flex items-center justify-end gap-1">
                            <button
                              onClick={() => handleOpenEdit(prod)}
                              className="p-1.5 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
                              title="Editar producto"
                            >
                              <Edit2 className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => handleDelete(prod.id, prod.name)}
                              className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
                              title="Eliminar producto"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan={7} className="text-center py-12 text-slate-400">
                      No hay productos que coincidan con los filtros aplicados.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Modal: Add or Edit Product */}
        {(showAddModal || editingProduct) && (
          <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl max-w-2xl w-full shadow-2xl border border-slate-200 overflow-hidden my-8 animate-in fade-in">
              <div className="bg-[#054A44] text-white px-6 py-4 flex items-center justify-between">
                <h3 className="text-sm font-bold font-display">
                  {editingProduct ? 'Editar Producto del Catálogo' : 'Registrar Nuevo Producto'}
                </h3>
                <button
                  onClick={() => {
                    setShowAddModal(false);
                    setEditingProduct(null);
                  }}
                  className="text-slate-400 hover:text-white p-1 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSaveProduct} className="p-6 space-y-4 max-h-[78vh] overflow-y-auto text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="font-semibold text-slate-700 block mb-1">
                      Nombre del producto *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Ej: Taladro Percutor 750W Industrial"
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-slate-900"
                    />
                  </div>

                  <div>
                    <label className="font-semibold text-slate-700 block mb-1">
                      Marca / Fabricante *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.brand}
                      onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                      placeholder="Ej: DeWalt, Stanley, Bosch, Sika..."
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-slate-900"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="font-semibold text-slate-700 block mb-1">
                      Código / SKU *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.sku}
                      onChange={(e) => setFormData({ ...formData, sku: e.target.value })}
                      placeholder="Ej: DCD796-01"
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg font-mono focus:outline-none focus:ring-1 focus:ring-slate-900"
                    />
                  </div>

                  <div>
                    <label className="font-semibold text-slate-700 block mb-1">
                      Categoría *
                    </label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value as ProductCategory })}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-slate-900 cursor-pointer"
                    >
                      {CATEGORIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="font-semibold text-slate-700 block mb-1">
                      Unidad de venta
                    </label>
                    <input
                      type="text"
                      value={formData.unit}
                      onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
                      placeholder="Ej: unid., juego, balde, rollo..."
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-slate-900"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="font-semibold text-slate-700 block mb-1">
                      Precio de venta ({settings.currencySymbol}) *
                    </label>
                    <input
                      type="number"
                      required
                      min={0}
                      step={10}
                      value={formData.price}
                      onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg font-mono tabular-nums focus:outline-none focus:ring-1 focus:ring-slate-900"
                    />
                  </div>

                  <div>
                    <label className="font-semibold text-slate-700 block mb-1">
                      Stock inicial (unid.) *
                    </label>
                    <input
                      type="number"
                      required
                      min={0}
                      value={formData.stock}
                      onChange={(e) => setFormData({ ...formData, stock: Number(e.target.value) })}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg font-mono tabular-nums focus:outline-none focus:ring-1 focus:ring-slate-900"
                    />
                  </div>

                  <div>
                    <label className="font-semibold text-slate-700 block mb-1">
                      Alerta stock mínimo
                    </label>
                    <input
                      type="number"
                      min={0}
                      value={formData.minStockAlert}
                      onChange={(e) => setFormData({ ...formData, minStockAlert: Number(e.target.value) })}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg font-mono tabular-nums focus:outline-none focus:ring-1 focus:ring-slate-900"
                    />
                  </div>
                </div>

                {/* Preset image selector */}
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">
                    Fotografía del Producto
                  </label>
                  <div className="grid grid-cols-5 gap-2 mb-2">
                    {PRESET_IMAGES.map((imgItem) => (
                      <button
                        type="button"
                        key={imgItem.url}
                        onClick={() => setFormData({ ...formData, image: imgItem.url })}
                        className={`aspect-square rounded-lg overflow-hidden border-2 transition-all cursor-pointer relative ${
                          formData.image === imgItem.url
                            ? 'border-amber-500 ring-2 ring-amber-500/30'
                            : 'border-slate-200 hover:border-slate-400'
                        }`}
                      >
                        <img
                          src={imgItem.url}
                          alt={imgItem.label}
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </button>
                    ))}
                  </div>
                  <input
                    type="text"
                    value={formData.image}
                    onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                    placeholder="O ingresa una URL de imagen..."
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-slate-900 text-[11px]"
                  />
                </div>

                <div>
                  <label className="font-semibold text-slate-700 block mb-1">
                    Descripción comercial
                  </label>
                  <textarea
                    rows={2}
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Descripción técnica y aplicaciones del producto..."
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-slate-900"
                  />
                </div>

                <div>
                  <label className="font-semibold text-slate-700 block mb-1">
                    Puntos clave (uno por línea)
                  </label>
                  <textarea
                    rows={3}
                    value={formData.featuresText}
                    onChange={(e) => setFormData({ ...formData, featuresText: e.target.value })}
                    placeholder="Un beneficio por línea..."
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-slate-900"
                  />
                </div>

                <div className="flex items-center gap-6 pt-2">
                  <label className="flex items-center gap-2 cursor-pointer font-medium text-slate-700">
                    <input
                      type="checkbox"
                      checked={formData.featured}
                      onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                      className="rounded text-amber-500 focus:ring-amber-500"
                    />
                    <span>Destacar en portada</span>
                  </label>

                  <div className="flex-1 flex items-center gap-2">
                    <span className="font-semibold text-slate-700">Etiqueta opcional:</span>
                    <input
                      type="text"
                      value={formData.badge}
                      onChange={(e) => setFormData({ ...formData, badge: e.target.value })}
                      placeholder="Ej: Uso Industrial, Oferta, Nuevo..."
                      className="flex-1 px-3 py-1.5 border border-slate-300 rounded-lg text-xs"
                    />
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-200 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setShowAddModal(false);
                      setEditingProduct(null);
                    }}
                    className="px-4 py-2 font-semibold text-slate-600 hover:bg-slate-100 rounded-lg cursor-pointer"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-[#F7941D] hover:bg-[#E07E0B] text-white font-bold rounded-lg shadow-sm cursor-pointer"
                  >
                    {editingProduct ? 'Guardar Cambios' : 'Registrar Producto'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Modal: Store & WhatsApp Settings */}
        {showSettingsModal && (
          <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl max-w-lg w-full shadow-2xl border border-slate-200 overflow-hidden my-8 animate-in fade-in">
              <div className="bg-[#054A44] text-white px-6 py-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Settings className="w-5 h-5 text-[#F7941D]" />
                  <h3 className="text-sm font-bold font-display">
                    Configuración de WhatsApp y Datos del Local
                  </h3>
                </div>
                <button
                  onClick={() => setShowSettingsModal(false)}
                  className="text-slate-400 hover:text-white p-1 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSaveSettings} className="p-6 space-y-4 text-xs">
                <div className="p-3 bg-amber-50 rounded-xl border border-amber-200 text-amber-900">
                  <span className="font-bold block mb-0.5">Número receptor de pedidos</span>
                  Los pedidos generados por los clientes en la web se enviarán automáticamente a este número de WhatsApp con el producto, código y cantidades.
                </div>

                <div>
                  <label className="font-semibold text-slate-700 block mb-1">
                    Número de WhatsApp (con código de país) *
                  </label>
                  <input
                    type="text"
                    required
                    value={settingsForm.whatsappNumber}
                    onChange={(e) => setSettingsForm({ ...settingsForm, whatsappNumber: e.target.value })}
                    placeholder="Ej: 5491145678901 (sin signos + ni guiones)"
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg font-mono focus:outline-none focus:ring-1 focus:ring-slate-900"
                  />
                  <span className="text-[11px] text-slate-400 mt-0.5 block">
                    Formato internacional: Código de país + código de área + número.
                  </span>
                </div>

                <div>
                  <label className="font-semibold text-slate-700 block mb-1">
                    Nombre comercial de la ferretería *
                  </label>
                  <input
                    type="text"
                    required
                    value={settingsForm.storeName}
                    onChange={(e) => setSettingsForm({ ...settingsForm, storeName: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-slate-900"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="font-semibold text-slate-700 block mb-1">
                      Teléfono fijo de mostrador
                    </label>
                    <input
                      type="text"
                      value={settingsForm.phone}
                      onChange={(e) => setSettingsForm({ ...settingsForm, phone: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="font-semibold text-slate-700 block mb-1">
                      Correo de ventas / cotizaciones
                    </label>
                    <input
                      type="email"
                      value={settingsForm.email}
                      onChange={(e) => setSettingsForm({ ...settingsForm, email: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                    />
                  </div>
                </div>

                <div>
                  <label className="font-semibold text-slate-700 block mb-1">
                    Dirección física del local
                  </label>
                  <input
                    type="text"
                    value={settingsForm.address}
                    onChange={(e) => setSettingsForm({ ...settingsForm, address: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="font-semibold text-slate-700 block mb-1">
                      Horario Lunes a Viernes
                    </label>
                    <input
                      type="text"
                      value={settingsForm.scheduleWeekday}
                      onChange={(e) => setSettingsForm({ ...settingsForm, scheduleWeekday: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="font-semibold text-slate-700 block mb-1">
                      Horario Sábados
                    </label>
                    <input
                      type="text"
                      value={settingsForm.scheduleSaturday}
                      onChange={(e) => setSettingsForm({ ...settingsForm, scheduleSaturday: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                    />
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-200 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setShowSettingsModal(false)}
                    className="px-4 py-2 font-semibold text-slate-600 hover:bg-slate-100 rounded-lg cursor-pointer"
                  >
                    Cerrar
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-[#054A44] hover:bg-[#03312D] text-white font-bold rounded-lg shadow-sm cursor-pointer"
                  >
                    Guardar Configuración
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
