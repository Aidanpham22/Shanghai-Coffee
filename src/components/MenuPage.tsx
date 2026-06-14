import React, { useState, useMemo } from 'react';
import { Search, Heart, CircleOff, Sparkles, Flame, Snowflake, HelpCircle } from 'lucide-react';
import { MENU_CATEGORIES, MENU_ITEMS } from '../data';
import { MenuItem } from '../types';

interface MenuPageProps {
  onReserve: () => void;
}

export default function MenuPage({ onReserve }: MenuPageProps) {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [favorites, setFavorites] = useState<string[]>([]);
  const [activeTagFilter, setActiveTagFilter] = useState<string>('all');

  // Handle toggling coffee wishlist favorites
  const toggleFavorite = (id: string) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((fid) => fid !== id) : [...prev, id]
    );
  };

  // Filter conditions
  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
      const matchesSearch =
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.enName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesTag =
        activeTagFilter === 'all' ||
        (item.tags && item.tags.includes(activeTagFilter as any));

      return matchesCategory && matchesSearch && matchesTag;
    });
  }, [selectedCategory, searchQuery, activeTagFilter]);

  // List of unique tags used
  const allTags = ['Signature', 'Popular', 'New', 'Seasonal'];

  const favoritedItemsList = useMemo(() => {
    return MENU_ITEMS.filter((item) => favorites.includes(item.id));
  }, [favorites]);

  return (
    <section id="menu-page" className="py-24 sm:py-28 bg-brand-cream min-h-screen animate-fade-in">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-sans text-[11px] tracking-widest text-brand-gold font-semibold uppercase block mb-3 animate-pulse">Our Artisan Menu</span>
          <h1 className="font-serif italic text-4xl sm:text-5xl text-brand-espresso mb-4">
            Handcrafted Sips & Pastries
          </h1>
          <p className="font-sans text-xs sm:text-sm text-brand-espresso-light/75 leading-relaxed font-light">
            Sourced ethically, curated with culinary design standards, and prepared meticulously on the Shanghai Huangpu Lane.
          </p>
        </div>

        {/* Wishlist Cupping Flight Notification Bar */}
        {favorites.length > 0 && (
          <div className="mb-10 p-5 rounded-2xl bg-brand-forest text-brand-beige border border-brand-gold/40 flex flex-col md:flex-row items-center justify-between gap-4 animate-scale-up">
            <div className="flex items-center space-x-3 text-center md:text-left">
              <div className="w-10 h-10 rounded-full bg-brand-gold/20 flex items-center justify-center">
                <Heart className="w-5 h-5 text-brand-gold fill-brand-gold" />
              </div>
              <div>
                <h4 className="font-display text-xs sm:text-sm font-semibold uppercase tracking-widest text-brand-cream">
                  Your Custom Cupping Tray ({favorites.length} Shortlisted)
                </h4>
                <p className="font-sans text-[11px] sm:text-xs text-brand-beige/80 font-light mt-0.5">
                  “{favoritedItemsList.map((i) => i.name).join(', ')}”
                </p>
              </div>
            </div>
            <button
              onClick={onReserve}
              className="px-5 py-2.5 bg-brand-gold hover:bg-brand-gold-dark text-brand-forest font-display font-semibold text-[10px] tracking-widest uppercase rounded-xl transition-colors cursor-pointer whitespace-nowrap"
            >
              Book Seating To Try Flight
            </button>
          </div>
        )}

        {/* Filter Controls (Search + Quick Categorizers) */}
        <div className="bg-brand-cream border border-brand-beige/50 rounded-2xl p-4 sm:p-6 mb-12 shadow-sm">
          
          <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 mb-6">
            {/* Search Input */}
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-4 h-4 text-brand-espresso/45" />
              <input
                id="menu-search-input"
                type="text"
                placeholder="Search coffee variations, single-origins, tarts..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-4 py-3 bg-brand-cream text-brand-espresso border border-brand-beige rounded-2xl text-xs sm:text-sm font-sans placeholder-brand-espresso/40 focus:outline-none focus:border-brand-gold transition-colors"
              />
            </div>

            {/* Specialty Badge Sorters */}
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="font-sans text-[11px] tracking-widest text-brand-espresso-light/60 uppercase font-medium mr-1.5">Badge Filter:</span>
              <button
                onClick={() => setActiveTagFilter('all')}
                className={`px-3 py-1.5 rounded-lg text-[10px] tracking-widest uppercase font-medium transition-all ${
                  activeTagFilter === 'all'
                    ? 'bg-brand-gold text-brand-forest'
                    : 'bg-brand-beige/30 hover:bg-brand-beige/60 text-brand-espresso/80'
                }`}
              >
                All Badges
              </button>
              {allTags.map((tag) => (
                <button
                  key={tag}
                  onClick={() => setActiveTagFilter(tag)}
                  className={`px-3 py-1.5 rounded-lg text-[10px] tracking-widest uppercase font-medium transition-all ${
                    activeTagFilter === tag
                      ? 'bg-brand-forest text-brand-gold border border-brand-gold/30'
                      : 'bg-brand-beige/30 hover:bg-brand-beige/60 text-brand-espresso/80'
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          {/* Core Categories Scrubber */}
          <div className="border-t border-brand-beige/40 pt-5 overflow-x-auto no-scrollbar whitespace-nowrap flex items-center gap-2">
            {MENU_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                id={`menu-cat-button-${cat.id}`}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 sm:px-5 py-2.5 rounded-full text-xs tracking-widest uppercase font-medium transition-all cursor-pointer inline-flex items-center space-x-1.5 ${
                  selectedCategory === cat.id
                    ? 'bg-brand-forest text-brand-gold font-semibold shadow-sm'
                    : 'bg-brand-beige/25 text-brand-espresso/70 hover:bg-brand-beige/60 hover:text-brand-espresso'
                }`}
              >
                <span>{cat.name}</span>
                <span className="text-[10px] opacity-75">{cat.zhName}</span>
              </button>
            ))}
          </div>

        </div>

        {/* Menu Cards Display Grid */}
        {filteredItems.length === 0 ? (
          <div className="py-20 text-center border-2 border-dashed border-brand-beige/50 rounded-2xl bg-brand-cream/50">
            <CircleOff className="w-12 h-12 text-brand-espresso/30 mx-auto mb-4 stroke-[1.5]" />
            <h3 className="font-display text-sm tracking-widest uppercase text-brand-espresso font-semibold">No Items Matching Match Criteria</h3>
            <p className="font-sans text-xs text-brand-espresso-light/60 mt-1">Try resetting the custom search filters above to search all crafts.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                id={`menu-item-card-${item.id}`}
                className="bg-brand-cream border border-brand-beige/40 rounded-3xl overflow-hidden group shadow-sm hover:shadow-md hover:border-brand-gold/30 transition-all duration-300"
              >
                {/* Photo Header */}
                <div className="relative h-60 overflow-hidden bg-brand-beige/10">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 object-center"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Hearts Toggle Wishlist */}
                  <button
                    onClick={() => toggleFavorite(item.id)}
                    className="absolute top-4 right-4 w-9 h-9 rounded-full bg-brand-cream/85 backdrop-blur-sm flex items-center justify-center transition-all hover:bg-brand-cream text-brand-espresso cursor-pointer"
                    title="Add to flight"
                  >
                    <Heart
                      className={`w-4 .h-4 transition-colors ${
                        favorites.includes(item.id)
                          ? 'fill-red-500 text-red-500 stroke-red-500'
                          : 'text-brand-espresso/70 group-hover:text-red-500'
                      }`}
                    />
                  </button>

                  <div className="absolute top-4 left-4 flex flex-col gap-1.5">
                    {item.tags?.map((tag) => (
                      <span
                        key={tag}
                        className="inline-block self-start px-2.5 py-1 rounded bg-brand-forest/90 text-brand-gold text-[9px] tracking-widest uppercase font-semibold border border-brand-gold/20"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Pricing Badge */}
                  <span className="absolute bottom-4 right-4 inline-block px-3.5 py-1.5 rounded-full bg-brand-forest/90 text-brand-gold text-xs font-semibold font-mono tracking-wider border border-brand-gold/20 shadow-sm">
                    ¥{item.price}
                  </span>
                </div>

                {/* Info Area */}
                <div className="p-6">
                  <div className="flex items-start justify-between mb-1">
                    <h3 className="font-display font-semibold tracking-wider text-sm text-brand-espresso uppercase">
                      {item.name}
                    </h3>
                    
                    {/* Temperature Indicator icons */}
                    {item.tempOption && (
                      <div className="flex items-center space-x-1" title={`Served ${item.tempOption}`}>
                        {(item.tempOption === 'Hot' || item.tempOption === 'Both') && (
                          <Flame className="w-3.5 h-3.5 text-orange-500" />
                        )}
                        {(item.tempOption === 'Iced' || item.tempOption === 'Both') && (
                          <Snowflake className="w-3.5 h-3.5 text-blue-400" />
                        )}
                      </div>
                    )}
                  </div>
                  <p className="font-serif italic text-[11px] text-brand-gold font-medium mb-3">
                    {item.enName}
                  </p>
                  <p className="font-sans text-xs text-brand-espresso-light/75 leading-relaxed font-light">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Menu Footer Reservation CTA */}
        <div className="mt-16 text-center bg-brand-beige/20 border border-brand-beige/50 rounded-3xl p-8 max-w-2xl mx-auto">
          <h3 className="font-serif italic text-xl text-brand-espresso mb-2">Planning a visit near Xintiandi or Jing’an?</h3>
          <p className="font-sans text-xs text-brand-espresso-light/70 leading-relaxed mb-6 font-light">
            Skip the busy hours. Secure your preferred sunlit workspace or cozy fireside corner booth in advance.
          </p>
          <button
            onClick={onReserve}
            className="px-8 py-3.5 rounded-full bg-brand-forest hover:bg-brand-forest-light text-brand-gold font-display font-medium text-xs tracking-widest uppercase cursor-pointer shadow transition-all duration-300"
          >
            Reserve Table Now
          </button>
        </div>

      </div>
    </section>
  );
}
