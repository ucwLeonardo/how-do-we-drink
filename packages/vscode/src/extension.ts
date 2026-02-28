import * as vscode from 'vscode';
import { HowDoWeDrinkViewProvider } from './HowDoWeDrinkViewProvider';

export function activate(context: vscode.ExtensionContext) {
  const provider = new HowDoWeDrinkViewProvider(context);

  context.subscriptions.push(
    vscode.window.registerWebviewViewProvider('howDoWeDrink.view', provider),
  );
}

export function deactivate() {}
