import * as functions from "firebase-functions";
import { GoogleGenerativeAI } from "@google/generative-ai";

const API_KEY = "AIzaSyCa0LZw-cfdBFHVFPTS3-Su3qKgQlmTeHY";
const genAI = new GoogleGenerativeAI(API_KEY);

export const llmSearch = functions.https.onCall(async (data, context) => {
  const model = genAI.getGenerativeModel({ model: "gemini-pro"});

  const query = data.query;
  const prompt = `You are a helpful recipe assistant. A user is searching for a recipe.

User query: "${query}"

Based on this query, provide a recipe in the following JSON format:

{
  "recipe": {
    "name": "Recipe Name",
    "description": "A short, enticing description of the recipe.",
    "ingredients": [
      {
        "name": "Ingredient Name",
        "quantity": "e.g., 1 cup, 2 tbsp, 100g"
      }
    ],
    "instructions": [
      "Step 1...",
      "Step 2..."
    ]
  }
}

Do not include any other text or formatting in your response. Just the JSON.`;

  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = await response.text();

    // The response from the LLM is a string, so we need to parse it into a JSON object.
    const json = JSON.parse(text);

    return json;
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new functions.https.HttpsError("internal", "Failed to generate recipe from LLM.");
  }
});
