const mongoose = require('mongoose');
const Product = require('../modules/products/product.model');
const connectDB = require('../config/database');

const products = [
  {
    name: 'Smart Thermostat Pro',
    description: 'Advanced climate control',
    price: 299,
    stock: 50,
    images: ['https://images.unsplash.com/photo-1747224317348-887f7ed01d34'],
    category: 'Thermostat'
  },
  {
    name: 'Voice Assistant Hub',
    description: 'Central smart home controller',
    price: 199,
    stock: 30,
    images: ['https://images.unsplash.com/photo-1760088348190-023af514df23'],
    category: 'Hub'
  },
  {
    name: 'HD Security Camera',
    description: '24/7 monitoring',
    price: 149,
    stock: 100,
    images: ['https://images.unsplash.com/photo-1713857297379-6fc26e70f581'],
    category: 'Security'
  },
  {
    name: 'Smart Light Bulbs (4-pack)',
    description: 'Voice controlled lighting',
    price: 49,
    stock: 200,
    images: ['https://images.unsplash.com/photo-1558618047-3c8c76bbb17e?w=400'],
    category: 'Lighting'
  },
  {
    name: 'Smart Door Lock',
    description: 'Keyless entry',
    price: 179,
    stock: 25,
    images: ['https://images.unsplash.com/photo-1585414754513-52b6a1815e3d?w=400'],
    category: 'Security'
  },
  {
    name: 'Wireless Doorbell',
    description: 'Video calling doorbell',
    price: 89,
    stock: 75,
    images: ['https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400'],
    category: 'Doorbell'
  },
  {
    name: 'Motion Sensor',
    description: 'Smart motion detection',
    price: 35,
    stock: 150,
    images: ['https://images.unsplash.com/photo-1613360664399-562ebd877a6b?w=400'],
    category: 'Sensor'
  },
  {
    name: 'Smoke Detector',
    description: 'Smart fire safety',
    price: 79,
    stock: 60,
    images: ['https://images.unsplash.com/photo-1586821188383-52b6a1815e3d?w=400'],
    category: 'Safety'
  },
  {
    name: 'Water Sensor',
    description: 'Leak detection',
    price: 59,
    stock: 80,
    images: ['https://images.unsplash.com/photo-1564066113731-a7049e4a8f17?w=400'],
    category: 'Sensor'
  },
  {
    name: 'Garage Controller',
    description: 'Remote garage access',
    price: 129,
    stock: 40,
    images: ['https://images.unsplash.com/photo-1603398939598-e3e694e6d4fb?w=400'],
    category: 'Garage'
  },
  {
    name: 'Curtain Motor',
    description: 'Automated curtains',
    price: 99,
    stock: 35,
    images: ['https://images.unsplash.com/photo-1554224154-a1c8a3173b14?w=400'],
    category: 'Curtain'
  },
  {
    name: 'Energy Monitor',
    description: 'Power consumption tracker',
    price: 69,
    stock: 90,
    images: ['https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400'],
    category: 'Energy'
  },
  {
    name: 'Robot Vacuum',
    description: 'Autonomous cleaning',
    price: 399,
    stock: 20,
    images: ['https://images.unsplash.com/photo-1583394838336-acd977736f90?w=400'],
    category: 'Cleaning'
  },
  {
    name: 'Smart Speaker',
    description: 'Voice controlled music',
    price: 129,
    stock: 120,
    images: ['https://images.unsplash.com/photo-1585282350464-622a82f8df79?w=400'],
    category: 'Audio'
  },
  {
    name: 'Air Purifier',
    description: 'Smart air quality',
    price: 249,
    stock: 45,
    images: ['https://images.unsplash.com/photo-1581635840438-05bb22e435ab?w=400'],
    category: 'Air'
  }
];

async function seed() {
  try {
    const { connectMongo } = require('../config/database');
    await connectMongo();
    console.log('Connected to DB');
    
    await Product.deleteMany({});
    console.log('Deleted old products');
    
    await Product.insertMany(products);
    console.log('Inserted', products.length, 'products');
    
    console.log('Seeding complete!');
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

seed();

