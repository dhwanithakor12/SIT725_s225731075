const express = require('express');
const mongoose = require('mongoose');
const bookRoutes = require('./routes/books.routes');

const app = express();
app.use(express.json());

mongoose.connect('mongodb://127.0.0.1:27017/booksDB')
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error(err));

app.use('/api/books', bookRoutes);

app.get('/api/integrity-check42', (req, res) => res.sendStatus(204));

app.listen(3000, () => {
  console.log('Server running on port 3000');
});