import * as vscode from 'vscode';

interface QuickActionOptions {
  followUpCommand: string;
  followUpLabel: string;
}

export async function showMarkdownReport(content: string): Promise<void> {
  const doc = await vscode.workspace.openTextDocument({
    language: 'markdown',
    content
  });

  await vscode.window.showTextDocument(doc, {
    viewColumn: vscode.ViewColumn.Beside,
    preview: false
  });

  await vscode.commands.executeCommand('markdown.showPreviewToSide');
}

export async function offerReportQuickActions(
  report: string,
  options: QuickActionOptions
): Promise<void> {
  const selection = await vscode.window.showInformationMessage(
    'Quick actions',
    options.followUpLabel,
    'Open settings',
    'Copy report'
  );

  if (!selection) {
    return;
  }

  if (selection === options.followUpLabel) {
    await vscode.commands.executeCommand(options.followUpCommand);
    return;
  }

  if (selection === 'Open settings') {
    await vscode.commands.executeCommand(
      'workbench.action.openSettings',
      '@ext:code-helper-agent.code-helper-agent codeHelperAgent'
    );
    return;
  }

  await vscode.env.clipboard.writeText(report);
  vscode.window.showInformationMessage('Report copied to clipboard.');
}
