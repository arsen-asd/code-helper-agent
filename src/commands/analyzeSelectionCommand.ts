import * as vscode from 'vscode';

import { getExtensionSettings } from '../config/settings';
import { analyzeSelection } from '../services/selectionAnalyzer';
import { ExtensionLogger } from '../utils/logger';
import { formatAnalysisReport } from '../utils/reportFormatter';
import { getSelectionContext } from '../utils/selectionContext';

export const ANALYZE_SELECTION_COMMAND = 'code-helper-agent.analyzeSelection';

export function registerAnalyzeSelectionCommand(
  context: vscode.ExtensionContext,
  logger: ExtensionLogger
): void {
  const disposable = vscode.commands.registerCommand(ANALYZE_SELECTION_COMMAND, async () => {
    try {
      const selectionContext = getSelectionContext();
      if (!selectionContext) {
        return;
      }

      const settings = getExtensionSettings();
      logger.info(`Running analysis for ${selectionContext.fileName} (${selectionContext.languageId}).`);

      const result = analyzeSelection(selectionContext.languageId, selectionContext.selectedText, settings);

      const report = formatAnalysisReport(result);
      const doc = await vscode.workspace.openTextDocument({
        language: 'markdown',
        content: report
      });

      await vscode.window.showTextDocument(doc, {
        viewColumn: vscode.ViewColumn.Beside,
        preview: false
      });

      vscode.window.showInformationMessage('Code Helper report generated.');
      logger.info('Analysis report generated successfully.');
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      logger.error(`Analyze command failed: ${message}`);
      vscode.window.showErrorMessage('Code Helper failed to generate analysis report.');
    }
  });

  context.subscriptions.push(disposable);
}
