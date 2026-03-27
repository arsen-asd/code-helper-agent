# Contributing

Thanks for contributing to Code Helper Agent.

## Prerequisites

- Node.js 20+
- npm 10+
- VS Code

## Development Workflow

1. Install dependencies:

   ```bash
   npm install
   ```

2. Run the full quality suite:

   ```bash
   npm run check
   ```

3. Start the bundler for extension development:

   ```bash
   npm run esbuild-watch
   ```

4. Press `F5` in VS Code to launch the Extension Development Host.

## Testing

- Unit tests:

  ```bash
  npm run test
  ```

- End-to-end tests:

  ```bash
  npm run test:e2e
  ```

- Coverage:

  ```bash
  npm run test:coverage
  ```

## Packaging Validation

Before opening a PR for release work, run:

```bash
npm run package:verify
```

This ensures lint, type-checking, tests, and VSIX packaging all pass.

## Pull Request Expectations

- Keep changes scoped and documented.
- Add or update tests when behavior changes.
- Update `README.md` and `CHANGELOG.md` for user-visible changes.
