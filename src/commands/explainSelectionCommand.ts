import * as vscode from 'vscode';

import { getExtensionSettings } from '../config/settings';
import { ANALYZE_SELECTION_COMMAND, EXPLAIN_SELECTION_COMMAND } from '../constants/commands';
import { canUseAi, generateAiReport } from '../services/aiAssistant';
import { analyzeSelection } from '../services/selectionAnalyzer';
import { ExtensionLogger } from '../utils/logger';
import { getSelectionContext } from '../utils/selectionContext';
import { formatExplanationReport } from '../utils/explanationFormatter';
import { offerReportQuickActions, showMarkdownReport } from '../utils/reportView';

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

      let report = '';
      if (canUseAi(settings)) {
        try {
          report = await generateAiReport(
            {
              task: 'explain',
              languageId: selectionContext.languageId,
              selectedText: selectionContext.selectedText,
              style: settings.explanationStyle
            },
            settings
          );
          logger.info('AI explanation completed successfully.');
        } catch (error) {
          const message = error instanceof Error ? error.message : String(error);
          logger.error(`AI explanation failed, falling back to local explanation: ${message}`);
          vscode.window.showWarningMessage('AI explanation failed. Showing local explanation instead.');
        }
      }

      if (!report) {
        const result = analyzeSelection(selectionContext.languageId, selectionContext.selectedText, settings);
        report = formatExplanationReport(result, settings.explanationStyle);
      }

      await showMarkdownReport(report);

      vscode.window.showInformationMessage('Code explanation generated.');
      await offerReportQuickActions(report, {
        followUpCommand: ANALYZE_SELECTION_COMMAND,
        followUpLabel: 'Analyze selection'
      });
      logger.info('Explanation report generated successfully.');
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      logger.error(`Explain command failed: ${message}`);
      vscode.window.showErrorMessage('Code Helper failed to generate explanation report.');
    }
  });

  context.subscriptions.push(disposable);
}
