import { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router';
import { motion, AnimatePresence } from 'motion/react';
import { Search, SlidersHorizontal, X, ChevronDown, Grid3X3, List, Star, Filter } from 'lucide-react';
import { ProductCard } from '../ui/ProductCard';
import { QuickViewModal } from '../ui/QuickViewModal';
import { getProducts, CATEGORIES, type Product } from '../data/mockData';

const SORT_OPTIONS = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-low', label: 'Price: Low to High' },
  { value: 'price-high', label: 'Price: High to Low' },
  { value: 'rating', label: 'Highest Rated' },
  { value: 'newest', label: 'Newest First' },
  { value: 'discount', label: 'Best Discount' },
];

export function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [allProducts] = useState<Product[]>(() => getProducts());
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [gridView, setGridView] = useState<'grid' | 'list'>('grid');
  const [visibleCount, setVisibleCount] = useState(12);
  const [loading, setLoading] = useState(true);

  const searchQuery = searchParams.get('q') || '';
  const categoryFilter = searchParams.get('category') || '';
  const filterType = searchParams.get('filter') || '';

  const [filters, setFilters] = useState({
    search: searchQuery,
    categories: categoryFilter ? [categoryFilter] : [] as string[],
    priceRange: [0, 3000] as [number, number],
    minRating: 0,
    brands: [] as string[],
    tags: [] as string[],
  });
  const [sort, setSort] = useState('featured');

  useEffect(() => {
    setTimeout(() => setLoading(false), 600);
  }, []);

  useEffect(() => {
    if (searchQuery) setFilters(f => ({ ...f, search: searchQuery }));
  }, [searchQuery]);

  const allBrands = useMemo(() => [...new Set(allProducts.map(p => p.brand))], [allProducts]);
  const allCategories = useMemo(() => [...new Set(allProducts.map(p => p.category))], [allProducts]);

  const filteredProducts = useMemo(() => {
    let result = [...allProducts];

    if (filterType === 'featured') result = result.filter(p => p.isFeatured);
    else if (filterType === 'trending') result = result.filter(p => p.isTrending);
    else if (filterType === 'bestseller') result = result.filter(p => p.isBestSeller);
    else if (filterType === 'new') result = result.filter(p => p.isNew);

    if (filters.search) {
      const q = filters.search.toLowerCase();
      result = result.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.tags.some(t => t.toLowerCase().includes(q))
      );
    }

    if (filters.categories.length > 0) {
      result = result.filter(p => filters.categories.includes(p.category));
    }

    result = result.filter(p => p.price >= filters.priceRange[0] && p.price <= filters.priceRange[1]);

    if (filters.minRating > 0) result = result.filter(p => p.rating >= filters.minRating);

    if (filters.brands.length > 0) result = result.filter(p => filters.brands.includes(p.brand));

    switch (sort) {
      case 'price-low': result.sort((a, b) => a.price - b.price); break;
      case 'price-high': result.sort((a, b) => b.price - a.price); break;
      case 'rating': result.sort((a, b) => b.rating - a.rating); break;
      case 'discount': result.sort((a, b) => b.discount - a.discount); break;
      case 'newest': result.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0)); break;
    }

    return result;
  }, [allProducts, filters, sort, filterType]);

  const toggleCategory = (cat: string) => {
    setFilters(f => ({
      ...f,
      categories: f.categories.includes(cat) ? f.categories.filter(c => c !== cat) : [...f.categories, cat],
    }));
  };

  const toggleBrand = (brand: string) => {
    setFilters(f => ({
      ...f,
      brands: f.brands.includes(brand) ? f.brands.filter(b => b !== brand) : [...f.brands, brand],
    }));
  };

  const clearFilters = () => {
    setFilters({ search: '', categories: [], priceRange: [0, 3000], minRating: 0, brands: [], tags: [] });
    setSearchParams({});
  };

  const activeFilterCount = filters.categories.length + filters.brands.length + (filters.minRating > 0 ? 1 : 0) + (filters.search ? 1 : 0);

  const FilterSidebar = () => (
    <div className="space-y-6">
      {/* Search */}
      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2">Search</label>
        <div className="relative">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            value={filters.search}
            onChange={e => setFilters(f => ({ ...f, search: e.target.value }))}
            placeholder="Search products..."
            className="w-full pl-8 pr-3 py-2.5 bg-muted rounded-xl text-sm outline-none border border-transparent focus:border-primary/40 transition-colors"
          />
        </div>
      </div>

      {/* Categories */}
      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-muted-foreground mb-3">Categories</label>
        <div className="space-y-1.5">
          {allCategories.map(cat => (
            <label key={cat} className="flex items-center gap-2.5 cursor-pointer group">
              <div
                onClick={() => toggleCategory(cat)}
                className={`w-4 h-4 rounded flex items-center justify-center border-2 transition-all ${
                  filters.categories.includes(cat)
                    ? 'bg-primary border-primary'
                    : 'border-border group-hover:border-primary/50'
                }`}
              >
                {filters.categories.includes(cat) && <span className="text-white text-[10px]">✓</span>}
              </div>
              <span className="text-sm flex-1" onClick={() => toggleCategory(cat)}>{cat}</span>
              <span className="text-xs text-muted-foreground">{allProducts.filter(p => p.category === cat).length}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-muted-foreground mb-3">
          Price Range: <span className="text-foreground font-semibold normal-case">${filters.priceRange[0]} – ${filters.priceRange[1]}</span>
        </label>
        <input
          type="range"
          min="0"
          max="3000"
          step="50"
          value={filters.priceRange[1]}
          onChange={e => setFilters(f => ({ ...f, priceRange: [f.priceRange[0], +e.target.value] }))}
          className="w-full accent-primary"
        />
        <div className="flex justify-between text-xs text-muted-foreground mt-1">
          <span>$0</span>
          <span>$3,000+</span>
        </div>
      </div>

      {/* Rating */}
      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-muted-foreground mb-3">Minimum Rating</label>
        <div className="space-y-1.5">
          {[4.5, 4, 3.5, 0].map(rating => (
            <label key={rating} className="flex items-center gap-2.5 cursor-pointer group" onClick={() => setFilters(f => ({ ...f, minRating: rating }))}>
              <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center transition-all ${
                filters.minRating === rating ? 'border-primary' : 'border-border group-hover:border-primary/50'
              }`}>
                {filters.minRating === rating && <div className="w-2 h-2 rounded-full bg-primary" />}
              </div>
              {rating === 0 ? (
                <span className="text-sm">All Ratings</span>
              ) : (
                <div className="flex items-center gap-1">
                  {[1,2,3,4,5].map(i => (
                    <Star key={i} size={11} className={i <= rating ? 'text-amber-400 fill-amber-400' : 'text-muted'} />
                  ))}
                  <span className="text-xs text-muted-foreground">& up</span>
                </div>
              )}
            </label>
          ))}
        </div>
      </div>

      {/* Brands */}
      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-muted-foreground mb-3">Brands</label>
        <div className="flex flex-wrap gap-2">
          {allBrands.map(brand => (
            <button
              key={brand}
              onClick={() => toggleBrand(brand)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${
                filters.brands.includes(brand)
                  ? 'bg-primary text-primary-foreground border-primary'
                  : 'border-border hover:border-primary/50 text-muted-foreground hover:text-foreground'
              }`}
            >
              {brand}
            </button>
          ))}
        </div>
      </div>

      {activeFilterCount > 0 && (
        <button onClick={clearFilters} className="w-full py-2.5 border border-destructive/30 text-destructive text-sm font-semibold rounded-xl hover:bg-destructive/5 transition-colors flex items-center justify-center gap-2">
          <X size={14} /> Clear All Filters ({activeFilterCount})
        </button>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-background pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="font-black text-3xl">
              {filterType === 'featured' ? 'Featured Products' :
               filterType === 'trending' ? 'Trending Now' :
               filterType === 'bestseller' ? 'Best Sellers' :
               categoryFilter ? categoryFilter :
               filters.search ? `Results for "${filters.search}"` :
               'All Products'}
            </h1>
            <p className="text-muted-foreground mt-1">
              {loading ? 'Loading...' : `${filteredProducts.length} products`}
            </p>
          </div>
          <div className="flex items-center gap-3 flex-wrap">
            {/* Sort */}
            <div className="relative">
              <select
                value={sort}
                onChange={e => setSort(e.target.value)}
                className="appearance-none pl-3 pr-8 py-2.5 bg-card border border-border rounded-xl text-sm font-medium outline-none focus:border-primary cursor-pointer"
              >
                {SORT_OPTIONS.map(opt => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
              <ChevronDown size={14} className="absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none text-muted-foreground" />
            </div>

            {/* Grid/List */}
            <div className="flex bg-muted rounded-xl p-1">
              <button onClick={() => setGridView('grid')} className={`p-2 rounded-lg transition-colors ${gridView === 'grid' ? 'bg-card shadow-sm text-primary' : 'text-muted-foreground hover:text-foreground'}`}>
                <Grid3X3 size={16} />
              </button>
              <button onClick={() => setGridView('list')} className={`p-2 rounded-lg transition-colors ${gridView === 'list' ? 'bg-card shadow-sm text-primary' : 'text-muted-foreground hover:text-foreground'}`}>
                <List size={16} />
              </button>
            </div>

            {/* Filter button (mobile) */}
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden flex items-center gap-2 px-4 py-2.5 bg-card border border-border rounded-xl text-sm font-medium hover:border-primary/40 transition-colors"
            >
              <Filter size={15} />
              Filters
              {activeFilterCount > 0 && (
                <span className="w-5 h-5 nova-gradient text-white text-xs font-bold rounded-full flex items-center justify-center">{activeFilterCount}</span>
              )}
            </button>
          </div>
        </div>

        {/* Active filters */}
        {(filters.categories.length > 0 || filters.brands.length > 0 || filters.search) && (
          <div className="flex flex-wrap gap-2 mb-6">
            {filters.search && (
              <span className="flex items-center gap-1.5 px-3 py-1.5 bg-primary/10 text-primary rounded-full text-xs font-medium">
                Search: {filters.search}
                <button onClick={() => setFilters(f => ({ ...f, search: '' }))}><X size={12} /></button>
              </span>
            )}
            {filters.categories.map(cat => (
              <span key={cat} className="flex items-center gap-1.5 px-3 py-1.5 bg-primary/10 text-primary rounded-full text-xs font-medium">
                {cat} <button onClick={() => toggleCategory(cat)}><X size={12} /></button>
              </span>
            ))}
            {filters.brands.map(brand => (
              <span key={brand} className="flex items-center gap-1.5 px-3 py-1.5 bg-primary/10 text-primary rounded-full text-xs font-medium">
                {brand} <button onClick={() => toggleBrand(brand)}><X size={12} /></button>
              </span>
            ))}
          </div>
        )}

        <div className="flex gap-8">
          {/* Desktop Sidebar */}
          <aside className="hidden lg:block w-64 flex-shrink-0">
            <div className="sticky top-24 bg-card border border-border rounded-2xl p-5">
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-2">
                  <SlidersHorizontal size={16} className="text-primary" />
                  <span className="font-bold">Filters</span>
                </div>
                {activeFilterCount > 0 && (
                  <span className="text-xs text-primary font-medium cursor-pointer hover:underline" onClick={clearFilters}>
                    Clear ({activeFilterCount})
                  </span>
                )}
              </div>
              <FilterSidebar />
            </div>
          </aside>

          {/* Mobile Sidebar */}
          <AnimatePresence>
            {sidebarOpen && (
              <>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setSidebarOpen(false)}
                  className="fixed inset-0 bg-black/50 z-40 lg:hidden"
                />
                <motion.aside
                  initial={{ x: -320 }}
                  animate={{ x: 0 }}
                  exit={{ x: -320 }}
                  className="fixed left-0 top-0 bottom-0 w-80 bg-card z-50 lg:hidden overflow-y-auto p-5 shadow-2xl"
                >
                  <div className="flex items-center justify-between mb-5">
                    <div className="flex items-center gap-2">
                      <SlidersHorizontal size={16} className="text-primary" />
                      <span className="font-bold">Filters</span>
                    </div>
                    <button onClick={() => setSidebarOpen(false)} className="p-2 rounded-lg hover:bg-muted">
                      <X size={18} />
                    </button>
                  </div>
                  <FilterSidebar />
                </motion.aside>
              </>
            )}
          </AnimatePresence>

          {/* Products Grid */}
          <div className="flex-1 min-w-0">
            {loading ? (
              <div className={`grid ${gridView === 'grid' ? 'grid-cols-2 sm:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'} gap-4`}>
                {[...Array(12)].map((_, i) => (
                  <div key={i} className="bg-card border border-border rounded-2xl overflow-hidden animate-pulse">
                    <div className="bg-muted" style={{ paddingBottom: '75%' }} />
                    <div className="p-4 space-y-3">
                      <div className="h-3 bg-muted rounded w-1/3" />
                      <div className="h-4 bg-muted rounded w-3/4" />
                      <div className="h-3 bg-muted rounded w-1/2" />
                      <div className="h-8 bg-muted rounded" />
                    </div>
                  </div>
                ))}
              </div>
            ) : filteredProducts.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-24 text-center">
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="font-bold text-xl mb-2">No products found</h3>
                <p className="text-muted-foreground mb-6">Try adjusting your filters or search query</p>
                <button onClick={clearFilters} className="px-6 py-3 nova-gradient text-white font-semibold rounded-xl hover:opacity-90 transition-opacity">
                  Clear All Filters
                </button>
              </div>
            ) : (
              <>
                <div className={`grid ${
                  gridView === 'grid' ? 'grid-cols-2 sm:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'
                } gap-4 sm:gap-5`}>
                  <AnimatePresence mode="popLayout">
                    {filteredProducts.slice(0, visibleCount).map((product, i) => (
                      <ProductCard
                        key={product.id}
                        product={product}
                        onQuickView={setQuickViewProduct}
                        index={i % 12}
                      />
                    ))}
                  </AnimatePresence>
                </div>

                {visibleCount < filteredProducts.length && (
                  <div className="mt-10 text-center">
                    <p className="text-sm text-muted-foreground mb-4">
                      Showing {Math.min(visibleCount, filteredProducts.length)} of {filteredProducts.length} products
                    </p>
                    <div className="w-full max-w-xs mx-auto bg-muted rounded-full h-1.5 mb-4">
                      <div
                        className="nova-gradient h-1.5 rounded-full transition-all"
                        style={{ width: `${Math.min(100, (visibleCount / filteredProducts.length) * 100)}%` }}
                      />
                    </div>
                    <button
                      onClick={() => setVisibleCount(c => c + 12)}
                      className="px-8 py-3 nova-gradient text-white font-semibold rounded-xl hover:opacity-90 hover:scale-105 transition-all shadow-lg shadow-primary/25"
                    >
                      Load More Products
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      <QuickViewModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
    </div>
  );
}
