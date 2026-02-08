export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: MenuCategory;
  image: string;
  tags: string[];
  customizations?: Customization[];
}

export type MenuCategory = 'Coffee' | 'Cold Brews' | 'Tea' | 'Desserts' | 'Breakfast' | 'Combos';

export interface Customization {
  name: string;
  options: CustomizationOption[];
}

export interface CustomizationOption {
  name: string;
  price: number;
}

export interface CartItem {
  item: MenuItem;
  quantity: number;
  customizations: { [key: string]: string };
  totalPrice: number;
}

export interface Reservation {
  id: string;
  date: Date;
  time: string;
  guests: number;
  seating: 'Indoor' | 'Outdoor';
  status: 'confirmed' | 'pending' | 'cancelled';
}

export interface Order {
  id: string;
  date: Date;
  items: CartItem[];
  total: number;
  type: 'pickup' | 'dine-in' | 'delivery';
  status: 'preparing' | 'ready' | 'delivered' | 'cancelled';
}

export interface Review {
  id: string;
  userName: string;
  rating: number;
  comment: string;
  date: Date;
  image?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  loyaltyPoints: number;
  orderHistory: Order[];
  reservations: Reservation[];
  favorites: string[];
}
