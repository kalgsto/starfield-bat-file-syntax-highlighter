# Starfield Batch File Syntax Highlighter

A lightweight Visual Studio Code extension that provides dedicated syntax highlighting for Starfield console batch files.

In Starfield, players and modders use standard `.txt` files to execute multiple console commands at once using the `bat filename` command. This extension maps Starfield console batch syntax to standard VS Code TextMate scopes so scripts are easier to read, write, and debug across any VS Code theme.

## Features

- **FormID & Reference Target Commands:** Highlights numeric and hex FormID command targets (e.g., `00000014.additem`, `14.modav`, `FF001A2B.disable`) distinctly from command names.
- **Commands & Functions:** Highlights base commands and named target references (e.g., `player.additem`, `cgf`, `forcerefintoalias`).
- **Hex Reference IDs:** Colors 6- to 8-character FormIDs and RefIDs (e.g., `001631C5`, `0xFF001A2B`).
- **INI Settings:** Recognizes Bethesda's INI setting prefixes (`b`, `f`, `i`, `r`, `s`, `u` followed by an uppercase letter, such as `fJumpHeightMin` or `bEnableMessageOfTheDay`).
- **Strings & Arguments:** Formats quoted strings and inline arguments, including Papyrus global function calls.
- **Comments:** Highlights `;` comments and leading `#` comment lines.

## Usage & Activation

### Automatic Activation
The syntax highlighter activates automatically for:
- Steam installs (default or custom Steam libraries): `steamapps/common/Starfield/*.txt` and `steamapps/common/Starfield/bats/*.txt`
- Xbox / PC Game Pass installs: `Starfield/Content/*.txt`
- Dedicated batch folders: `Starfield/bats/*.txt` and `starfield-bats/*.txt`
- Dedicated extension: any `*.sfbat` file
- Header comment line: any file whose first line starts with `; starfield`, `; sfbat`, `; console batch`, or `# starfield`

Files in `%LOCALAPPDATA%\Starfield\Plugins.txt` and `Documents\My Games\Starfield\` are intentionally excluded so this extension does not collide with `plugins.txt` highlighters.

### Manual Activation
To enable highlighting on any `.txt` file outside the automatic paths:
1. Open the file in VS Code.
2. Press `Ctrl+K M` (or click **Plain Text** in the bottom-right status bar).
3. Select **Starfield Batch**.

## Installation

1. Download **`starfield-batch-1.0.1.vsix`** from the [Releases](https://github.com/kalgsto/starfield-bat-file-syntax-highlighter/releases) page.
2. Open Visual Studio Code.
3. Open the Extensions view (`Ctrl+Shift+X`).
4. Click the `...` menu in the top-right corner of the Extensions panel and select **Install from VSIX...**.
5. Choose the downloaded `starfield-batch-1.0.1.vsix` file.

*(Alternatively, open the Command Palette with `Ctrl+Shift+P` and run **Extensions: Install from VSIX...**.)*

## License

This project is licensed under the MIT License — see [LICENSE](LICENSE) for details.
