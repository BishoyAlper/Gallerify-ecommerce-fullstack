const express = require('express');
const router = express.Router();
const User = require('./user.model');
const generateToken = require('../middleware/generateToken');
const verifyToken = require('../middleware/verifyToken');
const { registerController, loginController, logoutController, fetchAllUsers, deleteUserController, updateUserRole, editProfileEndPoint, fetchAllUsersController } = require('./user.controller');
require('dotenv').config()


// Register endpoint
router.post('/register', registerController);

// Login endpoint
router.post('/login', loginController);

// Logout endpoint (optional)
router.post('/logout', logoutController);


// all users 

router.get('/users', fetchAllUsersController);

// delete a user
router.delete('/users/:id', deleteUserController)

// update a user role
router.put('/users/:id', updateUserRole);

// Edit Profile endpoint
router.patch('/edit-profile', editProfileEndPoint);

module.exports = router;