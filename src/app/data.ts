import { MenuItem, Review, User, Order } from './types';

export const menuItems: MenuItem[] = [
  // Coffee
  {
    id: '1',
    name: 'Classic Latte',
    description: 'Smooth espresso with steamed milk and delicate foam',
    price: 4.50,
    category: 'Coffee',
    image: 'https://images.unsplash.com/photo-1677406908796-17d372b18aec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYXR0ZSUyMGNvZmZlZSUyMGFydCUyMGFlc3RoZXRpY3xlbnwxfHx8fDE3NzA1NDI1NDF8MA&ixlib=rb-4.1.0&q=80&w=1080',
    tags: ['Popular', 'Creamy'],
    customizations: [
      {
        name: 'Milk Type',
        options: [
          { name: 'Whole Milk', price: 0 },
          { name: 'Oat Milk', price: 0.75 },
          { name: 'Almond Milk', price: 0.75 },
          { name: 'Soy Milk', price: 0.50 },
        ]
      },
      {
        name: 'Sugar Level',
        options: [
          { name: 'No Sugar', price: 0 },
          { name: 'Light', price: 0 },
          { name: 'Regular', price: 0 },
          { name: 'Extra', price: 0 },
        ]
      },
      {
        name: 'Add-ons',
        options: [
          { name: 'Extra Shot', price: 1.00 },
          { name: 'Vanilla Syrup', price: 0.75 },
          { name: 'Caramel Drizzle', price: 0.75 },
        ]
      }
    ]
  },
  {
    id: '2',
    name: 'Dark Espresso',
    description: 'Rich, bold shot of premium Italian espresso',
    price: 3.00,
    category: 'Coffee',
    image: 'https://images.unsplash.com/photo-1732556185440-f4a02ec42bc5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlc3ByZXNzbyUyMGNvZmZlZSUyMGN1cCUyMGRhcmt8ZW58MXx8fHwxNzcwNDcxNDg3fDA&ixlib=rb-4.1.0&q=80&w=1080',
    tags: ['Strong', 'Classic'],
    customizations: [
      {
        name: 'Size',
        options: [
          { name: 'Single', price: 0 },
          { name: 'Double', price: 1.50 },
        ]
      }
    ]
  },
  {
    id: '3',
    name: 'Cappuccino',
    description: 'Perfect balance of espresso, steamed milk, and foam',
    price: 4.75,
    category: 'Coffee',
    image: 'https://images.unsplash.com/photo-1677406908796-17d372b18aec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYXR0ZSUyMGNvZmZlZSUyMGFydCUyMGFlc3RoZXRpY3xlbnwxfHx8fDE3NzA1NDI1NDF8MA&ixlib=rb-4.1.0&q=80&w=1080',
    tags: ['Foamy', 'Rich'],
    customizations: [
      {
        name: 'Milk Type',
        options: [
          { name: 'Whole Milk', price: 0 },
          { name: 'Oat Milk', price: 0.75 },
          { name: 'Almond Milk', price: 0.75 },
        ]
      }
    ]
  },
  
  // Cold Brews
  {
    id: '4',
    name: 'Iced Mocha',
    description: 'Cold brew coffee with rich chocolate and cream',
    price: 5.50,
    category: 'Cold Brews',
    image: 'https://images.unsplash.com/photo-1587663939437-9f9f1e8c9f82?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpY2VkJTIwY29mZmVlJTIwY29sZCUyMGJyZXd8ZW58MXx8fHwxNzcwNDc5NTM1fDA&ixlib=rb-4.1.0&q=80&w=1080',
    tags: ['Refreshing', 'Sweet'],
    customizations: [
      {
        name: 'Sweetness',
        options: [
          { name: 'No Sugar', price: 0 },
          { name: 'Light', price: 0 },
          { name: 'Regular', price: 0 },
        ]
      }
    ]
  },
  {
    id: '5',
    name: 'Vanilla Cold Brew',
    description: 'Smooth cold brew with Madagascar vanilla',
    price: 5.25,
    category: 'Cold Brews',
    image: 'https://images.unsplash.com/photo-1587663939437-9f9f1e8c9f82?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpY2VkJTIwY29mZmVlJTIwY29sZCUyMGJyZXd8ZW58MXx8fHwxNzcwNDc5NTM1fDA&ixlib=rb-4.1.0&q=80&w=1080',
    tags: ['Popular', 'Smooth'],
  },
  
  // Tea
  {
    id: '6',
    name: 'Matcha Latte',
    description: 'Premium Japanese matcha with your choice of milk',
    price: 5.00,
    category: 'Tea',
    image: 'https://images.unsplash.com/photo-1708572727896-117b5ea25a86?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXRjaGElMjBncmVlbiUyMHRlYSUyMGxhdHRlfGVufDF8fHx8MTc3MDQ2ODc2OXww&ixlib=rb-4.1.0&q=80&w=1080',
    tags: ['Vegan', 'Antioxidant'],
    customizations: [
      {
        name: 'Milk Type',
        options: [
          { name: 'Oat Milk', price: 0 },
          { name: 'Almond Milk', price: 0 },
          { name: 'Coconut Milk', price: 0 },
        ]
      }
    ]
  },
  {
    id: '7',
    name: 'Chamomile Tea',
    description: 'Calming herbal tea with honey',
    price: 3.50,
    category: 'Tea',
    image: 'https://images.unsplash.com/photo-1708572727896-117b5ea25a86?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXRjaGElMjBncmVlbiUyMHRlYSUyMGxhdHRlfGVufDF8fHx8MTc3MDQ2ODc2OXww&ixlib=rb-4.1.0&q=80&w=1080',
    tags: ['Caffeine-free', 'Relaxing'],
  },
  
  // Desserts
  {
    id: '8',
    name: 'Chocolate Lava Cake',
    description: 'Warm chocolate cake with molten center',
    price: 6.50,
    category: 'Desserts',
    image: 'https://images.unsplash.com/photo-1654921913191-f535f8978768?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaG9jb2xhdGUlMjBjYWtlJTIwZGVzc2VydCUyMGNhZmV8ZW58MXx8fHwxNzcwNTM3NDIxfDA&ixlib=rb-4.1.0&q=80&w=1080',
    tags: ['Popular', 'Rich'],
  },
  {
    id: '9',
    name: 'Tiramisu',
    description: 'Classic Italian dessert with espresso and mascarpone',
    price: 7.00,
    category: 'Desserts',
    image: 'https://images.unsplash.com/photo-1712852426235-3ba938c56d4b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0aXJhbWlzdSUyMGRlc3NlcnQlMjBlbGVnYW50fGVufDF8fHx8MTc3MDU0MjU0NHww&ixlib=rb-4.1.0&q=80&w=1080',
    tags: ['Classic', 'Coffee-flavored'],
  },
  
  // Breakfast
  {
    id: '10',
    name: 'French Croissant',
    description: 'Buttery, flaky pastry baked fresh daily',
    price: 3.75,
    category: 'Breakfast',
    image: 'https://images.unsplash.com/photo-1737700088850-d0b53f9d39ec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcm9pc3NhbnQlMjBicmVha2Zhc3QlMjBwYXN0cnl8ZW58MXx8fHwxNzcwNTQyNTQzfDA&ixlib=rb-4.1.0&q=80&w=1080',
    tags: ['Fresh', 'Buttery'],
  },
  {
    id: '11',
    name: 'Avocado Toast',
    description: 'Smashed avocado on sourdough with cherry tomatoes',
    price: 8.50,
    category: 'Breakfast',
    image: 'https://images.unsplash.com/photo-1561517146-dfbd99b0c14d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdm9jYWRvJTIwdG9hc3QlMjBicmVha2Zhc3QlMjBoZWFsdGh5fGVufDF8fHx8MTc3MDU0MjU0M3ww&ixlib=rb-4.1.0&q=80&w=1080',
    tags: ['Vegan', 'Healthy', 'Popular'],
  },
  
  // Combos
  {
    id: '12',
    name: 'Morning Boost',
    description: 'Latte + Croissant combo',
    price: 7.50,
    category: 'Combos',
    image: 'https://images.unsplash.com/photo-1677406908796-17d372b18aec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYXR0ZSUyMGNvZmZlZSUyMGFydCUyMGFlc3RoZXRpY3xlbnwxfHx8fDE3NzA1NDI1NDF8MA&ixlib=rb-4.1.0&q=80&w=1080',
    tags: ['Value', 'Popular'],
  },
  {
    id: '13',
    name: 'Sweet Afternoon',
    description: 'Any dessert + Coffee of your choice',
    price: 10.00,
    category: 'Combos',
    image: 'https://images.unsplash.com/photo-1654921913191-f535f8978768?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaG9jb2xhdGUlMjBjYWtlJTIwZGVzc2VydCUyMGNhZmV8ZW58MXx8fHwxNzcwNTM3NDIxfDA&ixlib=rb-4.1.0&q=80&w=1080',
    tags: ['Value', 'Sweet'],
  },
];

