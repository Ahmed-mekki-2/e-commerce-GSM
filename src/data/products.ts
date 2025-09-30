import { Product } from '../types';

export const products: Product[] = [
  {
    id: '1',
    name: 'iPhone 15 Pro Max',
    price: 1199,
    originalPrice: 1299,
    image: 'https://images.pexels.com/photos/788946/pexels-photo-788946.jpeg?auto=compress&cs=tinysrgb&w=500',
    category: 'smartphones',
    brand: 'Apple',
    rating: 4.8,
    reviewCount: 324,
    description: 'The most advanced iPhone yet with titanium design and powerful A17 Pro chip.',
    features: ['6.7" Super Retina XDR display', 'A17 Pro chip', '48MP camera system', '5G connectivity'],
    inStock: true,
    isNew: true,
    isFeatured: true
  },
  {
    id: '2',
    name: 'MacBook Pro 16"',
    price: 2499,
    image: 'https://images.pexels.com/photos/18105/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=500',
    category: 'computers',
    brand: 'Apple',
    rating: 4.9,
    reviewCount: 156,
    description: 'Supercharged by M3 Pro and M3 Max chips for demanding workflows.',
    features: ['16" Liquid Retina XDR display', 'M3 Pro chip', 'Up to 22 hours battery', '18GB unified memory'],
    inStock: true,
    isFeatured: true
  },
  {
    id: '3',
    name: 'AirPods Pro 2nd Gen',
    price: 249,
    originalPrice: 299,
    image: 'https://images.pexels.com/photos/3780681/pexels-photo-3780681.jpeg?auto=compress&cs=tinysrgb&w=500',
    category: 'headphones',
    brand: 'Apple',
    rating: 4.7,
    reviewCount: 892,
    description: 'Active Noise Cancellation with up to 2x more noise cancelled than the previous generation.',
    features: ['Active Noise Cancellation', 'Transparency mode', 'Spatial audio', '30 hours total listening time'],
    inStock: true,
    isFeatured: true
  },
  {
    id: '4',
    name: 'Samsung Galaxy S24 Ultra',
    price: 1199,
    image: 'https://images.pexels.com/photos/8636797/pexels-photo-8636797.jpeg?auto=compress&cs=tinysrgb&w=500',
    category: 'smartphones',
    brand: 'Samsung',
    rating: 4.6,
    reviewCount: 445,
    description: 'The ultimate Galaxy experience with S Pen and advanced AI features.',
    features: ['6.8" Dynamic AMOLED display', 'Snapdragon 8 Gen 3', '200MP camera', 'S Pen included'],
    inStock: true,
    isNew: true
  },
  {
    id: '5',
    name: 'HP LaserJet Pro M404dn',
    price: 279,
    image: 'https://images.pexels.com/photos/4226269/pexels-photo-4226269.jpeg?auto=compress&cs=tinysrgb&w=500',
    category: 'printers',
    brand: 'HP',
    rating: 4.3,
    reviewCount: 123,
    description: 'Fast, reliable monochrome laser printer for small offices.',
    features: ['38 ppm print speed', 'Duplex printing', 'Ethernet connectivity', '250-sheet paper tray'],
    inStock: true
  },
  {
    id: '6',
    name: 'Logitech MX Master 3S',
    price: 99,
    originalPrice: 119,
    image: 'https://images.pexels.com/photos/2115257/pexels-photo-2115257.jpeg?auto=compress&cs=tinysrgb&w=500',
    category: 'accessories',
    brand: 'Logitech',
    rating: 4.8,
    reviewCount: 267,
    description: 'Advanced wireless mouse with ultra-fast scrolling and customizable buttons.',
    features: ['MagSpeed scrolling', '70-day battery life', 'Multi-device connectivity', 'Ergonomic design'],
    inStock: true
  },
  {
    id: '7',
    name: 'Mechanical Gaming Keyboard',
    price: 149,
    image: 'https://images.pexels.com/photos/2115257/pexels-photo-2115257.jpeg?auto=compress&cs=tinysrgb&w=500',
    category: 'accessories',
    brand: 'Corsair',
    rating: 4.5,
    reviewCount: 189,
    description: 'RGB mechanical gaming keyboard with Cherry MX switches.',
    features: ['Cherry MX Red switches', 'RGB backlighting', 'USB-C connectivity', 'Aluminum frame'],
    inStock: true
  },
  {
    id: '8',
    name: 'iPhone 15 Leather Case',
    price: 59,
    image: 'https://images.pexels.com/photos/4158/apple-iphone-smartphone-desk.jpg?auto=compress&cs=tinysrgb&w=500',
    category: 'accessories',
    brand: 'Apple',
    rating: 4.4,
    reviewCount: 78,
    description: 'Premium leather case designed specifically for iPhone 15.',
    features: ['Genuine leather', 'Perfect fit', 'Wireless charging compatible', 'Multiple colors'],
    inStock: true
  },
  {
    id: '9',
    name: 'Dell XPS 15',
    price: 1899,
    image: 'https://images.pexels.com/photos/18105/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=500',
    category: 'computers',
    brand: 'Dell',
    rating: 4.6,
    reviewCount: 234,
    description: 'Premium laptop with stunning InfinityEdge display and powerful performance.',
    features: ['15.6" 4K OLED display', 'Intel Core i7', 'NVIDIA RTX 4060', '32GB RAM'],
    inStock: true
  },
  {
    id: '10',
    name: 'Sony WH-1000XM5',
    price: 399,
    originalPrice: 449,
    image: 'https://images.pexels.com/photos/3780681/pexels-photo-3780681.jpeg?auto=compress&cs=tinysrgb&w=500',
    category: 'headphones',
    brand: 'Sony',
    rating: 4.7,
    reviewCount: 512,
    description: 'Industry-leading noise canceling headphones with exceptional sound quality.',
    features: ['Industry-leading noise canceling', '30-hour battery life', 'Multipoint connection', 'Quick charge'],
    inStock: true
  }
];

export const categories = [
  { id: 'all', name: 'All Products', count: products.length },
  { id: 'smartphones', name: 'Smartphones', count: products.filter(p => p.category === 'smartphones').length },
  { id: 'computers', name: 'Computers', count: products.filter(p => p.category === 'computers').length },
  { id: 'headphones', name: 'Headphones', count: products.filter(p => p.category === 'headphones').length },
  { id: 'printers', name: 'Printers', count: products.filter(p => p.category === 'printers').length },
  { id: 'accessories', name: 'Accessories', count: products.filter(p => p.category === 'accessories').length }
];

export const brands = ['All', 'Apple', 'Samsung', 'HP', 'Logitech', 'Corsair', 'Dell', 'Sony'];