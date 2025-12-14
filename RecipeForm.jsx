import React, { useState } from "react";

export default function RecipeForm({ onClose, onAdd, onUpdate, editRecipe }) {

  const [form, setForm] = useState(
    editRecipe
      ? { ...editRecipe, ingredients: editRecipe.ingredients.length ? editRecipe.ingredients : [""] }
      : {
          name: "",
          category: "Entrée",
          ingredients: [""],
          difficulty: 1,
          description: "",
          image: ""
        }
  );

  const [error, setError] = useState("");

  const handleChange = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }));
  };

  const handleIngredientChange = (index, value) => {
    const newIngredients = [...form.ingredients];
    newIngredients[index] = value;
    setForm(prev => ({ ...prev, ingredients: newIngredients }));
  };

  const addIngredient = () => {
    setForm(prev => ({ ...prev, ingredients: [...prev.ingredients, ""] }));
  };

  const removeIngredient = (index) => {
    if (form.ingredients.length === 1) return;
    setForm(prev => ({
      ...prev,
      ingredients: prev.ingredients.filter((_, i) => i !== index)
    }));
  };

  const handleFile = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setForm(prev => ({ ...prev, image: reader.result }));
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim()) {
      setError("Le nom est obligatoire");
      return;
    }

    const cleaned = {
      ...form,
      ingredients: form.ingredients.map(i => i.trim()).filter(i => i)
    };

    if (editRecipe) {
      onUpdate({ ...editRecipe, ...cleaned });
    } else {
      onAdd(cleaned);
    }
  };

  return (
    <div className={editRecipe ? "edit-form":"recipe-form"}>
      <div className="book-image"></div>
      <div className="modal">
        <h2>{editRecipe ? "🍳 Modifier la recette" : "🍳✨ Créer une recette ✨"}</h2>

        <form onSubmit={handleSubmit}>

          <label>🍰 Recipe Name</label>
          <input
            type="text"
            value={form.name}
            onChange={e => handleChange("name", e.target.value)}
          />

          <label>Catégorie</label>
          <select
            value={form.category}
            onChange={e => handleChange("category", e.target.value)}
          >
            <option>Entrée</option>
            <option>Plat</option>
            <option>Dessert</option>
            <option>Boisson</option>
          </select>

          <label>🍪 Ingrédients</label>
          {form.ingredients.map((ing, i) => (
            <div key={i} className="ingredient-row">
              <input
                value={ing}
                onChange={e => handleIngredientChange(i, e.target.value)}
              />
              <button type="button" onClick={() => removeIngredient(i)}>
                Supprimer
              </button>
            </div>
          ))}
          <button type="button" onClick={addIngredient}>Ajouter un ingrédient</button>

          <label>🔥 Difficulté (1-5)</label>
          <input
            type="number"
            min="1"
            max="5"
            value={form.difficulty}
            onChange={e => handleChange("difficulty", Number(e.target.value))}
          />

          <label>📝 Description</label>
          <textarea
            value={form.description}
            onChange={e => handleChange("description", e.target.value)}
          />

          <label>📸 Image</label>
          <input type="file" accept="image/*" onChange={handleFile} />
          {form.image && <img src={form.image} alt="preview" className="preview" />}

          {error && <p className="error">{error}</p>}

          <div className="form-actions">
            <button type="submit" className="btn">
              {editRecipe ? "Enregistrer" : "Créer"}
            </button>
            <button type="button" className="btn" onClick={onClose}>Annuler</button>
          </div>

        </form>
      </div>
    </div>
  );
}
