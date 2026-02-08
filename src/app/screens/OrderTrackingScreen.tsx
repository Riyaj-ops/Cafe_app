import { motion } from 'motion/react';
import { Check, Package, Coffee as CoffeeIcon, CheckCircle2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Button } from '../components/ui/button';

export function OrderTrackingScreen() {
  const { navigationParams, navigateTo } = useApp();
  const order = navigationParams?.order;

  if (!order) {
    return null;
  }

  const steps = [
    { label: 'Order Confirmed', icon: Check, completed: true },
    { label: 'Preparing', icon: CoffeeIcon, completed: true },
    { label: 'Ready for Pickup', icon: Package, completed: false },
    { label: 'Completed', icon: CheckCircle2, completed: false },
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Success Animation */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 pb-12">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
          className="w-24 h-24 bg-green-500/10 rounded-full flex items-center justify-center mb-6"
        >
          <CheckCircle2 className="w-12 h-12 text-green-500" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-2xl mb-2 text-center"
          style={{ fontFamily: 'serif' }}
        >
          Order Confirmed!
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-muted-foreground text-center mb-2"
        >
          Order #{order.id.slice(-6)}
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-sm text-muted-foreground mb-8"
        >
          Ready in 15-20 minutes
        </motion.p>

        {/* Progress Steps */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="w-full max-w-sm mb-8"
        >
          <div className="relative">
            {steps.map((step, index) => (
              <div key={step.label} className="flex gap-4 mb-8 last:mb-0">
                {/* Icon */}
                <div className="relative">
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${
                      step.completed
                        ? 'bg-primary text-primary-foreground'
                        : index === 1
                        ? 'bg-primary/20 text-primary'
                        : 'bg-muted text-muted-foreground'
                    }`}
                  >
                    <step.icon className="w-6 h-6" />
                  </div>
                  {index < steps.length - 1 && (
                    <div
                      className={`absolute left-1/2 -translate-x-1/2 top-12 w-0.5 h-8 ${
                        step.completed ? 'bg-primary' : 'bg-border'
                      }`}
                    />
                  )}
                </div>

                {/* Label */}
                <div className="flex-1 pt-3">
                  <p className={step.completed || index === 1 ? 'text-foreground' : 'text-muted-foreground'}>
                    {step.label}
                  </p>
                  {index === 1 && (
                    <p className="text-xs text-primary mt-1">In progress...</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Order Details */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="w-full max-w-sm bg-card border border-border rounded-2xl p-6"
        >
          <h3 className="mb-4">Order Details</h3>
          <div className="space-y-3">
            {order.items.map((item, index) => (
              <div key={index} className="flex justify-between text-sm">
                <span className="text-muted-foreground">
                  {item.quantity}x {item.item.name}
                </span>
                <span>${item.totalPrice.toFixed(2)}</span>
              </div>
            ))}
            <div className="border-t border-border pt-3 flex justify-between">
              <span>Total</span>
              <span className="text-primary">${order.total.toFixed(2)}</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Actions */}
      <div className="p-6 space-y-3 border-t border-border">
        <Button
          onClick={() => navigateTo('home')}
          className="w-full h-14 bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl"
        >
          Back to Home
        </Button>
        <Button
          onClick={() => navigateTo('profile')}
          variant="outline"
          className="w-full h-14 rounded-xl"
        >
          View Order History
        </Button>
      </div>
    </div>
  );
}
