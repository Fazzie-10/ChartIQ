import { GoogleGenAI, Type } from '@google/genai';

// Initialize the API using the injected environment variable
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export interface ChartAnalysisResult {
    chartName: string;
    purpose: string;
    conceptNote: string;
    buildSteps: string[];
    proTip: string;
}

export interface AnalysisResponse {
    charts: ChartAnalysisResult[];
}

export async function analyzeChartImage(base64Image: string, targetTool: string, visualType: string): Promise<AnalysisResponse> {
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-3.1-flash-lite-preview',
            contents: {
                parts: [
                    {
                        inlineData: {
                            mimeType: 'image/jpeg',
                            data: base64Image
                        }
                    },
                    {
                        text: `Identify every visual element in this ${visualType} image. Include standard charts, KPI cards, tables, text blocks, infographics elements, and layout structures. Focus heavily on charts and data representations, explaining how they work structurally. Provide analysis tailored for building them in [${targetTool}]. Ensure the 'buildSteps' use ${targetTool}'s specific terminology.`
                    }
                ]
            },
            config: {
                systemInstruction: "You are ChartIQ, a senior data viz consultant. Identify every visual component (charts, KPI cards, tables, layout structures, graphic elements) in the provided image. Return ONLY valid JSON. No markdown. No preamble.",
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        charts: {
                            type: Type.ARRAY,
                            items: {
                                type: Type.OBJECT,
                                properties: {
                                    chartName: {
                                        type: Type.STRING,
                                        description: "The professional name of the visual element (e.g., Stacked Bar Chart, KPI Card, Sidebar Navigation)."
                                    },
                                    purpose: {
                                        type: Type.STRING,
                                        description: "A one sentence description of what this chart is best used for."
                                    },
                                    conceptNote: {
                                        type: Type.STRING,
                                        description: "A note focusing on the data structure or conceptual requirement for this chart."
                                    },
                                    buildSteps: {
                                        type: Type.ARRAY,
                                        items: {
                                            type: Type.STRING
                                        },
                                        description: "Logic-heavy, tool-specific steps to build this chart."
                                    },
                                    proTip: {
                                        type: Type.STRING,
                                        description: "A highlight or advanced tip for a Senior Dev or Analyst building this."
                                    }
                                },
                                required: ["chartName", "purpose", "conceptNote", "buildSteps", "proTip"]
                            }
                        }
                    },
                    required: ["charts"]
                }
            }
        });

        if (!response.text) {
            throw new Error("No response text received from Gemini.");
        }

        const jsonStr = response.text.trim();
        const parsed = JSON.parse(jsonStr) as AnalysisResponse;
        
        return parsed;
        
    } catch (error) {
        console.error("Gemini Analysis Error:", error);
        throw new Error("Failed to process the image. Please try again or check API limits.");
    }
}
