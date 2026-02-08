import { motion } from 'motion/react';
import { ChevronLeft, Heart } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { menuItems } from '../data';
import { Button } from '../components/ui/button';

export function FavoritesScreen() {
  const { goBack, user, navigateTo, toggleFavorite } = useApp();

  if (!user) return null;

  const favoriteItems = menuItems.filter(item => user.favorites.includes(item.id));

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <div className="px-6 pt-12 pb-6 flex items-center gap-4">
        <button onClick={goBack}>
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h1 className="text-2xl" style={{ fontFamily: 'serif' }}>
          Favorites
        </h1>
      </div>

      {favoriteItems.length === 0 ? (
        <div className="flex flex-col items-center justify-center px-6 py-12">
          <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mb-4">
            <Heart className="w-12 h-12 text-muted-foreground" />
          </div>
          <h2 className="text-xl mb-2">No favorites yet</h2>
          <p className="text-muted-foreground text-center mb-6">
            Start adding items to your favorites list
          </p>
          <Button
            onClick={() => navigateTo('menu')}
            className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl"
          >
            Browse Menu
          </Button>
        </div>
      ) : (
        <div className="px-6 space-y-4">
          {favoriteItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              onClick={() => navigateTo('menu-item', { item })}
              className="bg-card rounded-2xl border border-border overflow-hidden shadow-sm cursor-pointer"
            >
              <div className="flex gap-4 p-4">
                <div className="w-24 h-24 rounded-xl overflow-hidden flex-shrink-0">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <h3 className="line-clamp-1">{item.name}</h3>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleFavorite(item.id);
                      }}
                    >
                      <Heart className="w-5 h-5 fill-destructive text-destructive" />
                    </button>
                  </div>
                  <p className="text-sm text-muted-foreground line-clamp-2 mb-2">
                    {item.description}
                  </p>
                  <span className="text-lg text-primary">
                    ${item.price.toFixed(2)}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
