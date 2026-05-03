const axios = require('axios');
const settings = require('../config/settings');

class FrontendAgent {
    constructor() {
        this.name = 'Gemini (Frontend)';
        this.model = settings.MODELS.FRONTEND;
        this.apiKey = settings.GEMINI_API_KEY;
        this.apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${this.model}:generateContent?key=${this.apiKey}`;
    }

    /**
     * Generate frontend code based on the UI/UX Blueprint
     */
    async execute(taskDescription, uiBlueprint) {
        console.log(`[${this.name}] Starting task: ${taskDescription}`);
        console.log(`[${this.name}] Analyzing UI Blueprint...`);
        
        try {
            const prompt = `
            You are an expert Frontend Developer.
            Task: ${taskDescription}
            
            UI Blueprint:
            ${JSON.stringify(uiBlueprint, null, 2)}
            
            Generate the corresponding frontend code (React/Next.js) for this dashboard. Return ONLY the code without any extra markdown formatting or explanation.
            `;

            const response = await axios.post(this.apiUrl, {
                contents: [{
                    parts: [{ text: prompt }]
                }]
            }, {
                headers: {
                    'Content-Type': 'application/json'
                }
            });

            const frontendCode = response.data.candidates[0].content.parts[0].text;

            return {
                status: 'success',
                agent: this.name,
                output: frontendCode
            };
        } catch (error) {
            console.error(`[${this.name}] Error:`, error.response ? JSON.stringify(error.response.data) : error.message);
            return {
                status: 'error',
                agent: this.name,
                output: error.message
            };
        }
    }
}

module.exports = FrontendAgent;
