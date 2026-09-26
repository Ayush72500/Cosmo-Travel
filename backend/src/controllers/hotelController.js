const mongoose = require('mongoose');
const Hotel = require('../models/Hotel');

// @desc    Get all hotels with optional filtering (city / destination, minPrice, maxPrice, rating)
// @route   GET /api/hotels
// @access  Public
const getHotels = async (req, res, next) => {
  try {
    const { city, destination, minPrice, maxPrice, rating } = req.query;

    const targetCity = city || destination;
    const queryFilter = {};

    // Case-insensitive city/destination search
    if (targetCity) {
      queryFilter.city = new RegExp(targetCity.trim(), 'i');
    }

    // Price filtering
    if (minPrice || maxPrice) {
      queryFilter.price = {};
      if (minPrice) {
        queryFilter.price.$gte = Number(minPrice);
      }
      if (maxPrice) {
        queryFilter.price.$lte = Number(maxPrice);
      }
    }

    // Rating filtering
    if (rating) {
      queryFilter.rating = { $gte: Number(rating) };
    }

    const hotels = await Hotel.find(queryFilter).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      data: hotels,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single hotel by ID
// @route   GET /api/hotels/:id
// @access  Public
const getHotelById = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(404).json({
        success: false,
        message: 'Hotel not found',
      });
    }

    const hotel = await Hotel.findById(id);

    if (!hotel) {
      return res.status(404).json({
        success: false,
        message: 'Hotel not found',
      });
    }

    return res.status(200).json({
      success: true,
      data: hotel,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getHotels,
  getHotelById,
};
