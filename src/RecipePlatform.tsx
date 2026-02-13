
import React, { useState } from 'react';
import './RecipePlatform.css';

const RecipePlatform: React.FC = () => {
    const [shoppingList, setShoppingList] = useState<Set<string>>(new Set());
    const [recipes, setRecipes] = useState<any[]>([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [cuisine, setCuisine] = useState('');
    const [loading, setLoading] = useState(false);
    const [showGroceryLinks, setShowGroceryLinks] = useState(false);

    const searchRecipes = async () => {
        setLoading(true);
        setRecipes([]);
        let apiUrl = `https://www.themealdb.com/api/json/v1/1/search.php?s=${searchQuery}`;

        try {
            const response = await fetch(apiUrl);
            const data = await response.json();
            let meals = data.meals || [];

            if (cuisine) {
                const cuisineResponse = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?a=${cuisine}`);
                const cuisineData = await cuisineResponse.json();
                const cuisineMeals = cuisineData.meals || [];
                const cuisineMealIds = new Set(cuisineMeals.map((meal: any) => meal.idMeal));
                meals = meals.filter((meal: any) => cuisineMealIds.has(meal.idMeal));
            }

            setRecipes(meals);
        } catch (error) {
            console.error('Error fetching recipes:', error);
        }
        setLoading(false);
    };

    const addToShoppingList = (recipe: any) => {
        const newShoppingList = new Set(shoppingList);
        for (let i = 1; i <= 20; i++) {
            const ingredient = recipe[`strIngredient${i}`];
            const measure = recipe[`strMeasure${i}`];
            if (ingredient) {
                newShoppingList.add(`${measure} ${ingredient}`.trim());
            }
        }
        setShoppingList(newShoppingList);
    };

    const generateGroceryLinks = () => {
        setShowGroceryLinks(true);
    };

    const displayShoppingList = () => {
        if (shoppingList.size === 0) {
            return <li>Your shopping list is empty.</li>;
        }
        return Array.from(shoppingList).map((item, index) => <li key={index}>{item}</li>);
    };

    return (
        <div className="container">
            <div className="search-container">
                <input id="search-input" type="text" placeholder="e.g., Spicy Chicken Noodles" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
                <select id="cuisine-select" value={cuisine} onChange={(e) => setCuisine(e.target.value)}>
                    <option value="">All Cuisines</option>
                    <option value="American">American</option>
                    <option value="British">British</option>
                    <option value="Canadian">Canadian</option>
                    <option value="Chinese">Chinese</option>
                    <option value="Croatian">Croatian</option>
                    <option value="Dutch">Dutch</option>
                    <option value="Egyptian">Egyptian</option>
                    <option value="French">French</option>
                    <option value="Greek">Greek</option>
                    <option value="Indian">Indian</option>
                    <option value="Irish">Irish</option>
                    <option value="Italian">Italian</option>
                    <option value="Jamaican">Jamaican</option>
                    <option value="Japanese">Japanese</option>
                    <option value="Kenyan">Kenyan</option>
                    <option value="Malaysian">Malaysian</option>
                    <option value="Mexican">Mexican</option>
                    <option value="Moroccan">Moroccan</option>
                    <option value="Polish">Polish</option>
                    <option value="Portuguese">Portuguese</option>
                    <option value="Russian">Russian</option>
                    <option value="Spanish">Spanish</option>
                    <option value="Thai">Thai</option>
                    <option value="Turkish">Turkish</option>
                    <option value="Vietnamese">Vietnamese</option>
                </select>
                <button id="search-button" onClick={searchRecipes}>Search</button>
            </div>
            <div className="results-container">
                <h2>Recipes</h2>
                <div id="recipe-results">
                    {loading && <p>Searching for delicious recipes...</p>}
                    {recipes.length === 0 && !loading && <p>No matching recipes found. Try a different search!</p>}
                    {recipes.map(recipe => (
                        <div key={recipe.idMeal} className="recipe-card">
                            <img src={recipe.strMealThumb} alt={recipe.strMeal} />
                            <div className="recipe-card-content">
                                <h3>{recipe.strMeal}</h3>
                                <div className="card-buttons">
                                    <button className="add-to-list-btn" onClick={() => addToShoppingList(recipe)}>Add to Shopping List</button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <div className="shopping-list-container">
                <h2>Shopping List</h2>
                <div id="shopping-list">
                    <ul>{displayShoppingList()}</ul>
                </div>
                {shoppingList.size > 0 && <button id="buy-ingredients-btn" onClick={generateGroceryLinks}>Buy Ingredients Online</button>}
                {showGroceryLinks && (
                    <div id="grocery-links">
                        <h3>Where to Buy Your Ingredients</h3>
                        <ul>
                            {Array.from(shoppingList).map((item, index) => (
                                <li key={index}>
                                    <span>{item}</span>
                                    <div className="grocer-links">
                                        <a href={`https://www.amazon.com/fresh/s?k=${encodeURIComponent(item)}`} target="_blank" rel="noopener noreferrer">Amazon Fresh</a>
                                        <a href={`https://www.instacart.com/store/search/${encodeURIComponent(item)}`} target="_blank" rel="noopener noreferrer">Instacart</a>
                                        <a href={`https://www.walmart.com/search?q=${encodeURIComponent(item)}`} target="_blank" rel="noopener noreferrer">Walmart</a>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
            </div>
        </div>
    );
};

export default RecipePlatform;
