export interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
  stockCount: number;
  addedDate: Date;
  rating: number;
}

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'Laptop',
    price: 55000,
    description: 'High performance laptop',
    stockCount: 5,
    addedDate: new Date(Date.now() - 1000 * 60 * 2),
    rating: 3
  },
  {
    id: 2,
    name: 'Phone',
    price: 20000,
    description: 'Smartphone device',
    stockCount: 20,
    addedDate: new Date(Date.now() - 1000 * 60 * 60),
    rating: 4
  },
  {
    id: 3,
    name: 'Headphones',
    price: 3000,
    description: 'Noise cancelling',
    stockCount: 2,
    addedDate: new Date(Date.now() - 1000 * 60 * 10),
    rating: 2
  },
  {
    id: 4,
    name: 'Keyboard',
    price: 1500,
    description: 'Mechanical keyboard',
    stockCount: 15,
    addedDate: new Date(),
    rating: 5
  },
  {
    id: 5,
    name: 'Mouse',
    price: 700,
    description: 'Wireless mouse',
    stockCount: 25,
    addedDate: new Date(),
    rating: 4
  },
  {
    id: 6,
    name: 'Monitor',
    price: 12000,
    description: '24 inch display',
    stockCount: 3,
    addedDate: new Date(),
    rating: 3
  },
  {
    id: 7,
    name: 'Tablet',
    price: 18000,
    description: 'Android tablet',
    stockCount: 8,
    addedDate: new Date(),
    rating: 4
  },
  {
    id: 8,
    name: 'Speaker',
    price: 4000,
    description: 'Bluetooth speaker',
    stockCount: 12,
    addedDate: new Date(),
    rating: 5
  },
  {
    id: 9,
    name: 'Camera',
    price: 45000,
    description: 'DSLR camera',
    stockCount: 6,
    addedDate: new Date(),
    rating: 5
  },
  {
    id: 10,
    name: 'Charger',
    price: 500,
    description: 'Fast charger',
    stockCount: 50,
    addedDate: new Date(),
    rating: 3
  },
  {
    id: 11,
    name: 'Power Bank',
    price: 1200,
    description: '10000mAh',
    stockCount: 18,
    addedDate: new Date(),
    rating: 4
  },
  {
    id: 12,
    name: 'Smart Watch',
    price: 7000,
    description: 'Fitness tracking',
    stockCount: 10,
    addedDate: new Date(),
    rating: 4
  },
  {
    id: 13,
    name: 'Printer',
    price: 9000,
    description: 'All-in-one printer',
    stockCount: 4,
    addedDate: new Date(),
    rating: 3
  },
  {
    id: 14,
    name: 'Router',
    price: 2500,
    description: 'WiFi router',
    stockCount: 7,
    addedDate: new Date(),
    rating: 4
  },
  {
    id: 15,
    name: 'SSD',
    price: 6000,
    description: '512GB SSD',
    stockCount: 9,
    addedDate: new Date(),
    rating: 5
  },
  {
    id: 16,
    name: 'Hard Disk',
    price: 4500,
    description: '1TB HDD',
    stockCount: 11,
    addedDate: new Date(),
    rating: 4
  }
];