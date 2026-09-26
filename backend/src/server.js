const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

// Load environment variables
dotenv.config();

// Connect to MongoDB
connectDB();

const app = express();

// Body Parser Middleware
app.use(express.json());

// CORS Configuration - Allow localhost & 127.0.0.1 origins
app.use(
  cors({
    origin: true, // Allows all origins dynamically (localhost, 127.0.0.1, etc.)
    credentials: true,
  })
);

// Route Imports
const authRoutes = require('./routes/authRoutes');
const hotelRoutes = require('./routes/hotelRoutes');
const restaurantRoutes = require('./routes/restaurantRoutes');
const { notFound, errorHandler } = require('./middleware/errorMiddleware');

// Base API Health Check
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Cosmo Travel API is running...',
  });
});

// Register API Routes
app.use('/api/auth', authRoutes);
app.use('/api/hotels', hotelRoutes);
app.use('/api/restaurants', restaurantRoutes);

// Error Middleware
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
});
