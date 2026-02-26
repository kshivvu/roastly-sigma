import axios from "axios";
import dotenv from "dotenv";
dotenv.config();

const checkModels = async () => {
  try {
    const res = await axios.get(`https://generativelanguage.googleapis.com/v1beta/models?key=${process.env.GEMINI_API_KEY}`);
    console.log("Available models:", res.data.models.map(m => m.name));
  } catch (e) {
    console.error("Check failed:", e.message);
  }
};

const generateSarcasticSlug = async (originalUrl) => {
  try {
    const prompt = `
    Generate a short, funny, sarcastic roasting URL slug for someone visiting this link: ${originalUrl}.
    Rules:
    - Max 5 words
    - Be totally Brutal
    - Lowercase only
    - Hyphen-separated
    - Return ONLY the slug text, no quotes, no explanations.
    `;

    const response = await axios.post(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
      {
        contents: [{ parts: [{ text: prompt }] }],
        // Optional: Lower safety settings if the "roasts" get blocked
        safetySettings: [
          { category: "HARM_CATEGORY_HARASSMENT", threshold: "BLOCK_NONE" }
        ]
      }
    );

    // Safely access the text
    const rawText = response.data?.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!rawText) throw new Error("No response from AI");

    const slug = rawText
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, "") // Remove special chars
      .replace(/\s+/g, "-")         // Spaces to hyphens
      .replace(/-+/g, "-")          // Remove double hyphens
      .slice(0, 50);                // Cap length just in case

    console.log("Generated Slug:", slug);
    // checkModels();
    return slug;
  } catch (error) {
    console.error("AI Error:", error.response?.data || error.message);
    return "clueless-user-link"; // Fallback slug
  }
};

export default generateSarcasticSlug;