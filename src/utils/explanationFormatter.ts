import { AnalysisResult } from '../types/analysis';

export type ExplanationStyle = 'concise' | 'detailed';

function buildNextSteps(result: AnalysisResult): string[] {
  if (result.issues.some((issue) => issue.id === 'no-issues')) {
    return ['Keep this style as a reference for nearby code.', 'Add tests if behavior is critical.'];
  }

  const steps: string[] = [];

  if (result.issues.some((issue) => issue.id === 'any-type')) {
    steps.push('Replace `any` with explicit interfaces or generics.');
  }

  if (result.issues.some((issue) => issue.id === 'console-log')) {
    steps.push('Remove debug logging or route messages through a structured logger.');
  }

  if (result.issues.some((issue) => issue.id === 'todo-markers')) {
    steps.push('Convert TODO/FIXME notes into tracked issues or complete the implementation.');
  }

  if (result.issues.some((issue) => issue.id === 'long-lines')) {
    steps.push('Break long lines into smaller statements for readability.');
  }

  return steps;
}

export function formatExplanationReport(result: AnalysisResult, style: ExplanationStyle): string {
  const riskCount = result.issues.filter((issue) => issue.severity === 'warning').length;
  const infoCount = result.issues.length - riskCount;
  const issueSummary = result.issues
    .map((issue, index) => `${index + 1}. **${issue.title}**\n   - ${issue.detail}`)
    .join('\n');
  const nextSteps = buildNextSteps(result)
    .map((step, index) => `${index + 1}. ${step}`)
    .join('\n');

  const detailBlock =
    style === 'detailed'
      ? [
          '',
          '## Technical Notes',
          `- Findings reviewed: ${result.issues.length}`,
          `- Warnings: ${riskCount}`,
          `- Info notes: ${result.issues.length - riskCount}`
        ].join('\n')
      : '';

  return [
    '# Code Helper Explanation',
    '',
    '## Summary',
    '',
    `The selected ${result.languageId} code has ${result.issues.length} finding(s), including ${riskCount} warning(s).`,
    '',
    '| Metric | Value |',
    '| --- | --- |',
    `| Findings reviewed | ${result.issues.length} |`,
    `| Warnings | ${riskCount} |`,
    `| Info notes | ${infoCount} |`,
    '',
    '## What this means',
    issueSummary,
    '',
    '## Suggested next steps',
    nextSteps,
    '',
    '## Quick Actions',
    '- Run `Code Helper: Analyze Selected Code` to review raw heuristics and metrics.',
    '- Use extension settings (`codeHelperAgent`) to tune analysis behavior.',
    detailBlock
  ].join('\n');
}
