const express = require('express');
const mongoose = require('mongoose');

const app = express();
app.use(express.json());

const bookSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, maxlength: 150 },
  author: { type: String, required: true, trim: true, maxlength: 100 }
});
const Book = mongoose.model('Book', bookSchema);

// This route can be tested without connecting to MongoDB.
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.get('/', (req, res) => {
  res.json({ name: 'Books API', health: '/api/health', books: '/books' });
});

app.get('/books', async (req, res) => {
  const books = await Book.find().sort({ _id: -1 });
  res.json(books);
});

app.get('/books/:id', async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ message: 'Invalid id' });
  }
  const book = await Book.findById(req.params.id);
  if (!book) return res.status(404).json({ message: 'Book not found' });
  res.json(book);
});

app.post('/books', async (req, res) => {
  const { title, author } = req.body || {};
  if (typeof title !== 'string' || typeof author !== 'string' ||
      !title.trim() || !author.trim()) {
    return res.status(400).json({ message: 'Title and author are required' });
  }
  const book = await Book.create({ title, author });
  res.status(201).json(book);
});

// Delete by id to distinguish books with the same title.
app.delete('/books/:id', async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ message: 'Invalid id' });
  }
  const book = await Book.findByIdAndDelete(req.params.id);
  if (!book) return res.status(404).json({ message: 'Book not found' });
  res.json({ message: 'Book deleted successfully' });
});

// Keep the original Lab 8 route as well.
app.delete('/deleteOne/:title', async (req, res) => {
  const result = await Book.deleteOne({ title: req.params.title });
  if (result.deletedCount === 0) {
    return res.status(404).json({ message: 'Book not found' });
  }
  res.json({ message: 'Book deleted successfully', result });
});

// Express 5 forwards rejected async handlers here.
app.use((err, req, res, next) => {
  if (err.name === 'ValidationError' || err.type === 'entity.parse.failed') {
    return res.status(400).json({ message: 'Invalid book data' });
  }
  res.status(500).json({ message: 'Internal server error' });
});

module.exports = app;
