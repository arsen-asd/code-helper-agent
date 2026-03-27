import * as vscode from 'vscode';

export interface SelectionContext {
  languageId: string;
  fileName: string;
  selectedText: string;
}

export function getSelectionContext(): SelectionContext | undefined {
  const editor = vscode.window.activeTextEditor;
  if (!editor) {
    vscode.window.showWarningMessage('Open a file first to run Code Helper.');
    return undefined;
  }

  const selection = editor.selection;
  if (selection.isEmpty) {
    vscode.window.showWarningMessage('Select code before running Code Helper.');
    return undefined;
  }

  const selectedText = editor.document.getText(selection);
  if (!selectedText.trim()) {
    vscode.window.showWarningMessage('Selection is empty. Choose a non-empty code block.');
    return undefined;
  }

  return {
    languageId: editor.document.languageId,
    fileName: editor.document.fileName,
    selectedText
  };
}
