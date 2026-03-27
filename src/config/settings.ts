import * as vscode from 'vscode';

import { AnalysisOptions } from '../types/analysis';
import { ExplanationStyle } from '../utils/explanationFormatter';

export interface ExtensionSettings extends AnalysisOptions {
  explanationStyle: ExplanationStyle;
}

export function getExtensionSettings(): ExtensionSettings {
  const config = vscode.workspace.getConfiguration('codeHelperAgent');

  return {
    maxLineLength: config.get<number>('maxLineLength', 100),
    explanationStyle: config.get<ExplanationStyle>('explanationStyle', 'concise'),
    enableTodoMarkersRule: config.get<boolean>('rules.todoMarkers', true),
    enableConsoleLogRule: config.get<boolean>('rules.consoleLog', true),
    enableAnyTypeRule: config.get<boolean>('rules.anyType', true),
    enableLongLineRule: config.get<boolean>('rules.longLine', true)
  };
}
