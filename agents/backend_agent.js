const axios = require('axios');
const settings = require('../config/settings');

class BackendAgent {
    constructor() {
        this.name = 'Deepseek (Backend)';
        this.model = settings.MODELS.BACKEND;
        this.apiKey = settings.DEEPSEEK_API_KEY;
        this.apiUrl = 'https://api.deepseek.com/chat/completions';
    }

    /**
     * Generate backend code (e.g. Laravel) based on the requirement
     */
    async execute(taskDescription, frontendContext) {
        console.log(`[${this.name}] Starting task: ${taskDescription}`);
        
        try {
            const prompt = `
            You are an expert Backend Developer.
            Task: ${taskDescription}
            
            Frontend Context (as reference):
            ${frontendContext}
            
            Generate the corresponding backend code (Laravel/PHP). Return ONLY the code without any extra markdown or explanation.
            `;

            const response = await axios.post(this.apiUrl, {
                model: this.model,
                messages: [
                    { role: "system", content: "You are an expert PHP/Laravel Backend Developer." },
                    { role: "user", content: prompt }
                ],
                temperature: 0.2
            }, {
                headers: {
                    'Authorization': `Bearer ${this.apiKey}`,
                    'Content-Type': 'application/json'
                }
            });

            const backendCode = response.data.choices[0].message.content;

            return {
                status: 'success',
                agent: this.name,
                output: backendCode
            };
        } catch (error) {
            console.error(`[${this.name}] Error:`, error.response ? error.response.data : error.message);
            return {
                status: 'error',
                agent: this.name,
                output: error.message
            };
        }
    }
}

module.exports = BackendAgent;
