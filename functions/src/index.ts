import * as functions from "firebase-functions";
import OpenAI from "openai";

// Initialize OpenAI with the API key from Firebase config
const openai = new OpenAI({
  apiKey: functions.config().openai.key,
});

export const llmSearch = functions.https.onCall(async (data, context) => {
  // Ensure the user has provided a query
  if (!data.query) {
    throw new functions.https.HttpsError(
      "invalid-argument",
      "The function must be called with one argument 'query' containing the recipe search.",
    );
  }

  const query = data.query;
  const systemPrompt = `You are a helpful recipe assistant. A user is searching for a recipe.
Based on the user's query, provide a single, delicious recipe in a specific JSON format.
The JSON object must have a single root key named "recipe".
The "recipe" object must contain the following keys: "name", "description", "ingredients" (an array of objects with "name" and "quantity"), and "instructions" (an array of strings).
Do not include any other text, formatting, or introductory sentences in your response. Your entire response must be only the JSON object.`;

  try {
    const completion = await openai.chat.completions.create({
      messages: [
        {
          role: "system",
          content: systemPrompt,
        },
        {
          role: "user",
          content: query,
        },
      ],
      model: "gpt-3.5-turbo",
      response_format: { type: "json_object" },
    });

    const jsonResponse = completion.choices[0].message.content;

    if (!jsonResponse) {
      throw new Error("Received an empty response from OpenAI.");
    }

    // The response from the LLM is a JSON string, so we need to parse it.
    const json = JSON.parse(jsonResponse);

    return json;
  } catch (error) {
    console.error("Error calling OpenAI API:", error);
    throw new functions.https.HttpsError(
      "internal",
      "Failed to generate recipe from LLM.",
    );
  }
});
