const mongoose = require('mongoose');

const currentYear = new Date().getFullYear();

const bookSchema = new mongoose.Schema({
  id: {
    type: String,
    required: [true, 'Book id is required'],
    unique: true,
    trim: true,
    match: [/^\S+$/, 'Book id must not contain spaces']
  },

  title: {
    type: String,
    required: [true, 'Title is required'],
    minlength: [3, 'Title must be at least 3 characters long']
  },

  author: {
    type: String,
    required: [true, 'Author is required']
  },

  year: {
    type: Number,
    required: [true, 'Year is required'],
    min: [1450, 'Year must be after 1450'],
    max: [currentYear, 'Year cannot be in the future']
  },

  
genre: {
  type: String,
  required: true,
  enum: ['Science Fiction', 'Classic', 'Drama', 'Romance', 'Fantasy', 'Other']
},

summary:{
    type: String,
    maxlength: [500, 'Summary cannot exceed 500 characters']
  },

  price: {
    type: mongoose.Schema.Types.Decimal128,
    required: [true, 'Price is required'],
    validate: {
      validator: function (value) {
        return parseFloat(value.toString()) > 0;
      },
      message: 'Price must be greater than 0'
    }
  }
});

module.exports = mongoose.model('Book', bookSchema);