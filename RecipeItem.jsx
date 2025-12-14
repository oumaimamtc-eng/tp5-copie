import React from "react";
import RecipeList from "./RecipeList.jsx";
export default function RecipeItem(props) {
  return (
    <div className="card">
      <div className="card-image">
        <img src={props.recipe.strMealThumb} alt='' />
      </div>
      <div className="card-body">
        <div className="title">
        <h2>{props.recipe.strMeal}</h2>
        <div>
          <button onClick={props.onFav} style={{ marginLeft: 5}}>
        {props.isFav ? "⭐" : "☆"}
        </button>
        </div>
        </div>
        <p style={{color:'gray'}}>{props.recipe.strCategory}</p>
        <div className="card-actions">
          <button onClick={props.details}>Voir détails</button>
          <a href={props.recipe.strSource} target="_blank" rel="noreferrer">
            <button style={{ marginLeft: 5 ,backgroundColor:'#d1b235'}}>Source</button>
          </a>
        </div>
      </div>
    </div>
  );
}
