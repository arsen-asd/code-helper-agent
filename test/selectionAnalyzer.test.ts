import { describe, expect, it } from 'vitest';

import { analyzeSelection } from '../src/services/selectionAnalyzer';

describe('analyzeSelection', () => {
  it('returns warning and info findings for common anti-patterns', () => {
    const input = [
      'const data: any = {};',
      'console.log(data);',
      '// TODO: remove debug code'
    ].join('\n');

    const result = analyzeSelection('typescript', input, { maxLineLength: 120 });
    const issueIds = result.issues.map((issue) => issue.id);

    expect(result.lineCount).toBe(3);
    expect(result.nonEmptyLineCount).toBe(3);
    expect(issueIds).toContain('any-type');
    expect(issueIds).toContain('console-log');
    expect(issueIds).toContain('todo-markers');
  });

  it('returns a clean result when no heuristic is triggered', () => {
    const input = 'function add(a: number, b: number) {\n  return a + b;\n}';
    const result = analyzeSelection('typescript', input);

    expect(result.issues).toHaveLength(1);
    expect(result.issues[0]?.id).toBe('no-issues');
  });

  it('respects disabled rules from configuration', () => {
    const input = [
      'const data: any = {};',
      'console.log(data);',
      '// TODO: remove debug code',
      'const longLine = "this is a very long line this is a very long line this is a very long line";'
    ].join('\n');

    const result = analyzeSelection('typescript', input, {
      maxLineLength: 40,
      enableTodoMarkersRule: false,
      enableConsoleLogRule: false,
      enableAnyTypeRule: false,
      enableLongLineRule: false
    });

    expect(result.issues).toHaveLength(1);
    expect(result.issues[0]?.id).toBe('no-issues');
  });
});
