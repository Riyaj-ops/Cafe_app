import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, SlidersHorizontal, Heart, ShoppingCart, Coffee, BookOpen } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';
import { menuItems } from '../data';
import { MenuCategory } from '../types';

const categories: MenuCategory[] = ['Coffee', 'Cold Brews', 'Tea', 'Desserts', 'Breakfast', 'Combos'];

export function MenuScreen() {
  const [selectedCategory, setSelectedCategory] = useState<MenuCategory | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const { navigateTo, cart, isFavorite, toggleFavorite } = useApp();

  const filteredItems = menuItems.filter(item => {
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const cartItemsCount = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <div className="min-h-screen pb-24 bg-background parchment-texture">
      {/* Heritage Header */}
      <div className="sticky top-0 z-10 bg-background/90 backdrop-blur-xl border-b border-amber-900/20">
        <div className="px-6 pt-12 pb-4">
          <div className="flex items-center gap-3 mb-4">
            <BookOpen className="w-6 h-6 text-amber-700" />
            <h1 className="text-3xl text-amber-900 font-serif">Heritage Menu</h1>
          </div>
          <p className="text-amber-700/60 font-serif-alt italic mb-4">Handcrafted selections from our historic kitchen</p>

          {/* Heritage Search Bar */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-amber-700" />
            <Input
              type="text"
              placeholder="Search our heritage collection..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 pr-12 h-12 rounded-xl vintage-card border-amber-900/20 bg-soft-beige/50"
            />
            <button className="absolute right-4 top-1/2 -translate-y-1/2 text-amber-700 hover:text-amber-900 transition-colors">
              <SlidersHorizontal className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Heritage Category Pills */}
        <div className="px-6 pb-4 overflow-x-auto hide-scrollbar">
          <div className="flex gap-2">
            <button
              onClick={() => setSelectedCategory('All')}
              className={`px-5 py-2 rounded-full whitespace-nowrap transition-all font-serif-alt ${
                selectedCategory === 'All'
                  ? 'btn-heritage text-warm-white shadow-md'
                  : 'vintage-card text-amber-900 border border-amber-900/20 hover:bg-soft-beige/50'
              }`}
            >
              All Collections
            </button>
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-5 py-2 rounded-full whitespace-nowrap transition-all font-serif-alt ${
                  selectedCategory === category
                    ? 'btn-heritage text-warm-white shadow-md'
                    : 'vintage-card text-amber-900 border border-amber-900/20 hover:bg-soft-beige/50'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Heritage Menu Items Grid */}
      <div className="px-6 pt-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="space-y-4"
          >
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                onClick={() => navigateTo('menu-item', { item })}
                className="vintage-card rounded-2xl border border-amber-900/20 overflow-hidden cursor-pointer hover:scale-105 transition-transform"
              >
                <div className="flex gap-4 p-4">
                  {/* Heritage Image */}
                  <div className="relative w-24 h-24 rounded-xl overflow-hidden flex-shrink-0 border-2 border-amber-900/10">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Heritage Details */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <h3 className="line-clamp-1 text-amber-900 font-serif">{item.name}</h3>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleFavorite(item.id);
                        }}
                        className="flex-shrink-0 hover:scale-110 transition-transform"
                      >
                        <Heart
                          className={`w-5 h-5 ${
                            isFavorite(item.id)
                              ? 'fill-amber-600 text-amber-600'
                              : 'text-amber-700/60'
                          }`}
                        />
                      </button>
                    </div>
                    <p className="text-sm text-amber-700/60 line-clamp-2 mb-2 font-serif-alt">
                      {item.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-lg text-amber-900 font-serif">
                        ${item.price.toFixed(2)}
                      </span>
                      <div className="flex gap-1 flex-wrap">
                        {item.tags.slice(0, 2).map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-1 bg-amber-600/10 text-amber-700 text-xs rounded-full font-serif-alt"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}

            {filteredItems.length === 0 && (
              <div className="text-center py-12">
                <Coffee className="w-12 h-12 text-amber-700/40 mx-auto mb-4" />
                <p className="text-amber-700/60 font-serif-alt">No heritage items found</p>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Heritage Floating Cart Button */}
      {cartItemsCount > 0 && (
        <motion.button
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0, opacity: 0 }}
          onClick={() => navigateTo('cart')}
          className="fixed bottom-24 right-6 w-16 h-16 btn-heritage text-warm-white rounded-full shadow-2xl flex items-center justify-center warm-glow"
        >
          <ShoppingCart className="w-6 h-6" />
          <span className="absolute -top-1 -right-1 w-6 h-6 bg-amber-600 text-warm-white text-xs rounded-full flex items-center justify-center font-serif-alt">
            {cartItemsCount}
          </span>
        </motion.button>
      )}
    </div>
  );
}
