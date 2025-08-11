const express = require('express');
const router = express.Router();
const User = require('../models/User');

// GET /users - Get all users
router.get('/', async (req, res) => {
  try {
    const users = await User.find().select('-__v'); // Exclude __v field
    
    res.status(200).json({
      success: true,
      count: users.length,
      data: users
    });
  } catch (error) {
    console.error('Error fetching users:', error);
    res.status(500).json({
      success: false,
      message: 'Server Error',
      error: error.message
    });
  }
});

// POST /users - Create a new user (bonus endpoint)
router.post('/', async (req, res) => {
  try {
    const { name, email, age, city, occupation } = req.body;
    
    const user = new User({
      name,
      email,
      age,
      city,
      occupation
    });
    
    const savedUser = await user.save();
    
    res.status(201).json({
      success: true,
      message: 'User created successfully',
      data: savedUser
    });
  } catch (error) {
    console.error('Error creating user:', error);
    
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: 'Email already exists'
      });
    }
    
    res.status(400).json({
      success: false,
      message: 'Bad Request',
      error: error.message
    });
  }
});

module.exports = router;
