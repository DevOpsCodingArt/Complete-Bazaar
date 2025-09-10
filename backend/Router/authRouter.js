const express = require("express");
const { signUp, Login } = require("../Controller/AuthController");
const authRouter = express.Router();
// const { isAuthenticated } = require('../Middleware/auth');

// SignUp route
authRouter.post("/signup", signUp);

// // Login route
authRouter.post("/login", Login);

// // Logout route
// authRouter.get('/logout', isAuthenticated, logout);

module.exports = authRouter;
