// backend/routes/books.js
const express = require('express');
const router = express.Router();
const Book = require('../models/Book');
const auth = require('../middleware/auth');

// GET /api/books
router.get('/', auth, async (req, res) => {
  try {
    const books = await Book.find();
    res.json(books);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// POST /api/books
router.post('/', auth, async (req, res) => {
  const { title, author, genre, available } = req.body;
  if (!title || !author || !genre) {
    return res.status(400).json({ message: 'All fields are required' });
  }
  try {
    const newBook = new Book({ title, author, genre, available });
    await newBook.save();
    res.status(201).json(newBook);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// PUT /api/books/:id
router.put('/:id', auth, async (req, res) => {
  const { title, author, genre, available } = req.body;
  if (!title || !author || !genre) {
    return res.status(400).json({ message: 'All fields are required' });
  }
  try {
    const updatedBook = await Book.findByIdAndUpdate(
      req.params.id,
      { title, author, genre, available },
      { new: true }
    );
    res.json(updatedBook);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// DELETE /api/books/:id
router.delete('/:id', auth, async (req, res) => {
  try {
    await Book.findByIdAndDelete(req.params.id);
    res.json({ message: 'Book deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;