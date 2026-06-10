import { GoogleGenAI } from "@google/genai";

async function main() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.error("GEMINI_API_KEY not found in environment variables!");
    return;
  }
  
  const ai = new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });

  const imageUrl = "https://res.cloudinary.com/dslngzls6/image/upload/v1781082514/132004419_102202405132822_8403330763087549655_n_rbwofu.jpg";
  console.log("Downloading image and converting to base64...");
  
  try {
    const res = await fetch(imageUrl);
    if (!res.ok) {
      throw new Error(`Failed to fetch image: ${res.statusText}`);
    }
    const buffer = await res.arrayBuffer();
    const base64 = Buffer.from(buffer).toString("base64");

    console.log("Analyzing image with gemini-3.1-flash-lite...");
    const response = await ai.models.generateContent({
      model: "gemini-3.1-flash-lite",
      contents: [
        {
          inlineData: {
            mimeType: "image/jpeg",
            data: base64
          }
        },
        "Describe this logo in detail (symbols, text, shields, crest, objects, stars, shape, etc.) and give the dominant Hex color codes (at least primary brand, secondary accent, and light/dark backgrounds) that we should use for a premium redesigned web application matching this school brand. Be highly specific with color hex values (e.g., #XXXXXX)!"
      ]
    });

    console.log("\n=== GEMINI LOGO ANALYSIS RESULT ===");
    console.log(response.text);
    console.log("===================================\n");
  } catch (err: any) {
    console.error("Error analyzing logo:", err?.message || err);
  }
}

main();
