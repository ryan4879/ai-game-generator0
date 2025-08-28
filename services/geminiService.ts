
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const getGameGenerationPrompt = (description: string, language: string): string => {
  switch (language) {
    case 'html':
      return `
        You are an expert game developer. Based on the following description, create a complete, single-file HTML game using HTML, CSS, and JavaScript.
        The entire code must be in a single HTML file. Do not include any external dependencies, imports, or files.
        The game should be fully functional and playable immediately when the HTML file is opened in a browser.
        The CSS must be inside a <style> tag in the <head>.
        The JavaScript must be inside a <script> tag before the closing </body> tag.
        The game should be visually appealing with a clear layout and instructions if necessary.
        Do not add any explanations, comments, or markdown formatting around the code. Provide only the raw HTML code.

        Game Description: "${description}"
      `;
    case 'python':
      return `
        You are an expert Python game developer specializing in the Pygame library.
        Based on the following description, create a complete, single-file Python script for a game.
        The script must be self-contained and rely only on the Pygame library.
        Assume the user has Pygame installed.
        The code should be well-structured, commented where necessary, and fully functional.
        Do not add any explanations or markdown formatting around the code block. Provide only the raw Python code.

        Game Description: "${description}"
      `;
    case 'lua':
       return `
        You are an expert game developer specializing in the LÖVE 2D game engine and Lua.
        Based on the following description, create a complete, single-file Lua script for a game.
        The script must be self-contained in a single main.lua file.
        The code should be well-structured and fully functional within the LÖVE 2D environment.
        Do not add any explanations or markdown formatting around the code block. Provide only the raw Lua code.

        Game Description: "${description}"
      `;
    case 'csharp':
      return `
        You are an expert game developer specializing in Unity and C#.
        Based on the following description, create a single, complete C# script that could be attached to a GameObject in Unity to run the game logic.
        The script should be self-contained and include all necessary logic. Assume standard Unity setup.
        Explain necessary scene setup in comments at the top of the script (e.g., required GameObjects, components, or assets).
        Do not add any explanations or markdown formatting around the code block. Provide only the raw C# code.

        Game Description: "${description}"
      `;
    default:
      return `Create a game based on this description: ${description}. Use the language: ${language}.`;
  }
};


export const generateGameCode = async (description: string, language: string): Promise<string> => {
  const prompt = getGameGenerationPrompt(description, language);
  
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: prompt,
    config: {
        temperature: 0.7,
    }
  });

  return (response.text || '').trim();
};

export const generateDeploymentGuide = async (language: string): Promise<string> => {
  const prompt = `
    You are a senior software deployment expert.
    Provide a clear, step-by-step guide for a beginner on how to publish a game created with ${language}.
    The guide should be comprehensive and easy to follow.
    Crucially, include a detailed section on how to package the game into an APK file for Android devices.
    If the language is not directly compilable to APK (like web technologies or Python), explain the wrapper technologies required (e.g., Cordova/Capacitor for web, Kivy/Buildozer for Python).
    Format the output using Markdown with clear headings, lists, and code blocks for any commands.
  `;

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: prompt,
  });

  return response.text || '';
};
