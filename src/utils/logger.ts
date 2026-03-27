import * as vscode from 'vscode';

export class ExtensionLogger implements vscode.Disposable {
  public constructor(private readonly outputChannel: vscode.OutputChannel) {}

  public info(message: string): void {
    this.outputChannel.appendLine(`[INFO] ${message}`);
  }

  public error(message: string): void {
    this.outputChannel.appendLine(`[ERROR] ${message}`);
    this.outputChannel.show(true);
  }

  public dispose(): void {
    this.outputChannel.dispose();
  }
}
