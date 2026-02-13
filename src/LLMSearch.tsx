import React, { useState } from 'react';
import './RecipePlatform.css'; // Re-using the same CSS for a consistent look

// --- Simulated LLM Search Function ---
const fakeLlmSearch = async (query: string) => {
    console.log(`Simulating LLM search for: "${query}"`);
    await new Promise(resolve => setTimeout(resolve, 1500)); // Increased delay for effect
    return [
        {
            id: 'llm-1',
            name: 'Spicy Mango & Avocado Salad',
            image: 'https://images.pexels.com/photos/5638590/pexels-photo-5638590.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
            ingredients: [
                '1 ripe mango, diced',
                '1 large avocado, diced',
                '1/2 red onion, thinly sliced',
                '1 jalapeno, minced',
                '1/4 cup fresh cilantro, chopped',
                'Juice of 1 lime',
                '2 tbsp olive oil',
                'Salt and pepper to taste'
            ],
            instructions: '1. In a medium bowl, gently combine the diced mango, avocado, red onion, and jalapeno. 2. In a small bowl, whisk together the lime juice, olive oil, salt, and pepper. 3. Pour the dressing over the mango and avocado mixture and toss gently to combine. 4. Stir in the fresh cilantro just before serving. Best enjoyed immediately.'
        },
        {
            id: 'llm-2',
            name: 'Gourmet Mushroom Risotto',
            image: 'https://images.pexels.com/photos/3631/summer-food-garden-dinner.jpg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
            ingredients: [
                '1 tbsp olive oil',
                '1 shallot, finely chopped',
                '8 oz mixed mushrooms (cremini, shiitake), sliced',
                '1 1/2 cups Arborio rice',
                '1/2 cup dry white wine',
                '4 cups warm vegetable broth',
                '1/2 cup grated Parmesan cheese',
                '2 tbsp butter',
                'Fresh parsley, for garnish'
            ],
            instructions: '1. In a large skillet, heat olive oil over medium heat. Add the shallot and cook until softened. 2. Add the mushrooms and cook until they have released their moisture and started to brown. 3. Stir in the Arborio rice and cook for 1 minute until the grains are translucent at the edges. 4. Pour in the white wine and cook until it has been completely absorbed, stirring constantly. 5. Add the warm vegetable broth, one ladleful at a time, allowing each addition to be absorbed before adding the next. 6. Once the rice is creamy and al dente, remove from heat and stir in the Parmesan cheese and butter. Garnish with fresh parsley.'
        }
    ];
};

const LLMSearch: React.FC = () => {
    const [recipes, setRecipes] = useState<any[]>([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [loading, setLoading] = useState(false);
    const [shoppingList, setShoppingList] = useState<Set<string>>(new Set());
    const [showGroceryLinks, setShowGroceryLinks] = useState(false);

    const searchRecipes = async () => {
        if (!searchQuery) return;
        setLoading(true);
        setRecipes([]);
        setShowGroceryLinks(false);
        const llmResults = await fakeLlmSearch(searchQuery);
        setRecipes(llmResults);
        setLoading(false);
    };

    const addToShoppingList = (ingredients: string[]) => {
        const newShoppingList = new Set(shoppingList);
        ingredients.forEach(ingredient => {
            newShoppingList.add(ingredient);
        });
        setShoppingList(newShoppingList);
    };

    const removeFromShoppingList = (ingredient: string) => {
        const newShoppingList = new Set(shoppingList);
        newShoppingList.delete(ingredient);
        setShoppingList(newShoppingList);
    };

    const clearShoppingList = () => {
        setShoppingList(new Set());
        setShowGroceryLinks(false);
    };

    const generateGroceryLinks = () => {
        setShowGroceryLinks(true);
    };

    return (
        <div className="container">
            <div className="main-content">
                <div className="search-container">
                    <input 
                        id="search-input" 
                        type="text" 
                        placeholder="Ask for a recipe, e.g., 'healthy vegan pasta'" 
                        value={searchQuery} 
                        onChange={(e) => setSearchQuery(e.target.value)} 
                        onKeyPress={(e) => e.key === 'Enter' && searchRecipes()}
                    />
                    <button id="search-button" onClick={searchRecipes} disabled={loading}>
                        {loading ? 'Thinking...' : 'Search with AI'}
                    </button>
                </div>

                <div className="results-container">
                    <h2>AI-Powered Recipes</h2>
                    <div id="recipe-results">
                        {loading && <div className="loader"></div>}
                        {recipes.length === 0 && !loading && <p className="placeholder-text">Ask the AI for a recipe to get started!</p>}
                        {recipes.map(recipe => (
                            <div key={recipe.id} className="recipe-card-llm">
                                <img src={recipe.image} alt={recipe.name} />
                                <div className="recipe-card-content">
                                    <h3>{recipe.name}</h3>
                                    <div className="recipe-details-llm">
                                        <h4>Ingredients:</h4>
                                        <ul>
                                            {recipe.ingredients.map((ing: string, i: number) => <li key={i}>{ing}</li>)}
                                        </ul>
                                        <h4>Instructions:</h4>
                                        <p>{recipe.instructions}</p>
                                    </div>
                                    <button className="add-to-list-btn" onClick={() => addToShoppingList(recipe.ingredients)}>Add to Shopping List</button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="sidebar">
                <div className="shopping-list-container">
                    <h2>Shopping List</h2>
                    <div id="shopping-list">
                        <ul>
                            {shoppingList.size === 0 ? (
                                <li>Your shopping list is empty.</li>
                            ) : (
                                Array.from(shoppingList).map((item, index) => (
                                    <li key={index}>
                                        <span>{item}</span>
                                        <button className="remove-item-btn" onClick={() => removeFromShoppingList(item)}>×</button>
                                    </li>
                                ))
                            )}
                        </ul>
                    </div>
                    {shoppingList.size > 0 && (
                        <div className="shopping-list-actions">
                             <button id="buy-ingredients-btn" onClick={generateGroceryLinks}>Buy Ingredients</button>
                             <button id="clear-list-btn" onClick={clearShoppingList}>Clear List</button>
                        </div>
                    )}
                    {showGroceryLinks && (
                        <div id="grocery-links">
                            <h3>Where to Buy</h3>
                            <ul>
                                {Array.from(shoppingList).map((item, index) => (
                                    <li key={index}>
                                        <span>{item}</span>
                                        <div className="grocer-links">
                                            <a href={`https://www.amazon.com/fresh/s?k=${encodeURIComponent(item)}`} target="_blank" rel="noopener noreferrer">Amazon</a>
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
        </div>
    );
};

export default LLMSearch;
