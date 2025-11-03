import { GoogleGenAI, Type } from "@google/genai";

interface ParsedItem {
  name: string;
  qty: number;
  unit?: string;
}

export const parseGroceryListFromText = async (text: string): Promise<ParsedItem[]> => {
  try {
    if (!process.env.API_KEY) {
      throw new Error("API_KEY environment variable not set");
    }
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

    const prompt = `Parse the following grocery list, which might be in Hindi, English, or a mix (Hinglish). Extract item names, quantities, and units (like kg, g, litre, piece, packet). If a quantity is not specified, assume it is 1. If a unit is not specified, leave it blank. Provide the output as a valid JSON array of objects, where each object has a "name" (string), "qty" (number), and an optional "unit" (string).

    Example 1:
    Input: "do kilo cheeni aur ek bread ka packet"
    Output: [{"name": "cheeni", "qty": 2, "unit": "kg"}, {"name": "bread", "qty": 1, "unit": "packet"}]

    Example 2:
    Input: "milk, onion, 5 kg atta"
    Output: [{"name": "milk", "qty": 1}, {"name": "onion", "qty": 1}, {"name": "atta", "qty": 5, "unit": "kg"}]
    
    Example 3:
    Input: "500g paneer"
    Output: [{"name": "paneer", "qty": 500, "unit": "g"}]

    Here is the list to parse:
    "${text}"
    `;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              name: {
                type: Type.STRING,
                description: "The name of the grocery item.",
              },
              qty: {
                type: Type.NUMBER,
                description: "The quantity of the grocery item.",
              },
              unit: {
                type: Type.STRING,
                description: "The unit of measurement for the quantity (e.g., kg, g, litre, packet).",
              },
            },
            required: ["name", "qty"],
          },
        },
      },
    });
    
    const jsonString = response.text.trim();
    const parsedResult = JSON.parse(jsonString);
    
    // Basic validation
    if (Array.isArray(parsedResult) && parsedResult.every(item => typeof item.name === 'string' && typeof item.qty === 'number')) {
      return parsedResult as ParsedItem[];
    }
    
    return [];

  } catch (error) {
    console.error("Error calling Gemini API:", error);
    return []; // Return empty array on error to allow fallback
  }
};
