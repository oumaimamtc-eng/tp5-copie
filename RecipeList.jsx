import React, { useEffect, useState } from "react";
import RecipeItem from "./RecipeItem";
import axios from "axios";
import RecipeDetails from "./RecipeDetails";
import Favoris from "./Favoris";
import MainPage from "./MainPage";

export default function RecipeList({Show,setShow}) {
  const [recipes, setRecipes] = useState([]);
  const [details, setDetails] = useState(null);
  const [ListFav,setFavListe]=useState([]);
  const toggleFavorite = (meal) => {
    if (ListFav.some((f) => f.idMeal === meal.idMeal)) {
      setFavListe(ListFav.filter((f) => f.idMeal !== meal.idMeal));
    } else {
      setFavListe([...ListFav, meal]);
    }
  };

  useEffect(() => {
    axios
      .get("https://www.themealdb.com/api/json/v1/1/search.php?s=potato")
      .then((response) => {
        if (response.status === 200) {
          setRecipes(response.data.meals || []);
        } else {
          alert("Erreur");
        }
      });
  }, []);
  return (
    <div>
      <MainPage/>
      <div style={{margin:'10px'}}>
        <div>
        <p>Favoris : {ListFav.length === 0 ? (
            <span>(vide)</span>
          ) : (
            ListFav.map((fav) => (
              <span
                key={fav.idMeal}
                style={{
                  borderRadius: '20px',
                  backgroundColor: 'beige',
                  padding: '4px',
                  margin: '5px'
                }}
              >
                {fav.strMeal}
              </span>
    ))
  )}
</p>

      </div>
      </div>
      <div className="recipe-list">
        {Show && (<Favoris favorites={ListFav} 
                              onToggleFavorite={toggleFavorite} 
                              details={details}
                              setShow={setShow}
        />)}
      {!Show && recipes.map((meal) => (
        <RecipeItem
          key={meal.idMeal}
          recipe={meal}
          details={() => setDetails(meal)}
          onFav={() => toggleFavorite(meal)}
          isFav={ListFav.some((f) => f.idMeal === meal.idMeal)}
        />
      ))}
      </div>

      {details && (
        <div className="overlay">
        <RecipeDetails
          recipe={details}
          onClose={() => setDetails(null)}
          onFav={() => toggleFavorite(details)}
          isFav={ListFav.some((f) => f.idMeal === details.idMeal)}
          setShow={setShow}
        />
        </div>
      )}
    </div>
  );
}
