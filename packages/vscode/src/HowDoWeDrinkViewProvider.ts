import * as vscode from 'vscode';
import * as fs from 'fs';
import * as path from 'path';

export class HowDoWeDrinkViewProvider implements vscode.WebviewViewProvider {
  private webviewView: vscode.WebviewView | undefined;

  constructor(private readonly context: vscode.ExtensionContext) {}

  resolveWebviewView(webviewView: vscode.WebviewView) {
    this.webviewView = webviewView;

    webviewView.webview.options = {
      enableScripts: true,
      localResourceRoots: [
        vscode.Uri.joinPath(this.context.extensionUri, 'dist', 'webview'),
      ],
    };

    webviewView.webview.html = this.getWebviewContent(webviewView.webview);

    webviewView.webview.onDidReceiveMessage((message) => {
      if (message.type === 'ready') {
        console.log('[HowDoWeDrink] Webview ready');
      }
    });
  }

  private getWebviewContent(webview: vscode.Webview): string {
    const distPath = vscode.Uri.joinPath(this.context.extensionUri, 'dist', 'webview');
    const indexPath = vscode.Uri.joinPath(distPath, 'index.html').fsPath;

    if (!fs.existsSync(indexPath)) {
      return `<!DOCTYPE html>
<html><body>
<p>HowDoWeDrink webview not built. Run <code>npm run build</code> in the webview package.</p>
</body></html>`;
    }

    let html = fs.readFileSync(indexPath, 'utf-8');

    // Replace relative paths with webview URIs
    html = html.replace(/(href|src)="\.\/([^"]+)"/g, (_match, attr, filePath) => {
      const fileUri = vscode.Uri.joinPath(distPath, filePath);
      const webviewUri = webview.asWebviewUri(fileUri);
      return `${attr}="${webviewUri}"`;
    });

    return html;
  }

  dispose() {
    this.webviewView = undefined;
  }
}
