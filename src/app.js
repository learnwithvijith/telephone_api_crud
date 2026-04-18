const express = require('express');
const cors = require('cors');

const connectDB = require('./config/db');
const phoneRoutes = require('./routes/phoneRoutes');
const { notFound, errorHandler } = require('./middleware/errorHandler');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.status(200).json({ message: 'Telephone API is running.' });
});

app.use('/api/phones', async (req, res, next) => {
  try {
    await connectDB(process.env.MONGODB_URI);
    next();
  } catch (error) {
    next(error);
  }
});

app.use('/api/phones', phoneRoutes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
