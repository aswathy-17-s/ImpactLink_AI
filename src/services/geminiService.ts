import { GoogleGenerativeAI } from "@google/generative-ai";

// Store API key (in production, use environment variables)
let geminiApiKey: string = "";

export function setGeminiApiKey(apiKey: string) {
  geminiApiKey = apiKey;
}

export function getGeminiApiKey(): string {
  return geminiApiKey;
}

export async function sendMessageToGemini(
  message: string,
  conversationHistory: Array<{ role: "user" | "model"; parts: string }>
): Promise<string> {
  if (!geminiApiKey) {
    throw new Error("Gemini API key not set. Please provide your API key in settings.");
  }

  try {
    const genAI = new GoogleGenerativeAI(geminiApiKey);
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash-exp" });

    // Create chat with history
    const chat = model.startChat({
      history: conversationHistory.map(msg => ({
        role: msg.role,
        parts: [{ text: msg.parts }],
      })),
      generationConfig: {
        maxOutputTokens: 1000,
        temperature: 0.7,
      },
    });

    const result = await chat.sendMessage(message);
    const response = await result.response;
    return response.text();
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    
    if (error.message?.includes("API key")) {
      throw new Error("Invalid API key. Please check your Gemini API key.");
    } else if (error.message?.includes("quota")) {
      throw new Error("API quota exceeded. Please try again later.");
    } else if (error.message?.includes("404")) {
      throw new Error("Model not available. Please update your Gemini API key.");
    } else {
      throw new Error(`Failed to get response from AI: ${error.message || "Please try again."}`);
    }
  }
}

// AI Mentor specific prompts
export async function getAIMentorResponse(
  userMessage: string,
  context: "sustainability" | "projects" | "general" = "general"
): Promise<string> {
  if (!geminiApiKey) {
    return "⚠️ Please set your Gemini API key to enable AI responses. You can get a free API key from https://makersuite.google.com/app/apikey";
  }

  const systemPrompt = `You are an AI Mentor for ImpactLink, a sustainability and eco-focused platform for students. 
Your role is to:
- Provide guidance on environmental projects and sustainability initiatives
- Suggest eco-friendly practices and solutions
- Help students find relevant projects and opportunities
- Encourage positive environmental action
- Be supportive, educational, and inspiring

Keep responses concise, friendly, and actionable. Focus on sustainability, environmental conservation, and student engagement.`;

  try {
    const genAI = new GoogleGenerativeAI(geminiApiKey);
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash-exp" });

    const prompt = `${systemPrompt}\\n\\nUser: ${userMessage}\\n\\nAI Mentor:`;
    
    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text();
  } catch (error: any) {
    console.error("AI Mentor Error:", error);
    
    if (error.message?.includes("API key")) {
      return "⚠️ Invalid API key. Please check your Gemini API key in settings.";
    } else if (error.message?.includes("quota")) {
      return "⚠️ API quota exceeded. Please try again later or check your Google Cloud billing.";
    } else if (error.message?.includes("404")) {
      return "⚠️ Model not available. Please check your API key or try again later.";
    } else {
      return `⚠️ Unable to connect to AI: ${error.message || "Please try again."}`;
    }
  }
}

// Chat assistance for regular messaging
export async function getChatSuggestion(message: string): Promise<string> {
  if (!geminiApiKey) {
    return "";
  }

  try {
    const genAI = new GoogleGenerativeAI(geminiApiKey);
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash-exp" });

    const prompt = `You are helping a student on an eco-focused platform. Suggest a brief, friendly response to this message (max 50 words): "${message}"`;
    
    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text();
  } catch (error) {
    return "";
  }
}