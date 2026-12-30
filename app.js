require('dotenv').config();

const express = require('express');
const methodOverride = require('method-override');
const path = require('path');
const mongoose = require('mongoose');
const ejsMate = require('ejs-mate');
const PORT = process.env.PORT || 3000;

const Campground = require('./models/campground');

async function main() {
  await mongoose.connect(process.env.DB_URL);

  // use `await mongoose.connect('mongodb://user:password@127.0.0.1:27017/test');` if your database has auth enabled
}

const db = mongoose.connection;
db.on("error", console.error.bind(console, "connection error: "));
db.once("open", () => {
  console.log("Database connected");
});

const app = express();

app.engine('ejs', ejsMate)
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: true }));
app.use(methodOverride('_method'));

app.get('/', (req, res) => {
  res.render('home');
});

app.get('/campgrounds', async (req, res) => {
  const campgrounds = await Campground.find({});
  res.render('campgrounds/index', { campgrounds })
});

app.get('/campgrounds/new', (req, res) => {
  res.render('campgrounds/new');
});

app.post('/campgrounds', async (req, res) => {
  try {
    const { title, location, image, price, description } = req.body.campground;
    const campground = new Campground({ title, location, image, price, description});
    await campground.save();
    res.redirect(`/campgrounds/${campground._id}`);
  } catch (err) {
    console.error(err);
    res.status(500).send('Unable to save campground');
  }

});

app.get('/campgrounds/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const campground = await Campground.findById(id);
    res.render('campgrounds/show', { campground });
  } catch (err) {

  }
});

app.get('/campgrounds/:id/edit', async (req, res) => {
  try {
    const { id } = req.params;
    const campground = await Campground.findById(id);
    res.render('campgrounds/edit', { campground });
  } catch (err) {
    console.error(err);
  }
});

app.put('/campgrounds/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { title, location, image, price, description } = req.body.campground;
    await Campground.findByIdAndUpdate(
      id,
      { title, location, image, price, description },
      { runValidators: true }
    );
    res.redirect(`/campgrounds/${id}`);
  } catch (err) {
    console.error(err);
  }
});

app.delete('/campgrounds/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await Campground.findByIdAndDelete(id);
    res.redirect('/campgrounds');
  } catch(err) {
    console.log(err);
  }
})

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

main().catch(err => console.log(err));