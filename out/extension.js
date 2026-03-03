"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.activate = activate;
exports.deactivate = deactivate;
const vscode = __importStar(require("vscode"));
const path = __importStar(require("path"));
const child_process_1 = require("child_process");
function activate(context) {
    console.log('Extension "futuristic-sound-effects" is now active!');
    const runPythonWithSound = vscode.commands.registerCommand('futuristic-sound-effects.runPythonWithSound', async () => {
        const editor = vscode.window.activeTextEditor;
        const config = vscode.workspace.getConfiguration('futuristicSoundEffects');
        const enabled = config.get('enableSounds');
        if (!editor) {
            vscode.window.showErrorMessage('No active file open.');
            return;
        }
        const filePath = editor.document.fileName;
        if (!filePath.endsWith('.py')) {
            vscode.window.showErrorMessage('Active file is not a Python file.');
            return;
        }
        // Play start sound if enabled
        if (enabled) {
            playSound(context, 'start.wav');
        }
        // Create a task to run Python
        const pythonCmd = process.platform === 'win32' ? 'python' : 'python3';
        const task = new vscode.Task({ type: 'python', file: filePath }, vscode.TaskScope.Workspace, 'Run Python', 'python', new vscode.ShellExecution(`${pythonCmd} "${filePath}"`), ['$python']);
        // Execute the task
        const execution = await vscode.tasks.executeTask(task);
        // Create a problem matcher to detect success/failure
        // For now, we'll use a simple approach
        vscode.tasks.onDidEndTaskProcess(e => {
            if (e.execution === execution) {
                if (enabled) {
                    if (e.exitCode === 0) {
                        playSound(context, 'success.wav');
                        vscode.window.showInformationMessage('Python execution succeeded!');
                    }
                    else {
                        playSound(context, 'error.wav');
                        vscode.window.showErrorMessage(`Python execution failed with code ${e.exitCode}`);
                    }
                }
            }
        });
    });
    context.subscriptions.push(runPythonWithSound);
}
function playSound(context, fileName) {
    const soundPath = path.join(context.extensionPath, 'assets', fileName);
    (0, child_process_1.exec)(`paplay "${soundPath}"`, (error) => {
        if (error)
            console.error('Error playing sound:', error);
    });
}
function deactivate() { }
//# sourceMappingURL=extension.js.map