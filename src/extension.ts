import * as vscode from 'vscode';
import * as path from 'path';
import { exec } from 'child_process';

export function activate(context: vscode.ExtensionContext) {
    console.log('Extension "futuristic-sound-effects" is now active!');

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

            // Create a task to run Python
            const pythonCmd = process.platform === 'win32' ? 'python' : 'python3';
            const task = new vscode.Task(
                { type: 'python', file: filePath },
                vscode.TaskScope.Workspace,
                'Run Python',
                'python',
                new vscode.ShellExecution(`${pythonCmd} "${filePath}"`),
                ['$python']
            );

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
                        } else {
                            playSound(context, 'error.wav');
                            vscode.window.showErrorMessage(`Python execution failed with code ${e.exitCode}`);
                        }
                    }
                }
            });
        }
    );

    context.subscriptions.push(runPythonWithSound);
}

function playSound(context: vscode.ExtensionContext, fileName: string) {
    const soundPath = path.join(context.extensionPath, 'assets', fileName);
    
    exec(`paplay "${soundPath}"`, (error) => {
        if (error) console.error('Error playing sound:', error);
    });
}

export function deactivate() {}