# Changelog

All notable changes to this project are documented in this file.

## [0.1.0] - 2026-03-28

### Added

- Initial extension architecture with command, service, type, and utility layers.
- `Code Helper: Analyze Selected Code` command with markdown report output.
- `Code Helper: Explain Selected Code` command with concise/detailed explanation output.
- Configurable analysis heuristics for TODO/FIXME, console logging, any type usage, and long lines.
- Unit tests for analyzer and report formatters with Vitest.
- Extension host end-to-end tests for command registration.
- GitHub Actions CI workflow for lint, type-check, test, and packaging.
- Marketplace metadata and extension icon for release readiness.
- Optional OpenAI-powered analysis/explanation with automatic local fallback.
- VSIX packaging scripts and local package verification workflow.
