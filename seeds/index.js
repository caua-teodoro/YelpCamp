require('dotenv').config({
  path: require('path').resolve(__dirname, '../.env')
});

const mongoose = require('mongoose');
const Campground = require('../models/campground');
const cities = require('./cities');
const {places, descriptors} = require('./seedHelpers');

const db = mongoose.connection;
db.on("error", console.error.bind(console, "connection error: "));
db.once("open", () => {
  console.log("Database connected");
});

const sample = (array => array[Math.floor(Math.random() * array.length)]);


const seedDB = async () => {
  await Campground.deleteMany({});
  // const c = new Campground({title: 'purple field'});
  // await c.save();

  for (let i = 0; i < 50; i++) {
    const randomCity = sample(cities);
    const price = Math.floor(Math.random() * 100) + Math.random();
    // const image = `https://picsum.photos/400?random=${Math.random()}`
    const camp = new Campground({
      location: `${randomCity.city}, ${randomCity.state}`,
      title: `${sample(descriptors)} ${sample(places)}`,
      image: `https://picsum.photos/seed/campground-${i}/400/300`,
      description: 'Tucked beneath towering pines beside a quiet creek, Whispering Ridge Campground offers a peaceful woodland retreat. Each dirt clearing features a timber picnic table and stone fire pit, surrounded by hiking trails by day and open, starry skies by night.',
      price
    });
    await camp.save();
  }
};

async function main() {
  const uri = process.env.DB_URL;
  if (!uri) throw new Error('DB_URL não encontrada no .env');

  await mongoose.connect(uri);
  try {
    await seedDB();
  } finally {
    await mongoose.disconnect();
  }
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
