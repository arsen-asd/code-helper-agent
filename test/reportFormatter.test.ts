import { describe, expect, it } from 'vitest';

import { formatAnalysisReport } from '../src/utils/reportFormatter';

describe('formatAnalysisReport', () => {
  it('renders markdown with findings and metrics', () => {
    const report = formatAnalysisReport({
      languageId: 'typescript',
      lineCount: 12,
      nonEmptyLineCount: 10,
      issues: [
        {
          id: 'console-log',
          title: 'Console logging in selected code',
          detail: 'Consider using a structured logger.',
          severity: 'warning'
        }
      ]
    });

    expect(report).toContain('# Code Helper Report');
    expect(report).toContain('## Summary');
    expect(report).toContain('| Language | `typescript` |');
    expect(report).toContain('| Total lines | 12 |');
    expect(report).toContain('**Console logging in selected code** (WARNING)');
    expect(report).toContain('## Quick Actions');
  });
});
