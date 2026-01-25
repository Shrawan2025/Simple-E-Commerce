const express = require("express");
const app = express();
require("dotenv").config();
const port = process.env.PORT;

// database connection
const connectDB = require("./config/db");
connectDB();
app.use(express.json());

// product routes
const productRoutes = require("./routes/product.routes");
app.use("/api/products", productRoutes);

// category routes
const categoryRoutes = require("./routes/category.routes");
app.use("/api/categories", categoryRoutes);

// order routes
const orderRoutes = require("./routes/order.routes");
app.use("/api/orders", orderRoutes);

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
