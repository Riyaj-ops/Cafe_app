import { motion } from 'motion/react';
import { 
  User, 
  MapPin, 
  CreditCard, 
  Heart, 
  Moon, 
  Sun,
  ChevronRight,
  LogOut,
  Bell
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Button } from '../components/ui/button';

export function ProfileScreen() {
  const { user, isGuest, logout, isDarkMode, toggleDarkMode, navigateTo } = useApp();

  if (isGuest) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center px-6 pb-24">
        <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mb-6">
          <User className="w-12 h-12 text-muted-foreground" />
        </div>
        <h2 className="text-xl mb-2">Guest Mode</h2>
        <p className="text-muted-foreground text-center mb-6">
          Sign in to access your profile, favorites, and order history
        </p>
        <Button
          onClick={() => navigateTo('auth')}
          className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl px-8"
        >
          Sign In
        </Button>
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <div className="px-6 pt-12 pb-6">
        <h1 className="text-2xl" style={{ fontFamily: 'serif' }}>
          Profile
        </h1>
      </div>

      {/* User Info */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mx-6 mb-6 bg-gradient-to-br from-primary via-primary/90 to-primary/80 text-primary-foreground rounded-3xl p-6"
      >
        <div className="flex items-center gap-4 mb-4">
          <div className="w-16 h-16 bg-primary-foreground/20 rounded-full flex items-center justify-center">
            <span className="text-2xl">{user.name.charAt(0)}</span>
          </div>
          <div className="flex-1">
            <h2 className="text-xl mb-1">{user.name}</h2>
            <p className="text-primary-foreground/80 text-sm">{user.email}</p>
          </div>
        </div>
        <div className="flex items-center justify-between pt-4 border-t border-primary-foreground/20">
          <div>
            <p className="text-primary-foreground/80 text-sm">Loyalty Points</p>
            <p className="text-2xl">{user.loyaltyPoints}</p>
          </div>
          <Button
            onClick={() => navigateTo('loyalty')}
            variant="ghost"
            className="text-primary-foreground hover:bg-primary-foreground/10"
          >
            View Rewards
            <ChevronRight className="w-4 h-4 ml-1" />
          </Button>
        </div>
      </motion.div>

      {/* Menu Items */}
      <div className="px-6 space-y-4">
        {/* Orders */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-card border border-border rounded-2xl overflow-hidden divide-y divide-border"
        >
          <button className="w-full p-4 flex items-center gap-4 hover:bg-muted/50 transition-colors">
            <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
              <User className="w-5 h-5 text-primary" />
            </div>
            <span className="flex-1 text-left">Order History</span>
            <ChevronRight className="w-5 h-5 text-muted-foreground" />
          </button>
          <button
            onClick={() => navigateTo('favorites')}
            className="w-full p-4 flex items-center gap-4 hover:bg-muted/50 transition-colors"
          >
            <div className="w-10 h-10 bg-destructive/10 rounded-xl flex items-center justify-center">
              <Heart className="w-5 h-5 text-destructive" />
            </div>
            <span className="flex-1 text-left">Favorites</span>
            <ChevronRight className="w-5 h-5 text-muted-foreground" />
          </button>
        </motion.div>

        {/* Settings */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="bg-card border border-border rounded-2xl overflow-hidden divide-y divide-border"
        >
          <button className="w-full p-4 flex items-center gap-4 hover:bg-muted/50 transition-colors">
            <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
              <MapPin className="w-5 h-5 text-primary" />
            </div>
            <span className="flex-1 text-left">Saved Addresses</span>
            <ChevronRight className="w-5 h-5 text-muted-foreground" />
          </button>
          <button className="w-full p-4 flex items-center gap-4 hover:bg-muted/50 transition-colors">
            <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
              <CreditCard className="w-5 h-5 text-primary" />
            </div>
            <span className="flex-1 text-left">Payment Methods</span>
            <ChevronRight className="w-5 h-5 text-muted-foreground" />
          </button>
          <button
            onClick={() => navigateTo('notifications')}
            className="w-full p-4 flex items-center gap-4 hover:bg-muted/50 transition-colors"
          >
            <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
              <Bell className="w-5 h-5 text-primary" />
            </div>
            <span className="flex-1 text-left">Notifications</span>
            <ChevronRight className="w-5 h-5 text-muted-foreground" />
          </button>
        </motion.div>

        {/* Preferences */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-card border border-border rounded-2xl overflow-hidden"
        >
          <button
            onClick={toggleDarkMode}
            className="w-full p-4 flex items-center gap-4 hover:bg-muted/50 transition-colors"
          >
            <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
              {isDarkMode ? (
                <Sun className="w-5 h-5 text-primary" />
              ) : (
                <Moon className="w-5 h-5 text-primary" />
              )}
            </div>
            <span className="flex-1 text-left">
              {isDarkMode ? 'Light Mode' : 'Dark Mode'}
            </span>
            <div
              className={`w-12 h-6 rounded-full relative transition-colors ${
                isDarkMode ? 'bg-primary' : 'bg-muted'
              }`}
            >
              <div
                className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${
                  isDarkMode ? 'translate-x-7' : 'translate-x-1'
                }`}
              />
            </div>
          </button>
        </motion.div>

        {/* Logout */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
        >
          <Button
            onClick={logout}
            variant="outline"
            className="w-full h-14 rounded-xl border-destructive/30 text-destructive hover:bg-destructive/10"
          >
            <LogOut className="w-5 h-5 mr-2" />
            Sign Out
          </Button>
        </motion.div>
      </div>
    </div>
  );
}
