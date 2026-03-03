// The module 'vscode' contains the VS Code extensibility API
// Import the module and reference it with the alias vscode in your code below
import * as vscode from 'vscode';
import { exec } from 'child_process';
import * as path from 'path';

// This method is called when your extension is activated
// Your extension is activated the very first time the command is executed
export function activate(context: vscode.ExtensionContext) {

    // Use the console to output diagnostic information (console.log) and errors (console.error)
    // This line of code will only be executed once when your extension is activated
    console.log('Congratulations, your extension "futuristic-sound-effects" is now active!');

    // The command has been defined in the package.json file
    // Now provide the implementation of the command with registerCommand
    // The commandId parameter must match the command field in package.json
    const runPythonWithSound = vscode.commands.registerCommand(
        'futuristic-sound-effects.runPythonWithSound',
        async () => {
            const editor = vscode.window.activeTextEditor;
            const config = vscode.workspace.getConfiguration('futuristicSoundEffects');
            const enabled = config.get<boolean>('enableSounds');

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
            exec(`python "${filePath}"`, (error, stdout, stderr) => {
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
                    } else {
                        playSound(context, 'success.wav');
                        vscode.window.showInformationMessage('Python execution succeeded.');
                    }
                } else {
                    // Just show messages without sounds
                    if (error) {
                        vscode.window.showErrorMessage('Python execution failed.');
                    } else {
                        vscode.window.showInformationMessage('Python execution succeeded.');
                    }
                }
            });
        }
    );

    context.subscriptions.push(runPythonWithSound);
}

function playSound(context: vscode.ExtensionContext, fileName: string) {
    const soundPath = path.join(context.extensionPath, 'assets', fileName);

    // For Linux systems
    exec(`paplay "${soundPath}"`, (error) => {
        if (error) {
            console.error('Error playing sound:', error);
            
            // Try alternative sound players based on OS
            if (process.platform === 'win32') {
                // Windows alternative
                exec(`powershell -c (New-Object Media.SoundPlayer "${soundPath}").PlaySync()`);
            } else if (process.platform === 'darwin') {
                // macOS alternative
                exec(`afplay "${soundPath}"`);
            }
        }
    });
}

// This method is called when your extension is deactivated
export function deactivate() {}