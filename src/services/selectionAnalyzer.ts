import { AnalysisIssue, AnalysisOptions, AnalysisResult } from '../types/analysis';

const DEFAULT_OPTIONS: AnalysisOptions = {
  maxLineLength: 100,
  enableTodoMarkersRule: true,
  enableConsoleLogRule: true,
  enableAnyTypeRule: true,
  enableLongLineRule: true
};

export function analyzeSelection(
  languageId: string,
  selectionText: string,
  options?: Partial<AnalysisOptions>
): AnalysisResult {
  const resolvedOptions: AnalysisOptions = {
    ...DEFAULT_OPTIONS,
    ...options
  };

  const lines = selectionText.split(/\r?\n/);
  const nonEmptyLineCount = lines.filter((line) => line.trim().length > 0).length;

  const issues: AnalysisIssue[] = [];

  if (resolvedOptions.enableTodoMarkersRule && /\bTODO\b|\bFIXME\b/.test(selectionText)) {
    issues.push({
      id: 'todo-markers',
      title: 'Pending work markers found',
      detail: 'Replace TODO/FIXME markers with completed logic or tracked issues.',
      severity: 'info'
    });
  }

  if (resolvedOptions.enableConsoleLogRule && /\bconsole\.log\s*\(/.test(selectionText)) {
    issues.push({
      id: 'console-log',
      title: 'Console logging in selected code',
      detail: 'Consider using a structured logger or removing debug logging before release.',
      severity: 'warning'
    });
  }

  if (resolvedOptions.enableAnyTypeRule && /\bany\b/.test(selectionText)) {
    issues.push({
      id: 'any-type',
      title: 'Loose typing detected',
      detail: 'Replace `any` with a concrete type to improve safety and maintainability.',
      severity: 'warning'
    });
  }

  const hasLongLine =
    resolvedOptions.enableLongLineRule &&
    lines.some((line) => line.length > resolvedOptions.maxLineLength);
  if (hasLongLine) {
    issues.push({
      id: 'long-lines',
      title: 'Long lines detected',
      detail: `Split long statements to keep lines under ${resolvedOptions.maxLineLength} characters.`,
      severity: 'info'
    });
  }

  if (issues.length === 0) {
    issues.push({
      id: 'no-issues',
      title: 'No quick heuristics flagged',
      detail: 'This selection looks clean based on the built-in checks.',
      severity: 'info'
    });
  }

  return {
    languageId,
    lineCount: lines.length,
    nonEmptyLineCount,
    issues
  };
}
