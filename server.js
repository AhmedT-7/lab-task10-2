const mongoose = require('mongoose');
const app = require('./app');

const port = process.env.PORT || 5000;

async function startServer() {
  if (!process.env.MONGO_URI) {
    console.error('Set MONGO_URI before starting the server.');
    process.exit(1);
  }
  try {
    await mongoose.connect(process.env.MONGO_URI, { dbName: 'lab10' });
    console.log('Database connected');
    app.listen(port, '0.0.0.0', () => {
      console.log('Server listening on port ' + port);
    });
  } catch (error) {
    console.error('MongoDB connection failed. Check MONGO_URI and database availability.');
    process.exit(1);
  }
}

startServer();
