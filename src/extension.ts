import * as vscode from 'vscode';

import { registerAnalyzeSelectionCommand } from './commands/analyzeSelectionCommand';
import { registerExplainSelectionCommand } from './commands/explainSelectionCommand';
import { ExtensionLogger } from './utils/logger';

export function activate(context: vscode.ExtensionContext) {
  const outputChannel = vscode.window.createOutputChannel('Code Helper Agent');
  const logger = new ExtensionLogger(outputChannel);

  logger.info('Extension activating.');

  registerAnalyzeSelectionCommand(context, logger);
  registerExplainSelectionCommand(context, logger);
  context.subscriptions.push(logger);

  logger.info('Extension activated successfully.');
}

export function deactivate() {
  // No-op: logger and command disposables are attached to context subscriptions.
}
