import { useState } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, MapPin, Clock, CreditCard, Smartphone, Wallet, Check } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Button } from '../components/ui/button';
import { Order } from '../types';

type OrderType = 'pickup' | 'dine-in' | 'delivery';
type PaymentMethod = 'card' | 'upi' | 'wallet';

export function CheckoutScreen() {
  const { goBack, cartTotal, cart, placeOrder, navigateTo, addNotification } = useApp();
  const [orderType, setOrderType] = useState<OrderType>('pickup');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('card');

  const handlePlaceOrder = () => {
    const order: Order = {
      id: `order-${Date.now()}`,
      date: new Date(),
      items: cart,
      total: cartTotal * 1.08,
      type: orderType,
      status: 'preparing',
    };

    placeOrder(order);
    addNotification({
      id: `notif-${Date.now()}`,
      type: 'order',
      title: 'Order Confirmed!',
      message: 'Your order is being prepared',
      date: new Date(),
    });
    navigateTo('order-tracking', { order });
  };

  return (
    <div className="min-h-screen bg-background pb-32">
      {/* Header */}
      <div className="px-6 pt-12 pb-6 flex items-center gap-4">
        <button onClick={goBack}>
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h1 className="text-2xl" style={{ fontFamily: 'serif' }}>
          Checkout
        </h1>
      </div>

      <div className="px-6 space-y-6">
        {/* Order Type */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h3 className="mb-3">Order Type</h3>
          <div className="grid grid-cols-3 gap-3">
            {[
              { type: 'pickup' as OrderType, icon: MapPin, label: 'Pickup' },
              { type: 'dine-in' as OrderType, icon: Coffee, label: 'Dine-in' },
              { type: 'delivery' as OrderType, icon: MapPin, label: 'Delivery' },
            ].map(({ type, icon: Icon, label }) => (
              <button
                key={type}
                onClick={() => setOrderType(type)}
                className={`p-4 rounded-2xl border transition-all ${
                  orderType === type
                    ? 'border-primary bg-primary/5'
                    : 'border-border bg-card'
                }`}
              >
                <Icon className={`w-6 h-6 mx-auto mb-2 ${
                  orderType === type ? 'text-primary' : 'text-muted-foreground'
                }`} />
                <p className="text-sm">{label}</p>
              </button>
            ))}
          </div>
        </motion.div>

        {/* Pickup Time */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <h3 className="mb-3">Pickup Time</h3>
          <div className="bg-card border border-border rounded-2xl p-4 flex items-center gap-4">
            <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
              <Clock className="w-6 h-6 text-primary" />
            </div>
            <div className="flex-1">
              <p>Ready in 15-20 minutes</p>
              <p className="text-sm text-muted-foreground">
                Estimated: {new Date(Date.now() + 20 * 60000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </p>
            </div>
          </div>
        </motion.div>

        {/* Payment Method */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h3 className="mb-3">Payment Method</h3>
          <div className="space-y-3">
            {[
              { method: 'card' as PaymentMethod, icon: CreditCard, label: 'Credit/Debit Card', subtitle: '•••• 1234' },
              { method: 'upi' as PaymentMethod, icon: Smartphone, label: 'UPI', subtitle: 'PhonePe, GPay, Paytm' },
              { method: 'wallet' as PaymentMethod, icon: Wallet, label: 'Digital Wallet', subtitle: 'Apple Pay, Google Pay' },
            ].map(({ method, icon: Icon, label, subtitle }) => (
              <button
                key={method}
                onClick={() => setPaymentMethod(method)}
                className={`w-full p-4 rounded-2xl border transition-all flex items-center gap-4 ${
                  paymentMethod === method
                    ? 'border-primary bg-primary/5'
                    : 'border-border bg-card'
                }`}
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                  paymentMethod === method ? 'bg-primary/10' : 'bg-muted'
                }`}>
                  <Icon className={`w-6 h-6 ${
                    paymentMethod === method ? 'text-primary' : 'text-muted-foreground'
                  }`} />
                </div>
                <div className="flex-1 text-left">
                  <p>{label}</p>
                  <p className="text-sm text-muted-foreground">{subtitle}</p>
                </div>
                {paymentMethod === method && (
                  <Check className="w-5 h-5 text-primary" />
                )}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Order Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h3 className="mb-3">Order Summary</h3>
          <div className="bg-card border border-border rounded-2xl p-6 space-y-3">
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
        </motion.div>
      </div>

      {/* Fixed Bottom CTA */}
      <div className="fixed bottom-0 left-0 right-0 p-6 bg-background/80 backdrop-blur-xl border-t border-border">
        <Button
          onClick={handlePlaceOrder}
          className="w-full h-14 bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl shadow-lg"
        >
          Place Order • ${(cartTotal * 1.08).toFixed(2)}
        </Button>
      </div>
    </div>
  );
}

function Coffee(props: any) {
  return (
    <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M17 8h1a4 4 0 1 1 0 8h-1" />
      <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z" />
      <line x1="6" x2="6" y1="2" y2="4" />
      <line x1="10" x2="10" y1="2" y2="4" />
      <line x1="14" x2="14" y1="2" y2="4" />
    </svg>
  );
}
