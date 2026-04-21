export interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
  stockCount: number;
  addedDate: Date;
  rating: number;
  imgUrl?: string;
}

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'Laptop',
    price: 55000,
    description: 'High performance laptop',
    stockCount: 5,
    addedDate: new Date(Date.now() - 1000 * 60 * 2),
    rating: 3,
    imgUrl:"https://www.apple.com/v/macbook-pro/ax/images/overview/welcome/hero_endframe__fwev9ebh42mq_xlarge.jpg"
  },
  {
    id: 2,
    name: 'Phone',
    price: 20000,
    description: 'Smartphone device',
    stockCount: 20,
    addedDate: new Date(Date.now() - 1000 * 60 * 60),
    rating: 4,
    imgUrl:"https://www.mobileana.com/wp-content/uploads/2025/06/Apple-iPhone-17-Pro-Max-Cosmic-Orange.webp"
  },
  {
    id: 3,
    name: 'Headphones',
    price: 3000,
    description: 'Noise cancelling',
    stockCount: 2,
    addedDate: new Date(Date.now() - 1000 * 60 * 10),
    rating: 2,
    imgUrl:"https://www.mophie.com/cdn/shop/files/401316654_Hero.jpg?v=1763353431"
  },
  {
    id: 4,
    name: 'Keyboard',
    price: 1500,
    description: 'Mechanical keyboard',
    stockCount: 15,
    addedDate: new Date(),
    rating: 5,
    imgUrl:"https://i.pinimg.com/236x/9d/a8/1d/9da81d6d9459ba001568d73ef57dd988.jpg"
  },
  {
    id: 5,
    name: 'Mouse',
    price: 700,
    description: 'Wireless mouse',
    stockCount: 25,
    addedDate: new Date(),
    rating: 4,
    imgUrl:"https://gamergirls.com.au/cdn/shop/products/S5e84daae5f634d1b91a949aed0961756m.webp?v=1662200300&width=1445"
  },
  {
    id: 6,
    name: 'Monitor',
    price: 12000,
    description: '24 inch display',
    stockCount: 3,
    addedDate: new Date(),
    rating: 3,
    imgUrl:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTgGGewWYZgq3yYLmMqUX25JVZFxC25rBYmfw&s"
  },
  {
    id: 7,
    name: 'Tablet',
    price: 18000,
    description: 'Android tablet',
    stockCount: 8,
    addedDate: new Date(),
    rating: 4,
    imgUrl:"https://in.static.webuy.com/product_images/Computing/Apple%20iPad/SAPPIP2377128GSGWIFC_l.jpg"
  },
  {
    id: 8,
    name: 'Speaker',
    price: 4000,
    description: 'Bluetooth speaker',
    stockCount: 12,
    addedDate: new Date(),
    rating: 5,
    imgUrl:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRD-n2-1UkHTTqxxg5d_PI4lY2AxQCX1gPt4g&s"
  },
  {
    id: 9,
    name: 'Camera',
    price: 45000,
    description: 'DSLR camera',
    stockCount: 6,
    addedDate: new Date(),
    rating: 5,
    imgUrl:"https://cdn.mos.cms.futurecdn.net/ubcLwYk8iEPrGv3HtYpgnJ-1920-80.jpg"
  },
  {
    id: 10,
    name: 'Charger',
    price: 500,
    description: 'Fast charger',
    stockCount: 50,
    addedDate: new Date(),
    rating: 3,
    imgUrl:"https://shopbucket.in/cdn/shop/files/18w.png?v=1756732217"
  },
  {
    id: 11,
    name: 'Power Bank',
    price: 1200,
    description: '10000mAh',
    stockCount: 18,
    addedDate: new Date(),
    rating: 4,
    imgUrl:"https://www.lifelongindiaonline.com/cdn/shop/files/1_-_2024-10-21T152502.834_3ccb7d8d-a6be-4983-99a0-c650da7edcd4.jpg?v=1752144941&width=940"
  },
  {
    id: 12,
    name: 'Smart Watch',
    price: 7000,
    description: 'Fitness tracking',
    stockCount: 10,
    addedDate: new Date(),
    rating: 4,
    imgUrl:"https://media-ik.croma.com/prod/https://media.tatacroma.com/Croma%20Assets/Communication/Wearable%20Devices/Images/309464_0_xfycpd.png"
  },
  {
    id: 13,
    name: 'Printer',
    price: 9000,
    description: 'All-in-one printer',
    stockCount: 4,
    addedDate: new Date(),
    rating: 3,
    imgUrl:"https://cdn.jiostore.online/v2/jmd-asp/jdprod/wrkr/products/pictures/item/free/original/hp/491998480/0/MSEijcGhfv-Cmdw68ZbgLG-HP-Smart-Tank-AIO-Printerr-491998480-i-1-1200Wx1200H.jpeg"
  },
  {
    id: 14,
    name: 'Router',
    price: 2500,
    description: 'WiFi router',
    stockCount: 7,
    addedDate: new Date(),
    rating: 4,
    imgUrl:"https://dealcliq.com/cdn/shop/files/71mCbhfOTJL._AC_SL1500.jpg?v=1769276629&width=713"
  },
  {
    id: 15,
    name: 'SSD',
    price: 6000,
    description: '512GB SSD',
    stockCount: 9,
    addedDate: new Date(),
    rating: 5,
    imgUrl:"https://i.dell.com/is/image/DellContent/content/dam/ss2/product-images/esupport/esupport-pages/internal-ssd-sata-m2-nvme-comparison.png"
  },
  {
    id: 16,
    name: 'Hard Disk',
    price: 4500,
    description: '1TB HDD',
    stockCount: 11,
    addedDate: new Date(),
    rating: 4,
    imgUrl:"https://brandiinnovation.com/wp-content/uploads/2024/02/Consistent-1TB-Surveillance-Hard-Disk-with-2-Year-Warranty.jpg"
  }
];