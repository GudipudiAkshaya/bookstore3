const express = require("express");
const dotenv = require("dotenv");
const userRoutes = require("./routes/user.js");
const bookRoutes = require("./routes/book.js");
const favourites=require('./routes/favourite.js');
const cart=require('./routes/cart.js')
// Load environment variables
dotenv.config();

// Initialize express app
const app = express();

// Database connection
require("./conn/conn.js");

// Middleware
app.use(express.json());

// Use unique paths to avoid conflicts
app.use("/api/v1", userRoutes);
app.use("/api/v1", bookRoutes);
app.use('/api/v1',favourites);
app.use('/api/v1',cart);
const PORT = process.env.PORT || 5000;

// Start the server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
