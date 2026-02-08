import { motion } from 'motion/react';
import { Home, Coffee, MapPin, User } from 'lucide-react';
import { useApp } from '../context/AppContext';

export function BottomNav() {
  const { currentScreen, navigateTo } = useApp();

  const navItems = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'menu', icon: Coffee, label: 'Menu' },
    { id: 'location', icon: MapPin, label: 'Location' },
    { id: 'profile', icon: User, label: 'Profile' },
  ];

  // Don't show bottom nav on certain screens
  const hiddenScreens = [
    'splash',
    'onboarding',
    'auth',
    'checkout',
    'order-tracking',
    'reservation-confirmed',
  ];

  if (hiddenScreens.includes(currentScreen)) {
    return null;
  }

  return (
    <motion.div
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      className="fixed bottom-0 left-0 right-0 bg-card/80 backdrop-blur-xl border-t border-border z-50"
    >
      <div className="flex items-center justify-around h-20 px-4 max-w-2xl mx-auto">
        {navItems.map((item) => {
          const isActive = currentScreen === item.id;
          const Icon = item.icon;

          return (
            <button
              key={item.id}
              onClick={() => navigateTo(item.id)}
              className="flex flex-col items-center justify-center flex-1 gap-1 relative"
            >
              <div className="relative">
                <Icon
                  className={`w-6 h-6 transition-colors ${
                    isActive ? 'text-primary' : 'text-muted-foreground'
                  }`}
                  strokeWidth={isActive ? 2.5 : 2}
                />
                {isActive && (
                  <motion.div
                    layoutId="activeIndicator"
                    className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-1 h-1 bg-primary rounded-full"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </div>
              <span
                className={`text-xs transition-colors ${
                  isActive ? 'text-primary' : 'text-muted-foreground'
                }`}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </motion.div>
  );
}
