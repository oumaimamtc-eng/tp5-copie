import FavorisList from "./FavorisList";

export default function Favoris({favorites,onToggleFavorite,details}){
     return (
          <>
              <FavorisList favorites={favorites} 
                              onToggleFavorite={onToggleFavorite} 
                              details={details}/>
          </>
     )
}