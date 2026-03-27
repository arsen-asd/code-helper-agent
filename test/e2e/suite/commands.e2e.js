const assert = require('assert');
const vscode = require('vscode');

describe('Extension Commands', () => {
  it('registers analyze and explain commands', async () => {
    const extension = vscode.extensions.getExtension('aar70.code-helper-agent');
    assert.ok(extension);

    await extension.activate();

    const commands = await vscode.commands.getCommands(true);

    assert.ok(commands.includes('code-helper-agent.analyzeSelection'));
    assert.ok(commands.includes('code-helper-agent.explainSelection'));
  });
});
