const mongoose = require('mongoose');
require('dotenv').config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/forno_rosso';

const PizzaSchema = new mongoose.Schema({
  name: String,
  desc: String,
  price: Number,
  img: String,
  cat: String,
  badge: String
});
const Pizza = mongoose.model('Pizza', PizzaSchema);

const PIZZAS = [
  { name: 'Margherita Classica', desc: 'San Marzano tomato, fior di latte, fresh basil', price: 499, img: 'https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?w=600&q=80', badge: 'Bestseller', cat: 'Margherita' },
  { name: 'Pepperoni Diavola', desc: 'Spicy pepperoni, mozzarella, chili oil', price: 599, img: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=600&q=80', badge: 'Spicy', cat: 'Pepperoni' },
  { name: 'Quattro Formaggi', desc: 'Mozzarella, gorgonzola, parmesan, fontina', price: 649, img: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&q=80', cat: 'Cheese' },
  { name: 'Prosciutto e Rucola', desc: 'Parma ham, arugula, shaved parmesan', price: 699, img: 'https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=600&q=80', badge: 'Premium', cat: 'Premium' },
  { name: 'Veggie Garden', desc: 'Bell peppers, olives, mushrooms, onions', price: 549, img: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=600&q=80', badge: 'Veg', cat: 'Veggie' },
  { name: 'Tartufo Bianco', desc: 'White truffle cream, mushrooms, mozzarella', price: 799, img: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600&q=80', badge: 'Chef', cat: 'Truffle' }
];

async function seed() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('✅ Connected to MongoDB for seeding');

    await Pizza.deleteMany();
    console.log('🗑️ Cleared existing pizzas');

    await Pizza.insertMany(PIZZAS);
    console.log('🌱 Database seeded successfully!');

    process.exit();
  } catch (err) {
    console.error('❌ Seeding Error:', err);
    process.exit(1);
  }
}

seed();
