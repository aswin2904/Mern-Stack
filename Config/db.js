let mongoose = require("mongoose");
const Product = require("../Model/productSchema");

const starterProducts = [
  { name: "Wireless Headphones", description: "Immersive wireless audio with soft cushions and all-day comfort.", price: 129.99, stock: 18, category: "Audio", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80" },
  { name: "Classic Smart Watch", description: "A refined everyday smartwatch for fitness, calls and notifications.", price: 189.99, stock: 12, category: "Wearables", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80" },
  { name: "Minimal Desk Lamp", description: "Warm adjustable lighting in a clean, modern silhouette.", price: 74.50, stock: 24, category: "Home", image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=80" },
  { name: "Everyday Camera", description: "Compact mirrorless performance for travel and everyday stories.", price: 649.00, stock: 7, category: "Cameras", image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=80" },
  { name: "Running Essentials", description: "Lightweight running shoes designed for responsive daily movement.", price: 96.00, stock: 20, category: "Lifestyle", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80" },
  { name: "Leather Backpack", description: "A durable everyday backpack with a timeless leather finish.", price: 145.00, stock: 10, category: "Accessories", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=80" },
  { name: "Portable Speaker", description: "Room-filling sound in a compact, splash-resistant design.", price: 89.99, stock: 16, category: "Audio", image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=900&q=80" },
  { name: "Modern Sunglasses", description: "UV protection and a polished silhouette for sunny days.", price: 58.00, stock: 30, category: "Accessories", image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=900&q=80" }
];

const additionalProducts = [
  { name: "Ceramic Coffee Set", description: "A durable stoneware set for a slower, more considered coffee ritual.", price: 42.00, stock: 22, category: "Kitchen", image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=900&q=80" },
  { name: "Linen Journal", description: "A cloth-bound notebook for notes, plans and everyday ideas.", price: 24.00, stock: 35, category: "Books", image: "https://images.unsplash.com/photo-1531346878377-a5be20888e57?auto=format&fit=crop&w=900&q=80" },
  { name: "Everyday Yoga Mat", description: "A supportive, grippy mat for stretching and daily movement.", price: 54.00, stock: 17, category: "Fitness", image: "https://images.unsplash.com/photo-1592432678016-e910b452f9a2?auto=format&fit=crop&w=900&q=80" },
  { name: "Daily Care Set", description: "A simple personal-care kit made for an easy morning routine.", price: 38.00, stock: 20, category: "Personal Care", image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=900&q=80" }
];

const connectDB = async () => {
  await mongoose
    .connect(process.env.MONGO_URL)
    .then(async () => {
      console.log("Database connected successfully");
      const count = await Product.countDocuments();
      if (count === 0) {
        await Product.insertMany([...starterProducts, ...additionalProducts]);
        console.log("Starter products added");
      } else {
        const existingProducts = await Product.find({
          name: { $in: additionalProducts.map((product) => product.name) }
        }).select("name").lean();
        const existingNames = new Set(existingProducts.map((product) => product.name));
        const missingProducts = additionalProducts.filter((product) => !existingNames.has(product.name));
        if (missingProducts.length) {
          await Product.insertMany(missingProducts);
          console.log("Additional product categories added");
        }
      }
    })
    .catch((err) => {
      console.log("Mongodb error", err);
    });
};
module.exports = connectDB;