import * as vscode from 'vscode';
import { HowDoWeDrinkViewProvider } from './HowDoWeDrinkViewProvider';

export function activate(context: vscode.ExtensionContext): void {
  const provider = new HowDoWeDrinkViewProvider(context.extensionUri);

  context.subscriptions.push(
    vscode.window.registerWebviewViewProvider(
      'howDoWeDrink.view',
      provider,
      {
        webviewOptions: {
          retainContextWhenHidden: true,
        },
      },
    ),
  );

  context.subscriptions.push(
    vscode.commands.registerCommand('howDoWeDrink.start', () => {
      provider.postMessage({ type: 'resume' });
      vscode.window.showInformationMessage('HowDoWeDrink started!');
    }),
  );

  context.subscriptions.push(
    vscode.commands.registerCommand('howDoWeDrink.stop', () => {
      provider.postMessage({ type: 'pause' });
      vscode.window.showInformationMessage('HowDoWeDrink paused.');
    }),
  );
}

export function deactivate(): void {
  // cleanup handled by disposal
}
