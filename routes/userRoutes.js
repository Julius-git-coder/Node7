const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

// @route   GET /api/users
// @desc    Get all users
router.get('/', userController.getAllUsers);

// @route   POST /api/users
// @desc    Create a new user
router.post('/', userController.createUser);

// @route   GET /api/users/:id
// @desc    Get user by ID
router.get('/:id', userController.getUserById);

// @route   PUT /api/users/:id
// @desc    Update user
router.put('/:id', userController.updateUser);

// @route   DELETE /api/users/:id
// @desc    Delete user
router.delete('/:id', userController.deleteUser);

module.exports = router;
