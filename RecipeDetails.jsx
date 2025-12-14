
export default function RecipeDetails({ recipe, onClose,onFav,isFav}) {
     const ingredients = [];
          for (let i = 1; i <= 20; i++) {
     const ing = recipe[`strIngredient${i}`];
     const qty = recipe[`strMeasure${i}`];

     if (ing && ing.trim() !== "") {
          ingredients.push(`${ing} - ${qty}`);
     }
     }
     return (
          <>
          <div className='Mydetails'>
          <div >
               <div style={{ float: "right", display:'flex',flexDirection:'column'}}>
                    <button onClick={onFav} style={{ margin:'10px',color:'white',backgroundColor:'orange'}}> 
                         {isFav ? 'Retirer🖤':'Favori🖤'}
                    </button>
                    <button onClick={onClose} style={{ margin:'10px',color:'black'}}> Fermer</button>
               </div>
               <div style={{display:'flex'}}>
               <img src={recipe.strMealThumb} alt="meal" width="200" 
               style={{borderRadius:'20px',margin:'10px'}}/>
               <div>
               <h3>{recipe.strMeal}</h3>
               <p style={{color:'gray'}}>{recipe.strCategory} . {recipe.strArea}</p>
               </div>
               </div>
               <div style={{display:'flex'}}>
                    <div style={{width:'65%',marginRight:'20px'}}>
                         <h4>Instruction</h4>
                         <p>{recipe.strInstructions}</p>
                    </div>
                    <div style={{float:'right'}}>
                         <h4>Ingrediant</h4>
                              <ul>
                                   {ingredients.map((i, idx) => (
                                   <li key={idx}>{i}</li>
                                   ))}
                              </ul>
                    </div>
               </div>
               <h4>Vidéo</h4>
               <a href={recipe.strYoutube} target="_blank" style={{textDecoration:'none',color:'red'}}> Regerder sur YouTupe</a>
          </div>
          </div>
          </>
          );
}