require('dotenv').config();
const OrchestratorCore = require('./orchestrator/core');

async function main() {
    const orchestrator = new OrchestratorCore();
    
    // Example user prompt
    const userPrompt = "Build a user management dashboard with Laravel backend and React frontend.";
    
    await orchestrator.processRequest(userPrompt);
}

// Run the main function if this file is executed directly
if (require.main === module) {
    main().catch(console.error);
}

module.exports = main;
