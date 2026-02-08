import { useState } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, Heart, Minus, Plus, ShoppingCart } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Button } from '../components/ui/button';
import { CartItem } from '../types';

export function MenuItemScreen() {
  const { navigationParams, goBack, addToCart, isFavorite, toggleFavorite } = useApp();
  const item = navigationParams?.item;
  
  const [quantity, setQuantity] = useState(1);
  const [customizations, setCustomizations] = useState<{ [key: string]: string }>({});

  if (!item) {
    goBack();
    return null;
  }

  const calculateTotalPrice = () => {
    let total = item.price * quantity;
    
    if (item.customizations) {
      item.customizations.forEach((customization) => {
        const selectedOption = customization.options.find(
          opt => opt.name === customizations[customization.name]
        );
        if (selectedOption) {
          total += selectedOption.price * quantity;
        }
      });
    }
    
    return total;
  };

  const handleAddToCart = () => {
    const cartItem: CartItem = {
      item,
      quantity,
      customizations,
      totalPrice: calculateTotalPrice(),
    };
    addToCart(cartItem);
    goBack();
  };

  return (
    <div className="min-h-screen bg-background pb-32">
      {/* Hero Image */}
      <div className="relative h-80">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
        
        {/* Back Button */}
        <button
          onClick={goBack}
          className="absolute top-12 left-6 w-10 h-10 bg-background/80 backdrop-blur-md rounded-full flex items-center justify-center shadow-lg"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        {/* Favorite Button */}
        <button
          onClick={() => toggleFavorite(item.id)}
          className="absolute top-12 right-6 w-10 h-10 bg-background/80 backdrop-blur-md rounded-full flex items-center justify-center shadow-lg"
        >
          <Heart
            className={`w-6 h-6 ${
              isFavorite(item.id)
                ? 'fill-destructive text-destructive'
                : 'text-foreground'
            }`}
          />
        </button>
      </div>

      {/* Content */}
      <div className="px-6 -mt-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-card rounded-3xl p-6 shadow-xl border border-border"
        >
          {/* Title & Price */}
          <div className="mb-4">
            <div className="flex items-start justify-between gap-4 mb-2">
              <h1 className="text-2xl" style={{ fontFamily: 'serif' }}>
                {item.name}
              </h1>
              <span className="text-2xl text-primary shrink-0">
                ${item.price.toFixed(2)}
              </span>
            </div>
            <p className="text-muted-foreground leading-relaxed">
              {item.description}
            </p>
          </div>

          {/* Tags */}
          <div className="flex gap-2 flex-wrap mb-6">
            {item.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Customizations */}
          {item.customizations && item.customizations.length > 0 && (
            <div className="space-y-6 mb-6">
              {item.customizations.map((customization) => (
                <div key={customization.name}>
                  <h3 className="mb-3">{customization.name}</h3>
                  <div className="space-y-2">
                    {customization.options.map((option) => (
                      <button
                        key={option.name}
                        onClick={() =>
                          setCustomizations({
                            ...customizations,
                            [customization.name]: option.name,
                          })
                        }
                        className={`w-full p-4 rounded-xl border transition-all ${
                          customizations[customization.name] === option.name
                            ? 'border-primary bg-primary/5'
                            : 'border-border bg-background'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span>{option.name}</span>
                          <span className="text-sm text-muted-foreground">
                            {option.price > 0 ? `+$${option.price.toFixed(2)}` : 'Free'}
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Quantity */}
          <div className="mb-6">
            <h3 className="mb-3">Quantity</h3>
            <div className="flex items-center gap-4">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-12 h-12 bg-muted rounded-xl flex items-center justify-center"
                disabled={quantity <= 1}
              >
                <Minus className="w-5 h-5" />
              </button>
              <span className="text-2xl w-12 text-center">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="w-12 h-12 bg-primary text-primary-foreground rounded-xl flex items-center justify-center"
              >
                <Plus className="w-5 h-5" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Fixed Bottom CTA */}
      <div className="fixed bottom-0 left-0 right-0 p-6 bg-background/80 backdrop-blur-xl border-t border-border">
        <Button
          onClick={handleAddToCart}
          className="w-full h-14 bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl shadow-lg flex items-center justify-between px-6"
        >
          <ShoppingCart className="w-5 h-5" />
          <span>Add to Cart</span>
          <span>${calculateTotalPrice().toFixed(2)}</span>
        </Button>
      </div>
    </div>
  );
}
