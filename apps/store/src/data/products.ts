export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  rating: number;
  reviews: number;
  inStock: boolean;
  badge?: string;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Wireless Bluetooth Headphones",
    description: "Premium sound quality with active noise cancellation",
    price: 89.99,
    originalPrice: 129.99,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop",
    category: "Electronics",
    rating: 4.5,
    reviews: 234,
    inStock: true,
    badge: "Sale"
  },
  {
    id: 2,
    name: "Smart Watch Pro",
    description: "Track your fitness and stay connected",
    price: 199.99,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop",
    category: "Electronics",
    rating: 4.8,
    reviews: 567,
    inStock: true,
    badge: "New"
  },
  {
    id: 3,
    name: "Organic Coffee Beans",
    description: "Premium arabica beans from Colombia",
    price: 24.99,
    image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=400&h=400&fit=crop",
    category: "Food",
    rating: 4.7,
    reviews: 189,
    inStock: true
  },
  {
    id: 4,
    name: "Running Shoes Ultra",
    description: "Lightweight and comfortable for long runs",
    price: 149.99,
    originalPrice: 179.99,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop",
    category: "Sports",
    rating: 4.6,
    reviews: 423,
    inStock: true,
    badge: "Popular"
  },
  {
    id: 5,
    name: "Minimalist Backpack",
    description: "Water-resistant with laptop compartment",
    price: 79.99,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=400&fit=crop",
    category: "Accessories",
    rating: 4.4,
    reviews: 156,
    inStock: true
  },
  {
    id: 6,
    name: "Ceramic Plant Pot Set",
    description: "Modern design for indoor plants",
    price: 34.99,
    image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=400&h=400&fit=crop",
    category: "Home",
    rating: 4.3,
    reviews: 89,
    inStock: false
  },
  {
    id: 7,
    name: "Mechanical Keyboard",
    description: "RGB backlit with cherry switches",
    price: 129.99,
    image: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=400&h=400&fit=crop",
    category: "Electronics",
    rating: 4.9,
    reviews: 678,
    inStock: true,
    badge: "Best Seller"
  },
  {
    id: 8,
    name: "Yoga Mat Premium",
    description: "Extra thick with carrying strap",
    price: 49.99,
    image: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400&h=400&fit=crop",
    category: "Sports",
    rating: 4.5,
    reviews: 234,
    inStock: true
  },
  {
    id: 9,
    name: "Stainless Steel Water Bottle",
    description: "Keeps drinks cold for 24 hours",
    price: 29.99,
    originalPrice: 39.99,
    image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&h=400&fit=crop",
    category: "Accessories",
    rating: 4.6,
    reviews: 345,
    inStock: true,
    badge: "Sale"
  },
  {
    id: 10,
    name: "Wireless Charging Pad",
    description: "Fast charging for all Qi devices",
    price: 39.99,
    image: "https://images.unsplash.com/photo-1586816879360-004f5b0c51e5?w=400&h=400&fit=crop",
    category: "Electronics",
    rating: 4.2,
    reviews: 167,
    inStock: true
  },
  {
    id: 11,
    name: "Scented Candle Collection",
    description: "Set of 3 hand-poured soy candles",
    price: 44.99,
    image: "https://images.unsplash.com/photo-1602028915047-37269d1a73f7?w=400&h=400&fit=crop",
    category: "Home",
    rating: 4.7,
    reviews: 123,
    inStock: true
  },
  {
    id: 12,
    name: "Leather Wallet",
    description: "Genuine leather with RFID protection",
    price: 59.99,
    image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=400&h=400&fit=crop",
    category: "Accessories",
    rating: 4.4,
    reviews: 278,
    inStock: true
  }
];

export const categories = [
  "All",
  "Electronics",
  "Sports",
  "Home",
  "Food",
  "Accessories"
];
