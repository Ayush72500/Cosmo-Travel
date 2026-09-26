const mongoose = require('mongoose');
const Restaurant = require('../models/Restaurant');

// @desc    Get all restaurants with optional filtering (city / destination, cuisine, rating)
// @route   GET /api/restaurants
// @access  Public
const getRestaurants = async (req, res, next) => {
  try {
    const { city, destination, cuisine, rating } = req.query;

    const targetCity = city || destination;
    const queryFilter = {};

    // Case-insensitive city/destination search
    if (targetCity) {
      queryFilter.city = new RegExp(targetCity.trim(), 'i');
    }

    // Case-insensitive cuisine search
    if (cuisine) {
      queryFilter.cuisine = new RegExp(cuisine.trim(), 'i');
    }

    // Rating filtering
    if (rating) {
      queryFilter.rating = { $gte: Number(rating) };
    }

    const restaurants = await Restaurant.find(queryFilter).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      data: restaurants,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single restaurant by ID
// @route   GET /api/restaurants/:id
// @access  Public
const getRestaurantById = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(404).json({
        success: false,
        message: 'Restaurant not found',
      });
    }

    const restaurant = await Restaurant.findById(id);

    if (!restaurant) {
      return res.status(404).json({
        success: false,
        message: 'Restaurant not found',
      });
    }

    return res.status(200).json({
      success: true,
      data: restaurant,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getRestaurants,
  getRestaurantById,
};
