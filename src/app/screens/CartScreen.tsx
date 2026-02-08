import { motion } from 'motion/react';
import { ChevronLeft, Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Button } from '../components/ui/button';

export function CartScreen() {
  const { cart, goBack, updateCartQuantity, removeFromCart, cartTotal, navigateTo } = useApp();

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <div className="px-6 pt-12 pb-6 flex items-center gap-4">
          <button onClick={goBack}>
            <ChevronLeft className="w-6 h-6" />
          </button>
          <h1 className="text-2xl" style={{ fontFamily: 'serif' }}>
            Cart
          </h1>
        </div>

        <div className="flex-1 flex flex-col items-center justify-center px-6">
          <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mb-4">
            <ShoppingBag className="w-12 h-12 text-muted-foreground" />
          </div>
          <h2 className="text-xl mb-2">Your cart is empty</h2>
          <p className="text-muted-foreground text-center mb-6">
            Add some delicious items to get started
          </p>
          <Button
            onClick={() => navigateTo('menu')}
            className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl"
          >
            Browse Menu
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-32">
      {/* Header */}
      <div className="px-6 pt-12 pb-6 flex items-center gap-4">
        <button onClick={goBack}>
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h1 className="text-2xl" style={{ fontFamily: 'serif' }}>
          Cart
        </h1>
      </div>

      {/* Cart Items */}
      <div className="px-6 space-y-4 mb-6">
        {cart.map((cartItem, index) => {
          const itemKey = `${cartItem.item.id}-${index}`;
          return (
            <motion.div
              key={itemKey}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, x: -100 }}
              className="bg-card rounded-2xl border border-border p-4"
            >
              <div className="flex gap-4">
                {/* Image */}
                <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0">
                  <img
                    src={cartItem.item.image}
                    alt={cartItem.item.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Details */}
                <div className="flex-1 min-w-0">
                  <h3 className="mb-1 line-clamp-1">{cartItem.item.name}</h3>
                  <p className="text-sm text-muted-foreground mb-2">
                    ${(cartItem.totalPrice / cartItem.quantity).toFixed(2)} each
                  </p>
                  
                  {/* Customizations */}
                  {Object.keys(cartItem.customizations).length > 0 && (
                    <div className="text-xs text-muted-foreground space-y-1 mb-2">
                      {Object.entries(cartItem.customizations).map(([key, value]) => (
                        <div key={key}>
                          {key}: {value}
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Quantity Controls */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => {
                          if (cartItem.quantity === 1) {
                            removeFromCart(itemKey);
                          } else {
                            updateCartQuantity(itemKey, cartItem.quantity - 1);
                          }
                        }}
                        className="w-8 h-8 bg-muted rounded-lg flex items-center justify-center"
                      >
                        {cartItem.quantity === 1 ? (
                          <Trash2 className="w-4 h-4 text-destructive" />
                        ) : (
                          <Minus className="w-4 h-4" />
                        )}
                      </button>
                      <span className="w-8 text-center">{cartItem.quantity}</span>
                      <button
                        onClick={() => updateCartQuantity(itemKey, cartItem.quantity + 1)}
                        className="w-8 h-8 bg-primary text-primary-foreground rounded-lg flex items-center justify-center"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                    <span className="text-primary">
                      ${cartItem.totalPrice.toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Summary */}
      <div className="px-6 mb-6">
        <div className="bg-card rounded-2xl border border-border p-6 space-y-3">
          <div className="flex justify-between text-muted-foreground">
            <span>Subtotal</span>
            <span>${cartTotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-muted-foreground">
            <span>Tax (8%)</span>
            <span>${(cartTotal * 0.08).toFixed(2)}</span>
          </div>
          <div className="border-t border-border pt-3 flex justify-between text-lg">
            <span>Total</span>
            <span className="text-primary">
              ${(cartTotal * 1.08).toFixed(2)}
            </span>
          </div>
        </div>
      </div>

      {/* Fixed Bottom CTA */}
      <div className="fixed bottom-0 left-0 right-0 p-6 bg-background/80 backdrop-blur-xl border-t border-border">
        <Button
          onClick={() => navigateTo('checkout')}
          className="w-full h-14 bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl shadow-lg"
        >
          Proceed to Checkout
        </Button>
      </div>
    </div>
  );
}
