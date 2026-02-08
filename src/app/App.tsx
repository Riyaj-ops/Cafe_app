import { AppProvider, useApp } from './context/AppContext';
import { BottomNav } from './components/BottomNav';
import { Toaster } from './components/ui/sonner';

// Import all screens
import { SplashScreen } from './screens/SplashScreen';
import { OnboardingScreen } from './screens/OnboardingScreen';
import { AuthScreen } from './screens/AuthScreen';
import { HomeScreen } from './screens/HomeScreen';
import { MenuScreen } from './screens/MenuScreen';
import { MenuItemScreen } from './screens/MenuItemScreen';
import { CartScreen } from './screens/CartScreen';
import { CheckoutScreen } from './screens/CheckoutScreen';
import { OrderTrackingScreen } from './screens/OrderTrackingScreen';
import { ReservationScreen } from './screens/ReservationScreen';
import { ReservationConfirmedScreen } from './screens/ReservationConfirmedScreen';
import { LocationScreen } from './screens/LocationScreen';
import { ReviewsScreen } from './screens/ReviewsScreen';
import { AboutScreen } from './screens/AboutScreen';
import { LoyaltyScreen } from './screens/LoyaltyScreen';
import { ProfileScreen } from './screens/ProfileScreen';
import { NotificationsScreen } from './screens/NotificationsScreen';
import { FavoritesScreen } from './screens/FavoritesScreen';

function AppContent() {
  const { currentScreen } = useApp();

  const renderScreen = () => {
    switch (currentScreen) {
      case 'splash':
        return <SplashScreen />;
      case 'onboarding':
        return <OnboardingScreen />;
      case 'auth':
        return <AuthScreen />;
      case 'home':
        return <HomeScreen />;
      case 'menu':
        return <MenuScreen />;
      case 'menu-item':
        return <MenuItemScreen />;
      case 'cart':
        return <CartScreen />;
      case 'checkout':
        return <CheckoutScreen />;
      case 'order-tracking':
        return <OrderTrackingScreen />;
      case 'reservation':
        return <ReservationScreen />;
      case 'reservation-confirmed':
        return <ReservationConfirmedScreen />;
      case 'location':
        return <LocationScreen />;
      case 'reviews':
        return <ReviewsScreen />;
      case 'about':
        return <AboutScreen />;
      case 'loyalty':
        return <LoyaltyScreen />;
      case 'profile':
        return <ProfileScreen />;
      case 'notifications':
        return <NotificationsScreen />;
      case 'favorites':
        return <FavoritesScreen />;
      default:
        return <HomeScreen />;
    }
  };

  return (
    <div className="relative min-h-screen w-full max-w-md mx-auto bg-background">
      {renderScreen()}
      <BottomNav />
      <Toaster />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
