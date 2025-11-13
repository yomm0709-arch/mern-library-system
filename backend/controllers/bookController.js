import Book from "../models/bookModel.js";

export const addBook = async (req, res) => {
  const { title, author, year } = req.body;
  const book = await Book.create({ title, author, year });
  res.json(book);
};

export const getBooks = async (req, res) => {
  const books = await Book.find();
  res.json(books);
};
