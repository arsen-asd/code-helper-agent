import { describe, expect, it } from 'vitest';

import { formatExplanationReport } from '../src/utils/explanationFormatter';

describe('formatExplanationReport', () => {
  it('includes technical notes when detailed style is selected', () => {
    const report = formatExplanationReport(
      {
        languageId: 'typescript',
        lineCount: 10,
        nonEmptyLineCount: 8,
        issues: [
          {
            id: 'console-log',
            title: 'Console logging in selected code',
            detail: 'Consider using a structured logger.',
            severity: 'warning'
          }
        ]
      },
      'detailed'
    );

    expect(report).toContain('# Code Helper Explanation');
    expect(report).toContain('## Summary');
    expect(report).toContain('## Technical Notes');
    expect(report).toContain('Warnings: 1');
    expect(report).toContain('## Quick Actions');
  });

  it('omits technical notes in concise style', () => {
    const report = formatExplanationReport(
      {
        languageId: 'typescript',
        lineCount: 2,
        nonEmptyLineCount: 2,
        issues: [
          {
            id: 'no-issues',
            title: 'No quick heuristics flagged',
            detail: 'This selection looks clean based on the built-in checks.',
            severity: 'info'
          }
        ]
      },
      'concise'
    );

    expect(report).not.toContain('## Technical Notes');
    expect(report).toContain('Suggested next steps');
  });
});
