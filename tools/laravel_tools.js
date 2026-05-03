const { execSync } = require('child_process');

class LaravelTools {
    /**
     * Run an artisan command in the given laravel directory
     */
    static runArtisan(command, laravelPath = '.') {
        try {
            const output = execSync(`php artisan ${command}`, {
                cwd: laravelPath,
                encoding: 'utf8'
            });
            return output;
        } catch (error) {
            console.error(`Error running artisan ${command}:`, error.message);
            return `Error: ${error.message}`;
        }
    }

    /**
     * Install a composer package
     */
    static runComposer(command, laravelPath = '.') {
        try {
            const output = execSync(`composer ${command}`, {
                cwd: laravelPath,
                encoding: 'utf8'
            });
            return output;
        } catch (error) {
            console.error(`Error running composer ${command}:`, error.message);
            return `Error: ${error.message}`;
        }
    }
}

module.exports = LaravelTools;
