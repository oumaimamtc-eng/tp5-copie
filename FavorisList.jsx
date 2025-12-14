import RecipeItem from './RecipeItem';
function FavorisList ({ favorites=[], onToggleFavorite,details })  {
  if (favorites.length === 0) {
    return <h2 style={{textAlign:'center',color:'gray'}}>Aucune recette favoris pour le moment</h2>;
  }
  return (
    <div>
      <h2>⭐ Mes Recettes Favorites ({favorites.length})</h2>
      {favorites.map(recipe => (
        <RecipeItem
          key={recipe.idMeal}
          recipe={recipe}
          onFav={onToggleFavorite}
          isFav={true}
          details={details}
        />
      ))}
    </div>
  );
};
export default FavorisList;