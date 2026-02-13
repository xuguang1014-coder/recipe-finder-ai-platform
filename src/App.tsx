
import React from 'react';
import {
    BrowserRouter as Router,
    Routes,
    Route,
    Link,
    NavLink
} from 'react-router-dom';
import RecipePlatform from './RecipePlatform';
import LLMSearch from './LLMSearch';
import './App.css';

const App: React.FC = () => {
    return (
        <Router>
            <header className="app-header">
                <h1>Recipe Finder</h1>
                <nav>
                    <NavLink to="/" className={({ isActive }) => (isActive ? 'active' : '')}>Classic Search</NavLink>
                    <NavLink to="/llm-search" className={({ isActive }) => (isActive ? 'active' : '')}>AI Search</NavLink>
                </nav>
            </header>
            <main>
                <Routes>
                    <Route path="/" element={<RecipePlatform />} />
                    <Route path="/llm-search" element={<LLMSearch />} />
                </Routes>
            </main>
        </Router>
    );
};

export default App;
