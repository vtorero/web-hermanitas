import React, { useState, useMemo } from 'react';
import { Product, ProductCategory } from '../types/hardware';
import { useInventory } from '../context/InventoryContext';
import { ProductCard } from './ProductCard';
import { Search, SlidersHorizontal, Check, RefreshCw } from 'lucide-react';

interface ProductCatalogProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  selectedCategory: string;
  onSelectCategory: (cat: string) => void;
  onOpenSpecs: (product: Product) => void;
  onOpenOrder: (product: Product) => void;
}

const CATEGORIES: ProductCategory[] = [
  'Todas',
  'Herramientas Eléctricas',
  'Herramientas Manuales',
  'Construcción y Fijaciones',
  'Plomería y Fontanería',
  'Electricidad e Iluminación',
  'Pinturas y Acabados',
  'Seguridad Industrial (EPP)',
  'Jardinería y Bombas',
];

export const ProductCatalog: React.FC<ProductCatalogProps> = ({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onSelectCategory,
  onOpenSpecs,
  onOpenOrder,
}) => {
  const { products } = useInventory();
  const [selectedBrand, setSelectedBrand] = useState<string>('todas');
  const [onlyInStock, setOnlyInStock] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'name-asc'>('featured');

  // Extract unique brands for brand filter
  const brands = useMemo(() => {
    const set = new Set<string>();
    products.forEach((p) => {
      if (p.brand) set.add(p.brand);
    });
    return Array.from(set).sort();
  }, [products]);

  // Filtered & sorted products
  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        // Category filter
        if (selectedCategory !== 'Todas' && p.category !== selectedCategory) {
          return false;
        }
        // Brand filter
        if (selectedBrand !== 'todas' && p.brand !== selectedBrand) {
          return false;
        }
        // Stock filter
        if (onlyInStock && p.stock <= 0) {
          return false;
        }
        // Search query
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          const matchName = p.name.toLowerCase().includes(q);
          const matchSku = p.sku.toLowerCase().includes(q);
          const matchBrand = p.brand.toLowerCase().includes(q);
          const matchDesc = p.description.toLowerCase().includes(q);
          if (!matchName && !matchSku && !matchBrand && !matchDesc) {
            return false;
          }
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') return a.price - b.price;
        if (sortBy === 'price-desc') return b.price - a.price;
        if (sortBy === 'name-asc') return a.name.localeCompare(b.name);
        // Default: featured first, then name
        if (a.featured && !b.featured) return -1;
        if (!a.featured && b.featured) return 1;
        return a.name.localeCompare(b.name);
      });
  }, [products, selectedCategory, selectedBrand, onlyInStock, searchQuery, sortBy]);

  const handleResetFilters = () => {
    onSearchChange('');
    onSelectCategory('Todas');
    setSelectedBrand('todas');
    setOnlyInStock(false);
    setSortBy('featured');
  };

  return (
    <section id="catalogo" className="py-12 bg-[#F6F9F8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-[#F7941D] uppercase tracking-wider mb-1">
              <span>Catálogo Técnico Ferretero</span>
              <span>·</span>
              <span>Venta Mayorista y Minorista</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#054A44] font-display">
              Catálogo de Productos
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-xl">
              Explora nuestra selección para obra e industria. Haz clic en "Pedir por WhatsApp" en cualquier producto para consultar o encargar.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <span className="text-xs text-slate-500 font-medium font-mono tabular-nums">
              Mostrando {filteredProducts.length} de {products.length} productos
            </span>
          </div>
        </div>

        {/* Category Horizontal Filter Bar (Interactive Segmented Buttons) */}
        <div className="mb-6 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0">
          <div className="flex items-center gap-1.5 p-1 bg-white rounded-xl border border-slate-200/90 shadow-2xs min-w-max">
            {CATEGORIES.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => onSelectCategory(cat)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-[#054A44] text-white shadow-xs'
                      : 'text-slate-600 hover:text-[#054A44] hover:bg-[#EDF5F4]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Second Filter Bar: Search, Brand, In-Stock & Sort */}
        <div className="bg-white rounded-xl border border-slate-200/90 p-3.5 mb-8 shadow-2xs flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 text-xs">
          {/* Quick Search */}
          <div className="relative flex-1 min-w-[200px]">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Filtrar por nombre, marca o SKU..."
              className="w-full pl-9 pr-3 py-2 bg-[#F6F9F8] border border-[#DCE6E4] rounded-lg focus:outline-none focus:ring-1 focus:ring-[#054A44]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {/* Brand Filter */}
            <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-200 px-2.5 py-1.5 rounded-lg">
              <span className="text-slate-500 font-medium">Marca:</span>
              <select
                value={selectedBrand}
                onChange={(e) => setSelectedBrand(e.target.value)}
                className="bg-transparent font-semibold text-slate-800 focus:outline-none cursor-pointer"
              >
                <option value="todas">Todas las marcas</option>
                {brands.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            </div>

            {/* In-Stock Toggle */}
            <button
              onClick={() => setOnlyInStock(!onlyInStock)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border font-medium transition-colors cursor-pointer ${
                onlyInStock
                  ? 'bg-emerald-50 text-emerald-800 border-emerald-300 font-semibold'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              <div
                className={`w-3.5 h-3.5 rounded flex items-center justify-center border ${
                  onlyInStock
                    ? 'bg-emerald-600 border-emerald-600 text-white'
                    : 'border-slate-300 bg-white'
                }`}
              >
                {onlyInStock && <Check className="w-2.5 h-2.5 stroke-[3]" />}
              </div>
              <span>Solo disponibles</span>
            </button>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-200 px-2.5 py-1.5 rounded-lg">
              <SlidersHorizontal className="w-3.5 h-3.5 text-slate-400" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="bg-transparent font-semibold text-slate-800 focus:outline-none cursor-pointer"
              >
                <option value="featured">Destacados</option>
                <option value="price-asc">Precio: Menor a Mayor</option>
                <option value="price-desc">Precio: Mayor a Menor</option>
                <option value="name-asc">Nombre: A - Z</option>
              </select>
            </div>

            {/* Reset Button */}
            {(searchQuery || selectedCategory !== 'Todas' || selectedBrand !== 'todas' || onlyInStock) && (
              <button
                onClick={handleResetFilters}
                className="p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
                title="Limpiar filtros"
              >
                <RefreshCw className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Product Cards Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onOpenSpecs={onOpenSpecs}
                onOpenOrder={onOpenOrder}
              />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-xl border border-slate-200 p-12 text-center max-w-md mx-auto my-8">
            <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center mx-auto text-slate-400 mb-3">
              <Search className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-slate-900">
              No encontramos productos que coincidan
            </h3>
            <p className="text-xs text-slate-500 mt-1 mb-5">
              Prueba modificando los términos de búsqueda o quitando los filtros de categoría y marca.
            </p>
            <button
              onClick={handleResetFilters}
              className="px-4 py-2 bg-[#054A44] text-white text-xs font-semibold rounded-lg hover:bg-[#03312D] transition-colors cursor-pointer"
            >
              Restablecer todos los filtros
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
