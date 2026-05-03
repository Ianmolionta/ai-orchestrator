const UIAgent = require('../agents/ui_agent');
const FrontendAgent = require('../agents/frontend_agent');
const BackendAgent = require('../agents/backend_agent');
const stateManager = require('./state');

class Executor {
    constructor() {
        this.uiAgent = new UIAgent();
        this.frontendAgent = new FrontendAgent();
        this.backendAgent = new BackendAgent();
    }

    async executePlan(plan) {
        console.log(`[Executor] Starting execution of Plan ID: ${plan.id}`);
        stateManager.updateStatus('executing_plan');

        let uiBlueprint = null;
        let frontendCode = null;
        let backendCode = null;

        for (const step of plan.steps) {
            console.log(`\\n--- Executing Step ${step.step}: ${step.agent} ---`);
            try {
                if (step.agent === 'ui_agent') {
                    const result = await this.uiAgent.execute(step.instruction);
                    uiBlueprint = result.output;
                    stateManager.addTaskResult('Stich AI (UI/UX)', result);
                } 
                else if (step.agent === 'frontend_agent') {
                    const result = await this.frontendAgent.execute(step.instruction, uiBlueprint);
                    frontendCode = result.output;
                    stateManager.addTaskResult('Gemini (Frontend)', result);
                } 
                else if (step.agent === 'backend_agent') {
                    const result = await this.backendAgent.execute(step.instruction, frontendCode);
                    backendCode = result.output;
                    stateManager.addTaskResult('Deepseek (Backend)', result);
                }
            } catch (error) {
                console.error(`[Executor] Error in step ${step.step}:`, error);
                stateManager.updateStatus('error');
                return false;
            }
        }

        stateManager.updateStatus('completed');
        console.log('\\n[Executor] Plan execution completed successfully!');
        return { uiBlueprint, frontendCode, backendCode };
    }
}

module.exports = Executor;
