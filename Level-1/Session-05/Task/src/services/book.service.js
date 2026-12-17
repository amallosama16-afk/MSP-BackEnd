const Book = require("../models/book.model");

exports.create = async (data) => {
  // TODO: Create a new book document
  try {
    const book = await Book.create({
      title: data.title,
      author: data.author,
      genre: data.genre,
      publishedYear:data.publishedYear,
      price:data.price,
      available: data.available,
      tags:data.tags


    });
    return book;
  } catch (err) {
    throw (err);
  }
};

exports.findAll = async () => {
  // TODO: Return all books
  try {
    const books = await Book.find();
    return books;
  } catch (err) {
    throw (err);
  }
};

exports.findById = async (id) => {
  try {
    const book = await Book.findById(id);
    return book;
  } catch (err) {
    throw (err);
  }
};

exports.update = async (id, data) => {
  // TODO: Update a book by ID (return updated doc & run validators)
  try {
    const book = await Book.findByIdAndUpdate(
      id, data, { new: true, runValidators: true }
    );
    return book;
  }
  catch (err) {
    throw (err);
  }
};

exports.delete = async (id) => {
  // TODO: Delete a book by ID
  try {
    const book = await Book.findByIdAndDelete(id);
    return book;
  } catch (err) {
    throw (err);
  }
};
