import * as vscode from 'vscode';

import { getExtensionSettings } from '../config/settings';
import { ANALYZE_SELECTION_COMMAND, EXPLAIN_SELECTION_COMMAND } from '../constants/commands';
import { canUseAi, generateAiReport } from '../services/aiAssistant';
import { analyzeSelection } from '../services/selectionAnalyzer';
import { ExtensionLogger } from '../utils/logger';
import { offerReportQuickActions, showMarkdownReport } from '../utils/reportView';
import { formatAnalysisReport } from '../utils/reportFormatter';
import { getSelectionContext } from '../utils/selectionContext';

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

      let report = '';
      if (canUseAi(settings)) {
        try {
          report = await generateAiReport(
            {
              task: 'analyze',
              languageId: selectionContext.languageId,
              selectedText: selectionContext.selectedText,
              style: settings.explanationStyle
            },
            settings
          );
          logger.info('AI analysis completed successfully.');
        } catch (error) {
          const message = error instanceof Error ? error.message : String(error);
          logger.error(`AI analysis failed, falling back to local analysis: ${message}`);
          vscode.window.showWarningMessage('AI analysis failed. Showing local analysis instead.');
        }
      }

      if (!report) {
        const result = analyzeSelection(selectionContext.languageId, selectionContext.selectedText, settings);
        report = formatAnalysisReport(result);
      }

      await showMarkdownReport(report);

      vscode.window.showInformationMessage('Code Helper report generated.');
      await offerReportQuickActions(report, {
        followUpCommand: EXPLAIN_SELECTION_COMMAND,
        followUpLabel: 'Explain selection'
      });
      logger.info('Analysis report generated successfully.');
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      logger.error(`Analyze command failed: ${message}`);
      vscode.window.showErrorMessage('Code Helper failed to generate analysis report.');
    }
  });

  context.subscriptions.push(disposable);
}
