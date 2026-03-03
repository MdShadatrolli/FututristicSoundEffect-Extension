# Futuristic Sound Effects for VS Code

🎵 Adds futuristic sound effects when running Python files!

## Features

- Plays a **start sound** when Python execution begins
- Plays a **success sound** when execution completes successfully
- Plays an **error sound** when execution fails
- Configurable sound effects (can be enabled/disabled in settings)
- Keyboard shortcut: `Ctrl+Alt+R` (when editing Python files)

## Requirements

- Python installed and in PATH
- For Linux: `pulseaudio-utils` (for `paplay` command)
- For Windows: Built-in sound player (automatically used)
- For macOS: Built-in `afplay` (automatically used)

## Installation

### From VS Code Marketplace
[Link to marketplace once published]

### Manual Installation
1. Download the `.vsix` file
2. In VS Code, go to Extensions view (Ctrl+Shift+X)
3. Click the "..." menu and select "Install from VSIX..."

## Usage

1. Open a Python file in VS Code
2. Press `Ctrl+Alt+R` or run command "Run Python with Sound Effects" from command palette
3. Hear the futuristic sounds!

## Configuration

You can enable/disable sounds in VS Code settings:

```json
{
    "futuristicSoundEffects.enableSounds": true
}