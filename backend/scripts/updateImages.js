import mongoose from "mongoose";
import foodModel from "../models/foodModel.js";

mongoose.connect("localhost:27017/food-delivery")
.then(() => console.log("DB Connected"));

const updateImages = async () => {
  const foods = await foodModel.find();

  const categoryCount = {};

  for (let item of foods) {
    if (!categoryCount[item.category]) {
      categoryCount[item.category] = 1;
    }

    const index = categoryCount[item.category]++;
    item.image = `${item.category}/${item.category}${index}.jpg.jpeg`;

    await item.save();
  }

  console.log("Updated successfully!");
  process.exit();
};

updateImages();