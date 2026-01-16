
import { GoogleGenAI } from "@google/genai";

const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY || "" });

export const getMarketInsight = async (query: string) => {
  try {
    const ai = getAI();
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `You are a professional financial analyst at Bullseye Research. Provide a concise, institutional-grade answer to this market query: ${query}`,
      config: {
        temperature: 0.7,
        topP: 0.9,
      }
    });
    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm sorry, I'm currently unable to process market intelligence requests. Please try again later.";
  }
};

export const summarizeReport = async (reportTitle: string, excerpt: string) => {
  try {
    const ai = getAI();
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Summarize the following financial report into 3 key takeaways:
      Title: ${reportTitle}
      Excerpt: ${excerpt}`,
      config: {
        temperature: 0.3,
      }
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Summarization Error:", error);
    return "Summary unavailable.";
  }
};
