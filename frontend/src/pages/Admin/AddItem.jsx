import React, { useState } from "react";
import axios from "axios";

const AddItem = () => {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("CAKE");
  const [price, setPrice] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    await axios.post("http://localhost:4000/api/food/add", {
      name,
      category,
      price,
    });

    alert("Item Added!");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Food Name"
        onChange={(e) => setName(e.target.value)}
      />

      <select onChange={(e) => setCategory(e.target.value)}>
        <option value="CAKE">CAKE</option>
        <option value="PIZZA">PIZZA</option>
        <option value="BURGER">BURGER</option>
      </select>

      <input
        type="number"
        placeholder="Price"
        onChange={(e) => setPrice(e.target.value)}
      />

      <button type="submit">Add Item</button>
    </form>
  );
};

export default AddItem;