export const reviews: Review[] = [
  {
    id: '1',
    userName: 'Sarah Chen',
    rating: 5,
    comment: 'Best coffee in town! The aesthetic is absolutely stunning and the staff is so friendly. My go-to spot for morning coffee.',
    date: new Date('2026-02-01'),
    image: 'https://images.unsplash.com/photo-1677406908796-17d372b18aec?w=400',
  },
  {
    id: '2',
    userName: 'Marcus Thompson',
    rating: 5,
    comment: 'The avocado toast is incredible, and the ambiance is perfect for working. Great WiFi too!',
    date: new Date('2026-01-28'),
  },
  {
    id: '3',
    userName: 'Emma Rodriguez',
    rating: 4,
    comment: 'Love the cozy vibes and the matcha latte is amazing. Sometimes gets a bit crowded on weekends.',
    date: new Date('2026-01-25'),
    image: 'https://images.unsplash.com/photo-1708572727896-117b5ea25a86?w=400',
  },
  {
    id: '4',
    userName: 'David Kim',
    rating: 5,
    comment: 'Perfect spot for a date or catching up with friends. The tiramisu is to die for!',
    date: new Date('2026-01-20'),
  },
];

export const mockUser: User = {
  id: 'user-1',
  name: 'Alex Johnson',
  email: 'alex.johnson@email.com',
  phone: '+1 (555) 123-4567',
  loyaltyPoints: 450,
  orderHistory: [],
  reservations: [],
  favorites: ['1', '6', '8', '11'],
};
