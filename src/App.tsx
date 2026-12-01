import React, { useState, useRef } from 'react';
import { InventoryProvider, useInventory } from './context/InventoryContext';
import { Product } from './types/hardware';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProductCatalog } from './components/ProductCatalog';
import { ProductDetailModal } from './components/ProductDetailModal';
import { WhatsAppOrderModal } from './components/WhatsAppOrderModal';
import { InventoryManager } from './components/InventoryManager';
import { ServicesSection } from './components/ServicesSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { MessageSquare, ArrowRight } from 'lucide-react';
import { buildWhatsAppInquiryUrl } from './utils/whatsapp';

function MainApp() {
  const { settings } = useInventory();
  const [currentTab, setCurrentTab] = useState<'catalog' | 'inventory' | 'contact'>('catalog');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('Todas');

  // Modals state
  const [specsModalProduct, setSpecsModalProduct] = useState<Product | null>(null);
  const [orderModalProduct, setOrderModalProduct] = useState<Product | null>(null);

  const catalogRef = useRef<HTMLDivElement>(null);

  const handleScrollToCatalog = () => {
    setCurrentTab('catalog');
    setTimeout(() => {
      catalogRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, 50);
  };

  const handleOpenSpecs = (product: Product) => {
    setSpecsModalProduct(product);
  };

  const handleOpenOrder = (product: Product) => {
    setOrderModalProduct(product);
  };

  const floatingWhatsAppUrl = buildWhatsAppInquiryUrl(
    settings,
    '¡Hola! Me gustaría hacer una consulta sobre herramientas y materiales de ferretería.'
  );

  return (
    <div className="min-h-screen bg-[#F6F9F8] text-[#102A27] flex flex-col font-sans selection:bg-[#F7941D] selection:text-white">
      {/* 3-Zone Top Navigation */}
      <Navbar
        currentTab={currentTab}
        onSelectTab={(tab) => {
          setCurrentTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onSelectCategory={(category) => {
          setSelectedCategory(category);
          handleScrollToCatalog();
        }}
      />

      {/* Main View Router */}
      <main className="flex-1">
        {currentTab === 'catalog' && (
          <div>
            {/* Hero Banner with live search */}
            <Hero
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              onSelectCategory={(cat) => {
                setSelectedCategory(cat);
                handleScrollToCatalog();
              }}
              onScrollToCatalog={handleScrollToCatalog}
            />

            {/* Catalog Section */}
            <div ref={catalogRef}>
              <ProductCatalog
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                selectedCategory={selectedCategory}
                onSelectCategory={setSelectedCategory}
                onOpenSpecs={handleOpenSpecs}
                onOpenOrder={handleOpenOrder}
              />
            </div>

            {/* Services for Contractors and Works */}
            <ServicesSection />

            {/* Contact & Store Location Info */}
            <ContactSection />
          </div>
        )}

        {currentTab === 'inventory' && (
          <div>
            <InventoryManager />
          </div>
        )}

        {currentTab === 'contact' && (
          <div>
            <ContactSection />
            <ServicesSection />
          </div>
        )}
      </main>

      {/* Footer */}
      <Footer onSelectTab={(tab) => setCurrentTab(tab)} />

      {/* Product Detail Specifications Modal */}
      {specsModalProduct && (
        <ProductDetailModal
          product={specsModalProduct}
          onClose={() => setSpecsModalProduct(null)}
          onOpenOrder={(prod) => {
            setSpecsModalProduct(null);
            setOrderModalProduct(prod);
          }}
        />
      )}

      {/* WhatsApp Order Modal (No shopping cart, direct order dispatch) */}
      {orderModalProduct && (
        <WhatsAppOrderModal
          product={orderModalProduct}
          onClose={() => setOrderModalProduct(null)}
        />
      )}

      {/* Floating WhatsApp Quick Action Button */}
      <aside aria-label="Contacto rápido" className="fixed bottom-5 right-5 z-40">
        <a
          href={floatingWhatsAppUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs py-3 px-4 rounded-full shadow-xl hover:shadow-2xl transition-all duration-200 transform hover:-translate-y-0.5 group cursor-pointer border border-emerald-400/30"
          title="Consultar por WhatsApp con un ferretero"
        >
          <div className="relative">
            <MessageSquare className="w-5 h-5 fill-white" />
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-[#F7941D] rounded-full border-2 border-emerald-600 animate-ping" />
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-[#F7941D] rounded-full border-2 border-emerald-600" />
          </div>
          <span className="hidden sm:inline font-semibold">¿Dudas? Pedir por WhatsApp</span>
        </a>
      </aside>
    </div>
  );
}

export default function App() {
  return (
    <InventoryProvider>
      <MainApp />
    </InventoryProvider>
  );
}
