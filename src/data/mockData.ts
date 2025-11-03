export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;
  rating: number;
  reviews: number;
  description: string;
}

export const products: Product[] = [
  {
    id: 1,
    name: 'Wireless Headphones',
    price: 149.99,
    image: 'https://images.unsplash.com/photo-1713618651165-a3cf7f85506c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBoZWFkcGhvbmVzfGVufDF8fHx8MTc2MjAzNjQ3MHww&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Electronics',
    rating: 4.5,
    reviews: 128,
    description: 'Premium wireless headphones with noise cancellation and 30-hour battery life. Experience crystal-clear sound quality with deep bass and comfortable over-ear design.'
  },
  {
    id: 2,
    name: 'Luxury Watch',
    price: 299.99,
    image: 'https://images.unsplash.com/photo-1580139706250-bf6c93772b48?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHlsaXNoJTIwd2F0Y2h8ZW58MXx8fHwxNzYyMDkwMDg4fDA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Accessories',
    rating: 4.8,
    reviews: 89,
    description: 'Elegant timepiece with stainless steel band and water resistance. Perfect blend of style and functionality for any occasion.'
  },
  {
    id: 3,
    name: 'Premium Sneakers',
    price: 179.99,
    image: 'https://images.unsplash.com/photo-1656944227480-98180d2a5155?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbmVha2VycyUyMHNob2VzfGVufDF8fHx8MTc2MjA4NDk3OXww&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Men',
    rating: 4.6,
    reviews: 256,
    description: 'High-performance sneakers with advanced cushioning technology. Designed for both style and comfort with breathable materials.'
  },
  {
    id: 4,
    name: 'MacBook Pro',
    price: 1299.99,
    image: 'https://images.unsplash.com/photo-1511385348-a52b4a160dc2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYXB0b3AlMjBjb21wdXRlcnxlbnwxfHx8fDE3NjIwNDkzMDh8MA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Electronics',
    rating: 4.9,
    reviews: 412,
    description: 'Powerful laptop with M2 chip, stunning Retina display, and all-day battery life. Perfect for professionals and creators.'
  },
  {
    id: 5,
    name: 'Designer Dress',
    price: 189.99,
    image: 'https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21lbnMlMjBjbG90aGluZ3xlbnwxfHx8fDE3NjIxNTc1MDV8MA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Women',
    rating: 4.7,
    reviews: 167,
    description: 'Elegant designer dress with premium fabric and flattering silhouette. Perfect for special occasions and evening events.'
  },
  {
    id: 6,
    name: 'Casual Jacket',
    price: 129.99,
    image: 'https://images.unsplash.com/photo-1617137968427-85924c800a22?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZW5zJTIwZmFzaGlvbnxlbnwxfHx8fDE3NjIxNTc1MDZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Men',
    rating: 4.4,
    reviews: 203,
    description: 'Versatile casual jacket with modern fit and premium materials. Ideal for everyday wear and layering.'
  },
  {
    id: 7,
    name: 'Smart Watch',
    price: 249.99,
    image: 'https://images.unsplash.com/photo-1717295248494-937c3a5655b1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVjdHJvbmljcyUyMGdhZGdldHN8ZW58MXx8fHwxNzYyMDQzNjE4fDA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Electronics',
    rating: 4.6,
    reviews: 342,
    description: 'Advanced smartwatch with fitness tracking, heart rate monitor, and smartphone notifications. Stay connected on the go.'
  },
  {
    id: 8,
    name: 'Leather Bag',
    price: 159.99,
    image: 'https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21lbnMlMjBjbG90aGluZ3xlbnwxfHx8fDE3NjIxNTc1MDV8MA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Accessories',
    rating: 4.5,
    reviews: 145,
    description: 'Genuine leather bag with spacious interior and elegant design. Perfect for work or weekend outings.'
  },
  {
    id: 9,
    name: 'Digital Camera',
    price: 899.99,
    image: 'https://images.unsplash.com/photo-1579535984712-92fffbbaa266?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYW1lcmElMjBwaG90b2dyYXBoeXxlbnwxfHx8fDE3NjIwODk1MzZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Electronics',
    rating: 4.8,
    reviews: 267,
    description: 'Professional digital camera with 4K video recording and advanced autofocus. Capture stunning photos and videos with ease.'
  },
  {
    id: 10,
    name: 'Running Shoes',
    price: 139.99,
    image: 'https://images.unsplash.com/photo-1597892657493-6847b9640bac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxydW5uaW5nJTIwc2hvZXN8ZW58MXx8fHwxNzYyMTI5Njk1fDA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Sports',
    rating: 4.7,
    reviews: 312,
    description: 'Lightweight running shoes with superior cushioning and breathability. Designed for maximum performance and comfort.'
  },
  {
    id: 11,
    name: 'Travel Backpack',
    price: 89.99,
    image: 'https://images.unsplash.com/photo-1680039211156-66c721b87625?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYWNrcGFjayUyMGJhZ3xlbnwxfHx8fDE3NjIxMjIxNzl8MA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Accessories',
    rating: 4.5,
    reviews: 189,
    description: 'Durable travel backpack with multiple compartments and ergonomic design. Perfect for adventures and daily commutes.'
  },
  {
    id: 12,
    name: 'Smartphone Pro',
    price: 999.99,
    image: 'https://images.unsplash.com/photo-1697545806123-713146e305ff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFydHBob25lJTIwbW9iaWxlfGVufDF8fHx8MTc2MjA4MTAxNHww&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Electronics',
    rating: 4.9,
    reviews: 523,
    description: 'Latest smartphone with advanced camera system, powerful processor, and 5G connectivity. Experience cutting-edge technology.'
  },
  {
    id: 13,
    name: 'Designer Sunglasses',
    price: 199.99,
    image: 'https://images.unsplash.com/photo-1760446032400-506ec8963e6a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdW5nbGFzc2VzJTIwYWNjZXNzb3JpZXN8ZW58MXx8fHwxNzYyMTM2NzY0fDA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Accessories',
    rating: 4.6,
    reviews: 156,
    description: 'Stylish sunglasses with UV protection and polarized lenses. Premium quality frames for a sophisticated look.'
  },
  {
    id: 14,
    name: 'Winter Coat',
    price: 249.99,
    image: 'https://images.unsplash.com/photo-1542318418-572cbf7eb3be?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqYWNrZXQlMjBjb2F0fGVufDF8fHx8MTc2MjEwMjAyN3ww&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Women',
    rating: 4.8,
    reviews: 198,
    description: 'Warm winter coat with premium insulation and water-resistant fabric. Stay cozy and stylish in cold weather.'
  },
  {
    id: 15,
    name: 'Wireless Earbuds',
    price: 129.99,
    image: 'https://images.unsplash.com/photo-1606135185526-1bd767d76d65?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlYXJidWRzJTIwd2lyZWxlc3N8ZW58MXx8fHwxNzYyMDk4Mzk2fDA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Electronics',
    rating: 4.7,
    reviews: 421,
    description: 'Compact wireless earbuds with active noise cancellation and long battery life. Perfect for music lovers on the go.'
  },
  {
    id: 16,
    name: 'Luxury Perfume',
    price: 119.99,
    image: 'https://images.unsplash.com/photo-1607506740211-ff3d6b933dda?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXJmdW1lJTIwZnJhZ3JhbmNlfGVufDF8fHx8MTc2MjA4MzQ0Nnww&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Beauty',
    rating: 4.5,
    reviews: 234,
    description: 'Sophisticated fragrance with long-lasting notes. Elegant bottle design and premium quality scent for any occasion.'
  },
  {
    id: 17,
    name: 'Tablet Pro',
    price: 699.99,
    image: 'https://images.unsplash.com/photo-1672239069328-dd1535c0d78a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0YWJsZXQlMjBkZXZpY2V8ZW58MXx8fHwxNzYyMDkzNTU3fDA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Electronics',
    rating: 4.8,
    reviews: 287,
    description: 'High-performance tablet with stunning display and powerful processor. Perfect for work, entertainment, and creativity.'
  },
  {
    id: 18,
    name: 'Designer Handbag',
    price: 349.99,
    image: 'https://images.unsplash.com/photo-1751522937993-46b83342398b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYW5kYmFnJTIwcHVyc2V8ZW58MXx8fHwxNzYyMTQ5Mzg0fDA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Women',
    rating: 4.9,
    reviews: 178,
    description: 'Luxurious designer handbag with premium leather and elegant hardware. A timeless accessory for the modern woman.'
  },
  {
    id: 19,
    name: 'Graphic T-Shirt',
    price: 39.99,
    image: 'https://images.unsplash.com/photo-1759572095329-1dcf9522762b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0c2hpcnQlMjBjbG90aGluZ3xlbnwxfHx8fDE3NjIwODA2Nzd8MA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Men',
    rating: 4.3,
    reviews: 412,
    description: 'Comfortable cotton t-shirt with unique graphic design. Perfect for casual everyday wear with great quality fabric.'
  },
  {
    id: 20,
    name: 'Leather Boots',
    price: 219.99,
    image: 'https://images.unsplash.com/photo-1744814917810-269fbf29ca00?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib290cyUyMHNob2VzfGVufDF8fHx8MTc2MjE0MjgyNXww&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Women',
    rating: 4.7,
    reviews: 156,
    description: 'Premium leather boots with comfortable fit and durable construction. Stylish footwear for all seasons.'
  },
  {
    id: 21,
    name: 'Gaming Console',
    price: 499.99,
    image: 'https://images.unsplash.com/photo-1580234797602-22c37b2a6230?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYW1pbmclMjBjb25zb2xlfGVufDF8fHx8MTc2MjE0NzcwNHww&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Electronics',
    rating: 4.9,
    reviews: 634,
    description: 'Next-generation gaming console with stunning graphics and fast loading times. Ultimate entertainment experience for gamers.'
  },
  {
    id: 22,
    name: 'Gold Necklace',
    price: 279.99,
    image: 'https://images.unsplash.com/photo-1668718003259-650efe62fbca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqZXdlbHJ5JTIwYWNjZXNzb3JpZXN8ZW58MXx8fHwxNzYyMTE4OTUyfDA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Jewelry',
    rating: 4.8,
    reviews: 98,
    description: 'Elegant gold necklace with delicate chain and beautiful pendant. Perfect gift for special occasions.'
  },
  {
    id: 23,
    name: 'Toy Building Blocks',
    price: 49.99,
    image: 'https://images.unsplash.com/photo-1545558014-8692077e9b5c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxraWRzJTIwdG95c3xlbnwxfHx8fDE3NjIwNjk2MjV8MA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Kids',
    rating: 4.6,
    reviews: 324,
    description: 'Educational building blocks set for creative play. Safe, colorful, and perfect for developing motor skills.'
  },
  {
    id: 24,
    name: 'Decorative Vase',
    price: 69.99,
    image: 'https://images.unsplash.com/photo-1616046229478-9901c5536a45?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob21lJTIwZGVjb3J8ZW58MXx8fHwxNzYyMDk4OTg3fDA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Home',
    rating: 4.4,
    reviews: 87,
    description: 'Modern decorative vase with elegant design. Perfect centerpiece for adding style to any room.'
  },
  {
    id: 25,
    name: 'Yoga Mat',
    price: 44.99,
    image: 'https://images.unsplash.com/photo-1602211844066-d3bb556e983b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcG9ydHMlMjBlcXVpcG1lbnR8ZW58MXx8fHwxNzYyMDc1NjIzfDA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Sports',
    rating: 4.5,
    reviews: 267,
    description: 'Non-slip yoga mat with excellent cushioning. Eco-friendly material perfect for yoga and fitness exercises.'
  },
  {
    id: 26,
    name: 'Makeup Set',
    price: 89.99,
    image: 'https://images.unsplash.com/photo-1602260395251-0fe691861b56?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWF1dHklMjBjb3NtZXRpY3N8ZW58MXx8fHwxNzYyMTE4NTIyfDA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Beauty',
    rating: 4.7,
    reviews: 345,
    description: 'Complete makeup set with essential products. High-quality cosmetics for creating beautiful looks.'
  }
];

export interface Order {
  id: string;
  date: string;
  total: number;
  status: 'Pending' | 'Shipped' | 'Delivered';
  items: { name: string; quantity: number; price: number }[];
}

export const mockOrders: Order[] = [
  {
    id: 'ORD-1001',
    date: '2025-10-28',
    total: 449.98,
    status: 'Delivered',
    items: [
      { name: 'Wireless Headphones', quantity: 1, price: 149.99 },
      { name: 'Luxury Watch', quantity: 1, price: 299.99 }
    ]
  },
  {
    id: 'ORD-1002',
    date: '2025-10-30',
    total: 179.99,
    status: 'Shipped',
    items: [
      { name: 'Premium Sneakers', quantity: 1, price: 179.99 }
    ]
  },
  {
    id: 'ORD-1003',
    date: '2025-11-01',
    total: 189.99,
    status: 'Pending',
    items: [
      { name: 'Designer Dress', quantity: 1, price: 189.99 }
    ]
  }
];
