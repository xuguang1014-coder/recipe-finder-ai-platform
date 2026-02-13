
import { useState } from 'react';
import './RecipePlatform.css';

// Helper function to format recipe data from TheMealDB API
const formatRecipes = (meals: any[]) => {
  if (!meals) return [];
  return meals.map(meal => {
    const ingredients = [];
    for (let i = 1; i <= 20; i++) {
      const ingredient = meal[`strIngredient${i}`];
      const measure = meal[`strMeasure${i}`];
      if (ingredient) {
        ingredients.push(`${measure} ${ingredient}`.trim());
      } else {
        break;
      }
    }

    return {
      id: meal.idMeal,
      title: meal.strMeal,
      image: meal.strMealThumb,
      description: meal.strInstructions.substring(0, 150) + '...',
      ingredients: ingredients,
      instructions: meal.strInstructions.split('\r\n').filter((step: string) => step.trim() !== ''),
    };
  });
};

const LLMSearch = () => {
  const [query, setQuery] = useState('');
  const [recipes, setRecipes] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [shoppingList, setShoppingList] = useState<string[]>([]);

  const handleSearch = async () => {
    if (!query) return;
    setLoading(true);
    setError(null);
    setRecipes([]);

    const apiUrl = `https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`;
    try {
      const response = await fetch(apiUrl);
      if (!response.ok) throw new Error(`API request failed with status: ${response.status}`);
      const data = await response.json();
      const formatted = formatRecipes(data.meals);
      if (formatted.length > 0) {
        setRecipes(formatted);
      } else {
        setError("No recipes found. Try a different search.");
      }
    } catch (e: any) {
      setError(`An error occurred: ${e.message}. Please try again.`);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToShoppingList = (ingredients: string[]) => {
    setShoppingList(prevList => {
      const newList = new Set([...prevList, ...ingredients]);
      return Array.from(newList);
    });
  };

  const handleClearShoppingList = () => {
    setShoppingList([]);
  };

  return (
    <div className="recipe-platform">
      <header className="header">
        <h1>AI-Enhanced Recipe Search</h1>
        <p>Find recipes and instantly create a shopping list.</p>
        <div className="search-container">
          <input type="text" value={query} onChange={e => setQuery(e.target.value)} onKeyPress={e => e.key === 'Enter' && handleSearch()} placeholder="e.g., 'Arrabiata'" className="search-input" />
          <button onClick={handleSearch} className="search-button" disabled={loading}>
            {loading ? 'Searching...' : 'Find Recipes'}
          </button>
        </div>
      </header>

      <div className="main-content-area">
        <main className="results-container full-width">
          {error && <p className="error-message">{error}</p>}
          <div className="recipe-grid">
            {recipes.map((recipe: any) => (
              <div key={recipe.id} className="recipe-card">
                <img src={recipe.image} alt={recipe.title} />
                <div className="recipe-card-content">
                  <h2>{recipe.title}</h2>
                  <div className="recipe-actions">
                     <button className="shopping-list-button" onClick={() => handleAddToShoppingList(recipe.ingredients)}>
                        Add Ingredients to Shopping List
                     </button>
                  </div>
                  <p className="description">{recipe.description}</p>
                  <div className="recipe-details">
                    <div>
                      <h3>Ingredients</h3>
                      <ul>{recipe.ingredients.map((ing: string, i: number) => <li key={i}>{ing}</li>)}</ul>
                    </div>
                    <div>
                      <h3>Instructions</h3>
                      <ol>{recipe.instructions.map((step: string, i: number) => <li key={i}>{step}</li>)}</ol>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </main>

        {shoppingList.length > 0 && (
            <aside className="shopping-list-sidebar">
                <h3>Shopping List</h3>
                <ul>
                    {shoppingList.map((item, index) => (
                        <li key={index}>{item}</li>
                    ))}
                </ul>
                <button onClick={handleClearShoppingList} className="clear-list-button">Clear List</button>
            </aside>
        )}
      </div>
    </div>
  );
};

export default LLMSearch;
