import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import foodRouter from "./routes/foodRoute.js";

const app = express();

// middleware
app.use(express.json());
app.use(cors());

// serve images
app.use("/images", express.static("uploads/IMAGES"));

// routes
app.use("/api/food", foodRouter);

// DB connection
mongoose.connect("localhost:27017/food-delivery")
.then(() => console.log("DB Connected"))
.catch((err) => console.log(err));

// server
app.listen(4000, () => {
  console.log("Server running on port 4000");
});