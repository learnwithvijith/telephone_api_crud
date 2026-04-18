const mongoose = require('mongoose');

let cachedConnection = null;
let cachedConnectionPromise = null;

const connectDB = async (mongoUri) => {
  if (!mongoUri) {
    throw new Error('MONGODB_URI is not defined');
  }

  if (cachedConnection && mongoose.connection.readyState === 1) {
    return cachedConnection;
  }

  if (!cachedConnectionPromise) {
    cachedConnectionPromise = mongoose
      .connect(mongoUri)
      .then((connection) => {
        cachedConnection = connection;
        console.log('MongoDB connected');
        return connection;
      })
      .catch((error) => {
        cachedConnectionPromise = null;
        throw error;
      });
  }

  return cachedConnectionPromise;
};

module.exports = connectDB;
