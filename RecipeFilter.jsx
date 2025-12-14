import React from "react";

export default function RecipeFilter({ search, setSearch, category, setCategory }) {
  return (
    <div className="filter">
      <input
        type="text"
        placeholder="🔍 Recherche par nom..."
        value={search}
        onChange={e => setSearch(e.target.value)}
      />
      <select value={category} onChange={e => setCategory(e.target.value)}>
        <option value="All">Toutes catégories</option>
        <option value="Entrée">Entrée</option>
        <option value="Plat">Plat</option>
        <option value="Dessert">Dessert</option>
        <option value="Boisson">Boisson</option>
      </select>
    </div>
  );
}
