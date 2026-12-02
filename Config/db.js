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
  { name: "Daily Care Set", description: "A simple personal-care kit made for an easy morning routine.", price: 38.00, stock: 20, category: "Personal Care", image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=900&q=80" },
  { name: "Studio Wireless Headphones", description: "Balanced sound and plush ear cushions for everyday listening.", price: 159.99, stock: 14, category: "Audio", image: "https://images.unsplash.com/photo-1484704849700-f032a568e944?auto=format&fit=crop&w=900&q=80" },
  { name: "Compact Bluetooth Earbuds", description: "Lightweight wireless earbuds with a pocket-sized charging case.", price: 69.99, stock: 25, category: "Audio", image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=900&q=80" },
  { name: "Active Fitness Watch", description: "Track daily activity, workouts and notifications on a clear display.", price: 119.99, stock: 13, category: "Wearables", image: "https://images.unsplash.com/photo-1546868871-7041f2c55e12?auto=format&fit=crop&w=900&q=80" },
  { name: "Classic Leather Watch Band", description: "A comfortable leather strap for a polished everyday look.", price: 34.00, stock: 30, category: "Wearables", image: "https://images.unsplash.com/photo-1434494878577-86c23bcb06b9?auto=format&fit=crop&w=900&q=80" },
  { name: "Woven Cotton Throw", description: "A soft, textured throw that adds warmth to a sofa or reading chair.", price: 68.00, stock: 18, category: "Home", image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=900&q=80" },
  { name: "Sculptural Ceramic Vase", description: "A simple ceramic accent piece for fresh stems or open shelving.", price: 39.50, stock: 16, category: "Home", image: "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=900&q=80" },
  { name: "Compact Travel Tripod", description: "A lightweight, foldable tripod for steady photos at home or away.", price: 59.00, stock: 11, category: "Cameras", image: "https://images.unsplash.com/photo-1502920917128-1c1b6a8724cf?auto=format&fit=crop&w=900&q=80" },
  { name: "Camera Sling Bag", description: "A padded, easy-access sling for carrying a camera and daily essentials.", price: 78.00, stock: 9, category: "Cameras", image: "https://images.unsplash.com/photo-1510127034890-5bd6d6c1ae2f?auto=format&fit=crop&w=900&q=80" },
  { name: "Everyday Canvas Sneakers", description: "Versatile low-top sneakers with a comfortable canvas upper.", price: 72.00, stock: 20, category: "Lifestyle", image: "https://images.unsplash.com/photo-1460353581641-870dfd472ad1?auto=format&fit=crop&w=900&q=80" },
  { name: "Stainless Water Bottle", description: "A reusable bottle with a clean profile for commutes and day trips.", price: 29.00, stock: 28, category: "Lifestyle", image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=900&q=80" },
  { name: "Everyday Crossbody Bag", description: "A compact crossbody bag with room for daily essentials.", price: 88.00, stock: 14, category: "Accessories", image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=900&q=80" },
  { name: "Minimal Leather Wallet", description: "A slim wallet designed to keep cards and essentials organized.", price: 46.00, stock: 21, category: "Accessories", image: "https://images.unsplash.com/photo-1622560480654-d96214fdc887?auto=format&fit=crop&w=900&q=80" },
  { name: "Manual Coffee Grinder", description: "A compact hand grinder for freshly prepared coffee at home or on the go.", price: 52.00, stock: 12, category: "Kitchen", image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80" },
  { name: "Glass Food Storage Set", description: "Stackable glass containers for keeping pantry staples and leftovers organized.", price: 36.00, stock: 18, category: "Kitchen", image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=900&q=80" },
  { name: "Creative Notes Notebook", description: "A sturdy lined notebook for plans, lists and everyday ideas.", price: 19.00, stock: 32, category: "Books", image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=900&q=80" },
  { name: "Pocket Sketchbook", description: "A portable blank-page sketchbook for drawing wherever inspiration strikes.", price: 16.00, stock: 27, category: "Books", image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=900&q=80" },
  { name: "Resistance Band Set", description: "A versatile set of bands for stretching and strength routines.", price: 25.00, stock: 35, category: "Fitness", image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=900&q=80" },
  { name: "Core Training Mat", description: "A supportive exercise mat with a textured surface for floor workouts.", price: 44.00, stock: 19, category: "Fitness", image: "https://images.unsplash.com/photo-1579758629938-03607ccdbaba?auto=format&fit=crop&w=900&q=80" },
  { name: "Botanical Body Lotion", description: "A lightweight daily moisturizer for a simple personal-care routine.", price: 22.00, stock: 25, category: "Personal Care", image: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=900&q=80" },
  { name: "Facial Care Brush", description: "A soft-bristle cleansing brush for a gentle daily skincare routine.", price: 31.00, stock: 16, category: "Personal Care", image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=900&q=80" }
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