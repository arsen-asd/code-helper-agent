import { AnalysisIssue, AnalysisResult } from '../types/analysis';

function formatSeverity(severity: AnalysisIssue['severity']): string {
  return severity === 'warning' ? 'WARNING' : 'INFO';
}

export function formatAnalysisReport(result: AnalysisResult): string {
  const warningCount = result.issues.filter((issue) => issue.severity === 'warning').length;
  const infoCount = result.issues.length - warningCount;

  const issueLines = result.issues
    .map(
      (issue, index) =>
        `${index + 1}. **${issue.title}** (${formatSeverity(issue.severity)})\n   - ${issue.detail}`
    )
    .join('\n');

  return [
    '# Code Helper Report',
    '',
    '## Summary',
    '',
    '| Metric | Value |',
    '| --- | --- |',
    `| Language | \`${result.languageId}\` |`,
    `| Total lines | ${result.lineCount} |`,
    `| Non-empty lines | ${result.nonEmptyLineCount} |`,
    `| Warnings | ${warningCount} |`,
    `| Info notes | ${infoCount} |`,
    '',
    '## Findings',
    issueLines,
    '',
    '## Quick Actions',
    '- Run `Code Helper: Explain Selected Code` for plain-language guidance.',
    '- Open settings and tune `codeHelperAgent` rules for stricter or lighter checks.'
  ].join('\n');
}
