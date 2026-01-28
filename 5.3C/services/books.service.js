const Book = require('../models/book.model');

// GET all books
const getAllBooks = async () => {
  return Book.find().lean({ getters: true });
};

// GET book by ID
const getBookById = async (id) => {
  return Book.findOne({ id }).lean({ getters: true });
};

// CREATE book (5.4D)
const createBook = async (data) => {
  return await Book.create(data);
};

// UPDATE book (5.4D)
const updateBook = async (id, data) => {
  return await Book.findOneAndUpdate(
    { id },
    data,
    { new: true, runValidators: true }
  );
};

module.exports = {
  getAllBooks,
  getBookById,
  createBook,
  updateBook
};
