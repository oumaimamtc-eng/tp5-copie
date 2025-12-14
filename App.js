import "./styles.css";
import MainPage from "./components/MainPage";
import { Route, Routes } from "react-router-dom";
import { useState } from "react";
import Recipes from "./components/Recipes";
import Favoris from "./components/Favoris";
import Search from "./components/search";
import Navbar from "./components/NavBar";
import RecipeList from "./components/RecipeList";

export default function App() {
    const [Show, setShow] = useState(false);
    return (
    <div className="app-container">
      <Navbar setShow={setShow} />
      <Routes>
        <Route path="/" element={<MainPage/>}/>
        <Route path="/Search" element={<Search/>}/>
        <Route path="/" element={<MainPage/>}/>
        <Route path="/RecipeList" element={<RecipeList Show={Show} setShow={setShow} />} />
        <Route path="/favoris" element={<Favoris Show={Show} setShow={setShow} />} />
      </Routes>
    </div>
  );
}
