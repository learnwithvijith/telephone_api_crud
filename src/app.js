const express = require('express');
const cors = require('cors');

const phoneRoutes = require('./routes/phoneRoutes');
const { notFound, errorHandler } = require('./middleware/errorHandler');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.status(200).json({ message: 'Telephone API is running.' });
});

app.use('/api/phones', phoneRoutes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
