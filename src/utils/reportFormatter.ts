import { AnalysisIssue, AnalysisResult } from '../types/analysis';

function formatSeverity(severity: AnalysisIssue['severity']): string {
  return severity === 'warning' ? 'Warning' : 'Info';
}

export function formatAnalysisReport(result: AnalysisResult): string {
  const issueLines = result.issues
    .map((issue) => `- **${formatSeverity(issue.severity)}**: ${issue.title} - ${issue.detail}`)
    .join('\n');

  return [
    '# Code Helper Report',
    '',
    `- Language: \`${result.languageId}\``,
    `- Total lines: ${result.lineCount}`,
    `- Non-empty lines: ${result.nonEmptyLineCount}`,
    '',
    '## Findings',
    issueLines
  ].join('\n');
}
