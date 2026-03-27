import { describe, expect, it } from 'vitest';

import { buildAiMessages } from '../src/services/aiAssistant';

describe('buildAiMessages', () => {
  it('builds analyze prompt with language and code block', () => {
    const messages = buildAiMessages({
      task: 'analyze',
      languageId: 'typescript',
      selectedText: 'const x: any = 1;',
      style: 'concise'
    });

    expect(messages).toHaveLength(2);
    expect(messages[1]?.content).toContain('Task: Analyze code quality and possible errors.');
    expect(messages[1]?.content).toContain('Language: typescript');
    expect(messages[1]?.content).toContain('```typescript');
  });

  it('builds explain prompt with detailed style hint', () => {
    const messages = buildAiMessages({
      task: 'explain',
      languageId: 'javascript',
      selectedText: 'function sum(a,b){return a+b;}',
      style: 'detailed'
    });

    expect(messages[1]?.content).toContain('high detail');
    expect(messages[1]?.content).toContain('## What it does');
  });
});
