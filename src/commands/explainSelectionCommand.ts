import * as vscode from 'vscode';

import { getExtensionSettings } from '../config/settings';
import { analyzeSelection } from '../services/selectionAnalyzer';
import { ExtensionLogger } from '../utils/logger';
import { getSelectionContext } from '../utils/selectionContext';
import { formatExplanationReport } from '../utils/explanationFormatter';

export const EXPLAIN_SELECTION_COMMAND = 'code-helper-agent.explainSelection';

export function registerExplainSelectionCommand(
  context: vscode.ExtensionContext,
  logger: ExtensionLogger
): void {
  const disposable = vscode.commands.registerCommand(EXPLAIN_SELECTION_COMMAND, async () => {
    try {
      const selectionContext = getSelectionContext();
      if (!selectionContext) {
        return;
      }

      const settings = getExtensionSettings();
      logger.info(
        `Running explain command for ${selectionContext.fileName} (${selectionContext.languageId}).`
      );

      const result = analyzeSelection(selectionContext.languageId, selectionContext.selectedText, settings);

      const report = formatExplanationReport(result, settings.explanationStyle);
      const doc = await vscode.workspace.openTextDocument({
        language: 'markdown',
        content: report
      });

      await vscode.window.showTextDocument(doc, {
        viewColumn: vscode.ViewColumn.Beside,
        preview: false
      });

      vscode.window.showInformationMessage('Code explanation generated.');
      logger.info('Explanation report generated successfully.');
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      logger.error(`Explain command failed: ${message}`);
      vscode.window.showErrorMessage('Code Helper failed to generate explanation report.');
    }
  });

  context.subscriptions.push(disposable);
}
