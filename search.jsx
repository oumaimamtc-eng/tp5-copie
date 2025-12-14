import { useState } from "react";
import axios from "axios";
import RecipeItem from "./RecipeItem";

export default function Search() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  function handleSearch() {
    axios.get(`https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`)
      .then(res => setResults(res.data.meals || []));
  }

  return (
    <>
    <div className="search" style={{ padding: "20px" ,display:'flex'}}>
      <input style={{padding:'10px'
                ,margin:'10px',
                border:'1px solid black',
                boxShadow:'2px 4px 10px black'
              }}
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="🔍 Rechercher..."
      />

      <button onClick={handleSearch} style={{height:'50px'
        ,width:'20%'
        ,margin:'10px'
        ,fontSize:'18px'}}>
        Search
      </button>
      </div>
      <div>
        {results.map(meal => (
          <RecipeItem
            key={meal.idMeal}
          recipe={meal}
          />
        ))}
      </div>
    </>
  );
}
