const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const mongoose = require("mongoose");

dotenv.config();

const app = express();

app.use(express.json());
app.use(cors());

const PORT = process.env.PORT || 9000;
const MONGO_URI = process.env.MONGO_URI;

console.log("MONGO_URI loaded?", !!MONGO_URI);

if (!MONGO_URI) {
  console.error("❌ MONGO_URI não definido no .env");
  process.exit(1);
}

// connect db
mongoose
  .connect(MONGO_URI)
  .then(() => console.log("✅ db connected"))
  .catch((err) => {
    console.error("❌ db error:", err.message);
    process.exit(1);
  });

const databaseSeeder = require("./databaseSeeder");
const userRoute = require("./routes/User");
const productRoute = require("./routes/Product");
const orderRoute = require("./routes/Order");

// database seeder routes
app.use("/api/seed", databaseSeeder);

// routes
app.use("/api/users", userRoute);
app.use("/api/products", productRoute);
app.use("/api/orders", orderRoute);

// paypal payment api for client key
app.use("/api/config/paypal", (req, res) => {
  res.send(process.env.PAYPAL_CLIENT_ID || "");
});

app.get("/", (req, res) => res.send("API rodando ✅"));

app.listen(PORT, () => {
  console.log(`server listening on port ${PORT}`);
});
