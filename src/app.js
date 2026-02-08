const express = require("express");
require("dotenv").config();

const productRoutes = require("./routes/productRoutes");
const { createTable } = require("./models/productModel");

const app = express();
app.use(express.json());

app.use("/products", productRoutes);

createTable();

app.listen(process.env.PORT, () => {
  console.log(`🚀 Server running at http://localhost:${process.env.PORT}`);
});
