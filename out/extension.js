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
// The module 'vscode' contains the VS Code extensibility API
// Import the module and reference it with the alias vscode in your code below
const vscode = __importStar(require("vscode"));
const child_process_1 = require("child_process");
const path = __importStar(require("path"));
// This method is called when your extension is activated
// Your extension is activated the very first time the command is executed
function activate(context) {
    // Use the console to output diagnostic information (console.log) and errors (console.error)
    // This line of code will only be executed once when your extension is activated
    console.log('Congratulations, your extension "futuristic-sound-effects" is now active!');
    // The command has been defined in the package.json file
    // Now provide the implementation of the command with registerCommand
    // The commandId parameter must match the command field in package.json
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
        // Execute Python file
        (0, child_process_1.exec)(`python "${filePath}"`, (error, stdout, stderr) => {
            // Handle output
            if (stdout) {
                console.log(stdout);
                // Optionally show in output channel
            }
            if (stderr) {
                console.error(stderr);
                // Optionally show in output channel
            }
            // Play appropriate sound based on result
            if (enabled) {
                if (error) {
                    playSound(context, 'error.wav');
                    vscode.window.showErrorMessage('Python execution failed.');
                }
                else {
                    playSound(context, 'success.wav');
                    vscode.window.showInformationMessage('Python execution succeeded.');
                }
            }
            else {
                // Just show messages without sounds
                if (error) {
                    vscode.window.showErrorMessage('Python execution failed.');
                }
                else {
                    vscode.window.showInformationMessage('Python execution succeeded.');
                }
            }
        });
    });
    context.subscriptions.push(runPythonWithSound);
}
function playSound(context, fileName) {
    const soundPath = path.join(context.extensionPath, 'assets', fileName);
    // For Linux systems
    (0, child_process_1.exec)(`paplay "${soundPath}"`, (error) => {
        if (error) {
            console.error('Error playing sound:', error);
            // Try alternative sound players based on OS
            if (process.platform === 'win32') {
                // Windows alternative
                (0, child_process_1.exec)(`powershell -c (New-Object Media.SoundPlayer "${soundPath}").PlaySync()`);
            }
            else if (process.platform === 'darwin') {
                // macOS alternative
                (0, child_process_1.exec)(`afplay "${soundPath}"`);
            }
        }
    });
}
// This method is called when your extension is deactivated
function deactivate() { }
//# sourceMappingURL=extension.js.map