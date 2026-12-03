import "dotenv/config";
import express from "express";
import { connectDB } from "./src/db/mongo.js";
import inputRoutes from "./src/routes/routes.js";

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());

app.use("/api", inputRoutes);

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
});
