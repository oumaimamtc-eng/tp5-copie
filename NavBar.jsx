import { NavLink } from "react-router-dom";

export default function Navbar({ setShow }) {
     return (
          <div>
               <header>
               <div className="mylogo">
               <img src='/images/logo1.jpeg' alt="" />
               <h2>Creative Recipe Builder</h2>
               </div>
               <div style={{
                    textAlign:'center',
                    fontSize: "18px",
                    textDecoration:'none',
                    margin: 'auto',
                    display: "flex",
                    justifyContent:'center',               
                    gap: "5px",
                    }}>
                    <NavLink to="/" className={({isActive}) => isActive ? 'Active' : 'Desactive'}>Accueil</NavLink>
                    <NavLink to="/RecipeList" onClick={() => setShow(false)} className={({isActive}) => isActive ? 'Active' : 'Desactive'}>Recipes</NavLink>
                    <NavLink to="/favoris" onClick={() => setShow(true)} className={({isActive}) => isActive ? 'Active' : 'Desactive'}>Favoris</NavLink>
                    <NavLink to="/search" className={({isActive}) => isActive ? 'Active' : 'Desactive'}>Search</NavLink>
               </div>
          </header>
          </div>
     );
}
