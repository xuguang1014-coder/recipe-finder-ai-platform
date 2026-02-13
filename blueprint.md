# Project Blueprint

## Overview

This is a React-based recipe discovery platform. Users can search for recipes, view details, and create a shopping list of ingredients. The application is designed to be visually appealing and easy to use. It now features two modes of search: a classic API-based search and an experimental AI-powered search.

## Implemented Features

*   **Initial Setup:**
    *   Converted the initial Javascript file into a React/TypeScript application (`RecipePlatform.tsx`).
    *   Styled the application using CSS (`RecipePlatform.css`, `App.css`) for a modern look and feel.
    *   Set up the main `App.tsx` to render the recipe platform.

*   **Routing & Navigation:**
    *   Installed `react-router-dom` to enable multi-page navigation.
    *   Created a main navigation header in `App.tsx` to switch between "Classic Search" and "AI Search" pages.

*   **Classic Search Page (`/`):**
    *   This page uses a traditional API-based approach to find recipes.
    *   **API:** It currently uses the free **TheMealDB API**.
    *   **Functionality:**
        *   Search for recipes by name.
        *   Filter recipes by cuisine/area.
        *   Add recipe ingredients to a global shopping list.
        *   View links to purchase ingredients from online retailers.

*   **AI Search Page (`/llm-search`):**
    *   This page demonstrates a modern, flexible search experience using a simulated Large Language Model (LLM).
    *   **Simulated Backend:** The `LLMSearch.tsx` component includes a `fakeLlmSearch` function that mimics a call to a backend service. This function returns a pre-defined set of structured recipe data, including ingredients and instructions.
    *   **Functionality:**
        *   Users can enter natural language queries (e.g., "healthy pasta dinner").
        *   Displays detailed recipe cards with full ingredient lists and step-by-step instructions.
        *   Users can add all ingredients from an AI-generated recipe to the shopping list.

## Next Steps & Future Enhancements

*   **Implement a Real LLM Backend:** The next logical step is to replace the `fakeLlmSearch` simulation with a real backend service. This service would:
    1.  Receive a search query from the React frontend.
    2.  Construct a detailed prompt for an LLM (like Google's Gemini).
    3.  Securely call the LLM API.
    4.  Parse the LLM's response and return it to the frontend in a consistent JSON format.
*   **Refine the UI:** The AI-generated recipes provide more detail. The UI could be further improved to better display this information, perhaps with collapsible sections for ingredients and instructions.
*   **State Management:** As the application grows, consider a more robust state management solution like Zustand or Redux Toolkit to manage the shopping list and other shared states between pages.
