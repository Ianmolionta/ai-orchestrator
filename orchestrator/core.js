const Planner = require('./planner');
const Executor = require('./executor');
const stateManager = require('./state');

class OrchestratorCore {
    constructor() {
        this.planner = new Planner();
        this.executor = new Executor();
    }

    /**
     * Entry point for user prompt
     */
    async processRequest(userPrompt) {
        console.log(`========== AI Orchestrator Started ==========`);
        stateManager.updateStatus('planning');
        
        // 1. Plan
        const plan = this.planner.createPlan(userPrompt);
        
        // 2. Execute
        const results = await this.executor.executePlan(plan);

        console.log(`========== AI Orchestrator Finished ==========`);
        return results;
    }
}

module.exports = OrchestratorCore;
