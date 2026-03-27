import * as vscode from 'vscode';

import { AnalysisOptions } from '../types/analysis';
import { ExplanationStyle } from '../utils/explanationFormatter';

export interface AiSettings {
  enabled: boolean;
  model: string;
  apiKey: string;
  baseUrl: string;
  temperature: number;
}

export interface ExtensionSettings extends AnalysisOptions {
  explanationStyle: ExplanationStyle;
  ai: AiSettings;
}

export function getExtensionSettings(): ExtensionSettings {
  const config = vscode.workspace.getConfiguration('codeHelperAgent');

  return {
    maxLineLength: config.get<number>('maxLineLength', 100),
    explanationStyle: config.get<ExplanationStyle>('explanationStyle', 'concise'),
    enableTodoMarkersRule: config.get<boolean>('rules.todoMarkers', true),
    enableConsoleLogRule: config.get<boolean>('rules.consoleLog', true),
    enableAnyTypeRule: config.get<boolean>('rules.anyType', true),
    enableLongLineRule: config.get<boolean>('rules.longLine', true),
    ai: {
      enabled: config.get<boolean>('ai.enabled', false),
      model: config.get<string>('ai.model', 'gpt-4.1-mini'),
      apiKey: config.get<string>('ai.apiKey', ''),
      baseUrl: config.get<string>('ai.baseUrl', 'https://api.openai.com/v1'),
      temperature: config.get<number>('ai.temperature', 0.2)
    }
  };
}
