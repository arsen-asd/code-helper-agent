export interface AnalysisIssue {
  id: string;
  title: string;
  detail: string;
  severity: 'info' | 'warning';
}

export interface AnalysisResult {
  languageId: string;
  lineCount: number;
  nonEmptyLineCount: number;
  issues: AnalysisIssue[];
}

export interface AnalysisOptions {
  maxLineLength: number;
  enableTodoMarkersRule: boolean;
  enableConsoleLogRule: boolean;
  enableAnyTypeRule: boolean;
  enableLongLineRule: boolean;
}
