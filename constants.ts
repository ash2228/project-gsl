
import { Product } from './types';

export const CATEGORIES = [
  'Electronics',
  'Fashion',
  'Home & Kitchen',
  'Beauty',
  'Books',
  'Sports',
  'Toys',
  'Automotive'
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'iPhone 15 Pro Max',
    price: 1199,
    category: 'Electronics',
    stock: 25,
    description: 'The latest flagship from Apple with titanium finish.',
    createdAt: Date.now() - 1000 * 60 * 60 * 24
  },
  {
    id: '2',
    name: 'Sony WH-1000XM5',
    price: 349,
    category: 'Electronics',
    stock: 50,
    description: 'Industry-leading noise cancelling wireless headphones.',
    createdAt: Date.now() - 1000 * 60 * 60 * 48
  },
  {
    id: '3',
    name: 'Nike Air Max 270',
    price: 160,
    category: 'Fashion',
    stock: 120,
    description: 'Classic lifestyle sneakers with max air cushioning.',
    createdAt: Date.now() - 1000 * 60 * 60 * 72
  },
  {
    id: '4',
    name: 'Hydro Flask 32oz',
    price: 44.95,
    category: 'Home & Kitchen',
    stock: 200,
    description: 'Insulated stainless steel water bottle.',
    createdAt: Date.now() - 1000 * 60 * 60 * 96
  },
  {
    id: '5',
    name: 'Mechanical Keyboard K4',
    price: 99,
    category: 'Electronics',
    stock: 15,
    description: 'Compact wireless mechanical keyboard for Mac/Windows.',
    createdAt: Date.now() - 1000 * 60 * 60 * 120
  },
  {
    id: '6',
    name: 'Leather Messenger Bag',
    price: 185,
    category: 'Fashion',
    stock: 45,
    description: 'Handcrafted genuine leather bag for professionals.',
    createdAt: Date.now() - 1000 * 60 * 60 * 144
  },
  {
    id: '7',
    name: 'Smart Watch Series 9',
    price: 399,
    category: 'Electronics',
    stock: 60,
    description: 'Powerful health monitoring and connectivity.',
    createdAt: Date.now() - 1000 * 60 * 60 * 168
  },
  {
    id: '8',
    name: 'Epresso Machine XL',
    price: 599,
    category: 'Home & Kitchen',
    stock: 8,
    description: 'Barista-quality espresso at the touch of a button.',
    createdAt: Date.now() - 1000 * 60 * 60 * 192
  }
];
