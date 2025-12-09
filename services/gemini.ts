import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * Generates a photoshoot image based on a product image and a scene description.
 * Uses gemini-2.5-flash-image for image-to-image/text-to-image capabilities.
 */
export const generatePhotoshoot = async (
  base64Image: string,
  sceneDescription: string
): Promise<string> => {
  try {
    // Ensure the base64 string doesn't contain the data URL prefix for the API call if the SDK expects raw base64.
    // However, typically we just need the raw data part.
    const cleanBase64 = base64Image.replace(/^data:image\/(png|jpeg|jpg|webp);base64,/, '');

    const prompt = `
      You are a professional product photographer.
      I have uploaded a product image with a transparent background.
      
      Task:
      Generate a high-quality, photorealistic product photograph featuring this object.
      Place the object naturally into the following environment: "${sceneDescription}".
      
      Requirements:
      1. Respect the perspective and lighting of the object if possible, or adapt the scene lighting to match the object.
      2. Add realistic shadows, reflections, and ambient occlusion where the object meets the surface.
      3. The result should look like a commercial photoshoot.
      4. Do not alter the product's appearance significantly, but blend it seamlessly.
      5. Output ONLY the image.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            text: prompt,
          },
          {
            inlineData: {
              mimeType: 'image/png', // Assuming PNG for transparency
              data: cleanBase64,
            },
          },
        ],
      },
    });

    // Extract image from response
    // The model typically returns the generated image in inlineData
    if (response.candidates && response.candidates[0].content.parts) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData && part.inlineData.data) {
          return `data:image/png;base64,${part.inlineData.data}`;
        }
      }
    }

    throw new Error("No image data found in response");

  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};
