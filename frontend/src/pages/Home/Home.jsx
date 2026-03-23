import React, { useState } from "react";
import "./Home.css";
import Header from "../../components/Header/Header";
import ExploreMenu from "../../components/ExploreMenu/ExploreMenu";
import FoodDisplay from "../../components/FoodDisplay/FoodDisplay";
import AppDownload from "../../components/AppDownload/AppDownload";

const Home = () => {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  return (
    <div>
      <Header />
      
      <ExploreMenu category={category} setCategory={setCategory} />
      <input
        type="text"
        placeholder="Search food..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <FoodDisplay search={search} category={category} /> 
      <AppDownload />
    </div>
  );
};

export default Home;
