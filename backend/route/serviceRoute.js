const express = require("express");
const serviceRouter = express.Router();
const { bookService, submitContactForm } = require("../controller/serviceController");

// Service booking route
serviceRouter.post("/bookservice", bookService);

// Contact form route
serviceRouter.post("/contact", submitContactForm);

module.exports = serviceRouter;
