import React, { createContext, useContext, useState, ReactNode } from 'react';
import { CartItem, User, Reservation, Order } from '../types';
import { mockUser } from '../data';

interface AppContextType {
  // Theme
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  
  // Navigation
  currentScreen: string;
  navigateTo: (screen: string, params?: any) => void;
  goBack: () => void;
  navigationParams: any;
  
  // User & Auth
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => void;
  logout: () => void;
  isGuest: boolean;
  continueAsGuest: () => void;
  
  // Cart
  cart: CartItem[];
  addToCart: (item: CartItem) => void;
  removeFromCart: (itemId: string) => void;
  updateCartQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  cartTotal: number;
  
  // Orders
  orders: Order[];
  placeOrder: (order: Order) => void;
  
  // Reservations
  reservations: Reservation[];
  makeReservation: (reservation: Reservation) => void;
  
  // Favorites
  toggleFavorite: (itemId: string) => void;
  isFavorite: (itemId: string) => boolean;
  
  // Notifications
  notifications: any[];
  addNotification: (notification: any) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [currentScreen, setCurrentScreen] = useState('splash');
  const [navigationHistory, setNavigationHistory] = useState<string[]>(['splash']);
  const [navigationParams, setNavigationParams] = useState<any>(null);
  const [user, setUser] = useState<User | null>(null);
  const [isGuest, setIsGuest] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [notifications, setNotifications] = useState<any[]>([]);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
    document.documentElement.classList.toggle('dark');
  };

  const navigateTo = (screen: string, params?: any) => {
    setCurrentScreen(screen);
    setNavigationHistory([...navigationHistory, screen]);
    setNavigationParams(params || null);
  };

  const goBack = () => {
    if (navigationHistory.length > 1) {
      const newHistory = [...navigationHistory];
      newHistory.pop();
      const previousScreen = newHistory[newHistory.length - 1];
      setCurrentScreen(previousScreen);
      setNavigationHistory(newHistory);
      setNavigationParams(null);
    }
  };

  const login = (email: string, password: string) => {
    // Mock login
    setUser(mockUser);
    setIsGuest(false);
    navigateTo('home');
  };

  const logout = () => {
    setUser(null);
    setIsGuest(false);
    setCart([]);
    navigateTo('auth');
  };

  const continueAsGuest = () => {
    setIsGuest(true);
    navigateTo('home');
  };

  const addToCart = (item: CartItem) => {
    const existingItemIndex = cart.findIndex(
      (cartItem) => 
        cartItem.item.id === item.item.id && 
        JSON.stringify(cartItem.customizations) === JSON.stringify(item.customizations)
    );

    if (existingItemIndex > -1) {
      const newCart = [...cart];
      newCart[existingItemIndex].quantity += item.quantity;
      newCart[existingItemIndex].totalPrice += item.totalPrice;
      setCart(newCart);
    } else {
      setCart([...cart, item]);
    }
  };

  const removeFromCart = (itemId: string) => {
    setCart(cart.filter((item, index) => `${item.item.id}-${index}` !== itemId));
  };

  const updateCartQuantity = (itemId: string, quantity: number) => {
    const newCart = cart.map((item, index) => {
      if (`${item.item.id}-${index}` === itemId) {
        const pricePerItem = item.totalPrice / item.quantity;
        return {
          ...item,
          quantity,
          totalPrice: pricePerItem * quantity,
        };
      }
      return item;
    });
    setCart(newCart);
  };

  const clearCart = () => {
    setCart([]);
  };

  const cartTotal = cart.reduce((total, item) => total + item.totalPrice, 0);

  const placeOrder = (order: Order) => {
    setOrders([...orders, order]);
    clearCart();
  };

  const makeReservation = (reservation: Reservation) => {
    setReservations([...reservations, reservation]);
    if (user) {
      setUser({
        ...user,
        reservations: [...user.reservations, reservation],
      });
    }
  };

  const toggleFavorite = (itemId: string) => {
    if (!user) return;
    
    const isFav = user.favorites.includes(itemId);
    const newFavorites = isFav
      ? user.favorites.filter(id => id !== itemId)
      : [...user.favorites, itemId];
    
    setUser({
      ...user,
      favorites: newFavorites,
    });
  };

  const isFavorite = (itemId: string) => {
    return user?.favorites.includes(itemId) || false;
  };

  const addNotification = (notification: any) => {
    setNotifications([...notifications, notification]);
  };

  return (
    <AppContext.Provider
      value={{
        isDarkMode,
        toggleDarkMode,
        currentScreen,
        navigateTo,
        goBack,
        navigationParams,
        user,
        isAuthenticated: !!user,
        login,
        logout,
        isGuest,
        continueAsGuest,
        cart,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        cartTotal,
        orders,
        placeOrder,
        reservations,
        makeReservation,
        toggleFavorite,
        isFavorite,
        notifications,
        addNotification,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
