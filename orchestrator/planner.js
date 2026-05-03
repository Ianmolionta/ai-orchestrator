class Planner {
    constructor() {
        this.name = 'Orchestrator Planner';
    }

    /**
     * Break down the user prompt into a multi-agent plan
     */
    createPlan(userPrompt) {
        console.log(`[${this.name}] Creating plan for: "${userPrompt}"`);

        // A real planner might use an LLM call to break down tasks.
        // Here we mock the plan.
        const plan = {
            id: Date.now(),
            originalPrompt: userPrompt,
            steps: [
                {
                    step: 1,
                    agent: 'ui_agent',
                    instruction: 'Design the UI/UX based on the user requirement.'
                },
                {
                    step: 2,
                    agent: 'frontend_agent',
                    instruction: 'Generate the frontend code utilizing the UI/UX blueprint.'
                },
                {
                    step: 3,
                    agent: 'backend_agent',
                    instruction: 'Generate backend API endpoints required by the frontend.'
                }
            ]
        };

        return plan;
    }
}

module.exports = Planner;
