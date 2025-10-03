
import { GoogleGenAI } from '@google/genai';
import { SimulationResult, ScenarioConfig } from '../types';

export const generateInsights = async (
  ai: GoogleGenAI,
  result: SimulationResult,
  config: ScenarioConfig
): Promise<string> => {
    const prompt = `
    Analyze the following cybersecurity simulation report and provide actionable insights.

    **Simulation Context:**
    - **Network Environment:** ${config.networkType}
    - **Attack Vectors Simulated:** ${config.attackVectors.join(', ')}
    - **Defensive Mechanisms Deployed:** ${config.defenseMechanisms.join(', ')}

    **Simulation Outcome:**
    - **Detected Attacks:** ${result.detectedAttacks}
    - **Undetected/Missed Attacks:** ${result.missedAttacks}
    - **Final Impact Score (remaining health):**
        - Confidentiality: ${result.impact.confidentiality}%
        - Integrity: ${result.impact.integrity}%
        - Availability: ${result.impact.availability}%
    
    A key compromise event was: "${result.finalLog.find(e => e.type === 'COMPROMISE')?.description || 'N/A'}"
    A key detection event was: "${result.finalLog.find(e => e.type === 'DETECTION')?.description || 'N/A'}"

    **Your Task:**
    Act as a senior cybersecurity analyst. Based on this data, provide a concise report with actionable recommendations. Structure your response using Markdown with the following sections:
    1.  **### Overall Assessment:** A brief, high-level summary of the simulation's outcome.
    2.  **### Key Vulnerabilities Identified:** What were the likely weak points based on the results?
    3.  **### Actionable Recommendations:** Provide a bulleted list of specific, prioritized steps to improve the security posture. Focus on:
        - Security Architecture Improvements
        - Patching & Configuration Management
        - Incident Response Protocols
        - Security Awareness Training
    `;

  try {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
            systemInstruction: "You are a world-class cybersecurity analyst providing insights on simulation data. Be concise, clear, and focus on actionable advice.",
            temperature: 0.5,
        }
    });

    return response.text;
  } catch (error) {
    console.error("Gemini API call failed:", error);
    throw new Error("Failed to generate insights from the AI model.");
  }
};
