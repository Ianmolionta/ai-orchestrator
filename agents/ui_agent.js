const axios = require('axios');
const settings = require('../config/settings');

class UIAgent {
    constructor() {
        this.name = 'Stich AI (UI/UX)';
        this.model = settings.MODELS.UI;
        this.apiKey = settings.STICH_API_KEY; 
        this.apiUrl = 'https://stitch.googleapis.com/mcp';
    }

    /**
     * Generate UI/UX Blueprint based on the user requirement
     */
    async execute(taskDescription) {
        console.log(`[${this.name}] Starting task: ${taskDescription}`);
        
        try {
            // Using a standard Model Context Protocol (MCP) JSON-RPC structure payload
            const payload = {
                jsonrpc: "2.0",
                method: "generate_ui_blueprint",
                params: {
                    prompt: taskDescription
                },
                id: 1
            };

            const response = await axios.post(this.apiUrl, payload, {
                headers: {
                    'Authorization': `Bearer ${this.apiKey}`,
                    'Content-Type': 'application/json'
                }
            });

            const blueprint = response.data.result || response.data;

            return {
                status: 'success',
                agent: this.name,
                output: blueprint
            };
        } catch (error) {
            console.error(`[${this.name}] Error connecting to Stich AI MCP endpoint:`, error.message);
            // Fallback for demonstration if API connection fails due to invalid MCP method or endpoint access
            return {
                status: 'error',
                agent: this.name,
                output: "Failed to connect to Stich AI MCP. Please verify the method signature and endpoint."
            };
        }
    }
}

module.exports = UIAgent;
