const fs = require('fs');
const path = require('path');

class FileTools {
    /**
     * Read a file from the file system
     */
    static readFile(filePath) {
        try {
            return fs.readFileSync(path.resolve(filePath), 'utf8');
        } catch (error) {
            console.error(`Error reading file: ${filePath}`, error);
            return null;
        }
    }

    /**
     * Write content to a file
     */
    static writeFile(filePath, content) {
        try {
            const fullPath = path.resolve(filePath);
            const dir = path.dirname(fullPath);
            if (!fs.existsSync(dir)) {
                fs.mkdirSync(dir, { recursive: true });
            }
            fs.writeFileSync(fullPath, content, 'utf8');
            return true;
        } catch (error) {
            console.error(`Error writing file: ${filePath}`, error);
            return false;
        }
    }
}

module.exports = FileTools;
