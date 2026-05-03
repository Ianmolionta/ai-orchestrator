require('dotenv').config();
const readline = require('readline');
const OrchestratorCore = require('./orchestrator/core');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

async function main() {
    const orchestrator = new OrchestratorCore();
    
    console.log("==========================================");
    console.log("   Welcome to Multi-Agent Orchestrator");
    console.log("==========================================");
    
    const askPrompt = () => {
        rl.question('\\nEnter your task/prompt (or type "exit" to quit):\\n> ', async (userPrompt) => {
            if (userPrompt.toLowerCase() === 'exit' || userPrompt.toLowerCase() === 'quit') {
                console.log("Exiting Orchestrator. Goodbye!");
                rl.close();
                return;
            }
            
            if (!userPrompt.trim()) {
                console.log("Prompt cannot be empty.");
                askPrompt();
                return;
            }
            
            try {
                await orchestrator.processRequest(userPrompt);
            } catch (error) {
                console.error("An error occurred during execution:", error);
            }
            
            // Ask for the next prompt after finishing
            askPrompt();
        });
    };
    
    askPrompt();
}

// Run the main function if this file is executed directly
if (require.main === module) {
    main().catch(err => {
        console.error(err);
        rl.close();
    });
}

module.exports = main;
