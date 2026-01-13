
import { GoogleGenAI, Type } from "@google/genai";
import { Project } from "../types";

export const getProjectInsights = async (projects: Project[]) => {
  // Correctly initialize GoogleGenAI using named parameter and environment variable directly
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const projectSummary = projects.map(p => ({
    name: p.name,
    cost: p.totalCost,
    spent: p.totalExpenditure,
    progress: p.physicalProgress,
    status: p.status,
    district: p.district
  }));

  const prompt = `Analyze the following developmental projects in Nepal and provide a brief strategic executive summary in Nepali language. 
  Identify potential risks (e.g., projects where expenditure is high but progress is low), 
  top performing districts, and overall health of the portfolio. 
  Keep the tone professional and helpful.
  
  Data: ${JSON.stringify(projectSummary)}
  
  Please format your response as a JSON object with:
  1. "executiveSummary": A paragraph summarizing everything.
  2. "riskAlerts": An array of strings identifying specific projects needing attention.
  3. "recommendations": An array of actionable steps.`;

  try {
    const response = await ai.models.generateContent({
      // Using gemini-3-pro-preview for complex reasoning and analysis tasks
      model: "gemini-3-pro-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            executiveSummary: { type: Type.STRING },
            riskAlerts: { type: Type.ARRAY, items: { type: Type.STRING } },
            recommendations: { type: Type.ARRAY, items: { type: Type.STRING } }
          },
          required: ["executiveSummary", "riskAlerts", "recommendations"]
        }
      }
    });

    // Directly access the text property as per guidelines
    return JSON.parse(response.text || "{}");
  } catch (error) {
    console.error("Gemini Insight Error:", error);
    return {
      executiveSummary: "डाटा प्रशोधन गर्दा समस्या आयो। कृपया पुन: प्रयास गर्नुहोस्।",
      riskAlerts: ["एआई सेवा उपलब्ध छैन"],
      recommendations: ["इन्टरनेट जडान जाँच गर्नुहोस्"]
    };
  }
};
