
import { GoogleGenAI } from "@google/genai";
import { AnovaResults } from '../types';

const getApiKey = (): string => {
    const apiKey = process.env.API_KEY;
    if (!apiKey) {
        throw new Error("API_KEY environment variable not set.");
    }
    return apiKey;
};

export async function getAnovaInterpretation(results: AnovaResults): Promise<string> {
    try {
        const ai = new GoogleGenAI({ apiKey: getApiKey() });
        const { fStat, dfb, dfw } = results;

        const prompt = `
            You are a helpful statistics assistant. Your role is to interpret the results of a one-way ANOVA test for a user who may not be a statistics expert.
            
            Here are the results:
            - F-statistic: ${fStat.toFixed(3)}
            - Degrees of freedom (numerator): ${dfb}
            - Degrees of freedom (denominator): ${dfw}
            
            Please provide a concise interpretation based on a standard significance level (alpha = 0.05).
            
            Your response should follow these steps:
            1.  Start by clearly stating the calculated F-statistic value.
            2.  Explain what the F-statistic represents in simple terms (the ratio of variance between groups to variance within groups).
            3.  Conclude whether the result is statistically significant. You will need to compare the F-statistic to a critical F-value, but you can infer this. Generally, a higher F-value suggests significance.
            4.  Explain what a statistically significant (or non-significant) result means in the context of comparing the group means.
            
            Keep the tone professional, clear, and easy to understand. Do not mention critical F-values explicitly from a table, but base your conclusion on the magnitude of the F-statistic.
        `;

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
        });

        if (response.text) {
            return response.text;
        } else {
            return "Could not generate an interpretation from the model.";
        }
    } catch (error) {
        console.error("Error calling Gemini API:", error);
        return "An error occurred while generating the interpretation. Please check your API key and network connection.";
    }
}
