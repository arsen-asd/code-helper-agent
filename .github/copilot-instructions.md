<!-- Use this file to provide workspace-specific custom instructions to Copilot. For more details, visit https://code.visualstudio.com/docs/copilot/copilot-customization#_use-a-githubcopilotinstructionsmd-file -->

## Project Setup Checklist

- [x] Verify that the copilot-instructions.md file in the .github directory is created.
- [x] Clarify Project Requirements
- [x] Scaffold the Project
- [x] Install Required Extensions (None required)
- [x] Compile the Project
- [x] Create and Run Task
- [x] Launch the Project
- [x] Ensure Documentation is Complete

## Project Details

**Type:** VS Code extension / custom coding agent
**Purpose:** Help with code across different programming languages
**Language:** Multi-language support

## Project Structure

```
.
├── .github/
│   └── copilot-instructions.md
├── .vscode/
│   ├── launch.json        (debug configuration)
│   └── tasks.json         (build tasks)
├── src/
│   └── extension.ts       (main extension code)
├── dist/
│   ├── extension.js       (compiled code)
│   └── extension.js.map   (source map)
├── .eslintrc.json         (linting rules)
├── .gitignore             (git ignore rules)
├── package.json           (project metadata)
├── tsconfig.json          (typescript configuration)
└── README.md              (project documentation)
```

## Commands

- `npm install` - Install dependencies
- `npm run esbuild-watch` - Watch and rebuild on changes
- `npm run esbuild` - Build with source maps
- `npm run vscode:prepublish` - Create production build
- `npm run lint` - Run ESLint checks

## Next Steps

1. **Development**: Open the extension in VS Code by pressing F5 to launch the debug instance
2. **Customization**: Add features and commands as needed in `src/extension.ts`
3. **Publishing**: Update version in package.json and run `vscode:prepublish` when ready to publish

