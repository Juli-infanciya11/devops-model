import { useState } from "react";

const recipes = [
  { name: "Pasta", ingredients: ["tomato", "cheese", "pasta"] },
  { name: "Salad", ingredients: ["lettuce", "tomato", "cucumber"] },
  { name: "Omelette", ingredients: ["egg", "cheese", "onion"] },
  { name: "Fruit Bowl", ingredients: ["apple", "banana", "orange"] },
];

export default function App() {
  const [ingredient, setIngredient] = useState("");
  const [results, setResults] = useState([]);

  const searchRecipes = () => {
    const found = recipes.filter((recipe) =>
      recipe.ingredients.includes(ingredient.toLowerCase())
    );
    setResults(found);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px", fontFamily: "Arial" }}>
      <h1>Recipe Finder</h1>
      <input
        type="text"
        placeholder="Enter an ingredient (e.g. tomato)"
        value={ingredient}
        onChange={(e) => setIngredient(e.target.value)}
        style={{ padding: "8px", width: "250px" }}
      />
      <button
        onClick={searchRecipes}
        style={{ marginLeft: "10px", padding: "8px 16px" }}
      >
        Search
      </button>

      <div style={{ marginTop: "30px" }}>
        <h2>Recipe found:</h2>
        {results.length > 0 ? (
          <ul>
            {results.map((recipe, index) => (
              <li key={index}>{recipe.name}</li>
            ))}
          </ul>
        ) : (
          <p>No recipes found. Try another ingredient.</p>
        )}
      </div>
    </div>
  );
}
