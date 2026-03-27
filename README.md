# Code Helper Agent

Code Helper Agent is a VS Code extension that provides quick analysis and plain-language explanations for selected code.

## Current Capability (v1)

- Analyze selected code from the active editor.
- Explain selected code with actionable guidance.
- Generate markdown reports in a side editor.
- Flag common quality issues using lightweight heuristics:
  - `TODO` / `FIXME` markers
  - `console.log` usage
  - `any` type usage
  - Lines exceeding a configured maximum length

## Command

- **Code Helper: Analyze Selected Code**
  - Command ID: `code-helper-agent.analyzeSelection`
  - Generates a metrics/findings report for selected code.
- **Code Helper: Explain Selected Code**
  - Command ID: `code-helper-agent.explainSelection`
  - Generates a plain-language explanation and prioritized next steps.

Both commands are available from the Command Palette and editor context menu when text is selected.

## Configuration

- `codeHelperAgent.maxLineLength` (number, default `100`)
  - Controls when the long-line heuristic is reported.

- `codeHelperAgent.explanationStyle` (`concise` | `detailed`, default `concise`)
  - Controls explanation report detail level.

- `codeHelperAgent.rules.todoMarkers` (boolean, default `true`)
- `codeHelperAgent.rules.consoleLog` (boolean, default `true`)
- `codeHelperAgent.rules.anyType` (boolean, default `true`)
- `codeHelperAgent.rules.longLine` (boolean, default `true`)
  - Enable/disable individual analysis heuristics.

## Project Structure

```text
.
├── .github/
│   └── workflows/
│       └── ci.yml
├── .vscode/
│   ├── launch.json
│   └── tasks.json
├── src/
│   ├── commands/
│   │   └── analyzeSelectionCommand.ts
│   │   └── explainSelectionCommand.ts
│   ├── services/
│   │   └── selectionAnalyzer.ts
│   ├── types/
│   │   └── analysis.ts
│   ├── utils/
│   │   ├── explanationFormatter.ts
│   │   ├── logger.ts
│   │   ├── reportFormatter.ts
│   │   └── selectionContext.ts
│   └── extension.ts
├── test/
│   ├── explanationFormatter.test.ts
│   ├── reportFormatter.test.ts
│   └── selectionAnalyzer.test.ts
├── package.json
└── tsconfig.json
```

## Development

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start the bundler in watch mode:

   ```bash
   npm run esbuild-watch
   ```

3. Press `F5` in VS Code to launch an Extension Development Host.

## Scripts

- `npm run esbuild` - Build extension with source maps
- `npm run esbuild-watch` - Rebuild on file changes
- `npm run vscode:prepublish` - Build a minified production bundle
- `npm run lint` - Lint source and tests
- `npm run compile` - Type-check with TypeScript (`--noEmit`)
- `npm run test` - Run unit tests (Vitest)
- `npm run test:coverage` - Run tests with coverage reports
- `npm run test:e2e` - Run extension host end-to-end tests
- `npm run check` - Run lint, compile, and tests in sequence
- `npm run check:all` - Run quality checks plus end-to-end tests
- `npm run package:extension` - Build a `.vsix` package using `vsce`
- `npm run package:verify` - Run checks, then package extension

## CI

GitHub Actions runs quality checks on push and pull requests:

- lint
- compile
- unit tests

## Release Validation

To validate a publishable build locally:

```bash
npm run package:verify
```

This produces a `.vsix` file in the project root that can be installed with:

```bash
code --install-extension <path-to-vsix>
```

## Contributing

See `CONTRIBUTING.md` for development and quality expectations.

## Changelog

See `CHANGELOG.md` for release history.

## License

MIT
