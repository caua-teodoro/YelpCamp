const moongose = require('mongoose');
const Schema = moongose.Schema;

const CampgroundSchema = new Schema({
    title: String,
    image: String,
    price: Number,
    description: String,
    location: String
});

const Campground = moongose.model('Campground', CampgroundSchema);

module.exports = Campground;
