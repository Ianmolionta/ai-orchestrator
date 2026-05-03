const fs = require('fs');
const path = require('path');

class StateManager {
    constructor() {
        this.stateFilePath = path.resolve(__dirname, '../memory/state.json');
        this.state = this.loadState();
    }

    loadState() {
        try {
            if (fs.existsSync(this.stateFilePath)) {
                const data = fs.readFileSync(this.stateFilePath, 'utf8');
                return JSON.parse(data);
            }
        } catch (error) {
            console.error('Error loading state:', error);
        }
        return { tasks: [], current_status: 'idle', context: {} };
    }

    saveState() {
        try {
            fs.writeFileSync(this.stateFilePath, JSON.stringify(this.state, null, 4), 'utf8');
        } catch (error) {
            console.error('Error saving state:', error);
        }
    }

    updateStatus(status) {
        this.state.current_status = status;
        this.saveState();
    }

    addTaskResult(agentName, result) {
        this.state.tasks.push({
            timestamp: new Date().toISOString(),
            agent: agentName,
            result: result
        });
        this.saveState();
    }
}

module.exports = new StateManager();
