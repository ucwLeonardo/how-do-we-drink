import * as vscode from 'vscode';

/**
 * WebviewViewProvider that hosts the HowDoWeDrink webview panel.
 * Rewrites asset URLs to use webview-safe URIs.
 */
export class HowDoWeDrinkViewProvider implements vscode.WebviewViewProvider {
  public static readonly viewId = 'howDoWeDrink.view';
  private view: vscode.WebviewView | null = null;

  constructor(private readonly extensionUri: vscode.Uri) {}

  resolveWebviewView(
    webviewView: vscode.WebviewView,
    _context: vscode.WebviewViewResolveContext,
    _token: vscode.CancellationToken,
  ): void {
    this.view = webviewView;

    webviewView.webview.options = {
      enableScripts: true,
      localResourceRoots: [
        vscode.Uri.joinPath(this.extensionUri, 'dist', 'webview'),
      ],
    };

    webviewView.webview.html = this.getHtml(webviewView.webview);

    // Handle messages from the webview
    webviewView.webview.onDidReceiveMessage((message) => {
      switch (message.type) {
        case 'state-update':
          // Could update status bar, badges, etc.
          break;
        case 'error':
          vscode.window.showErrorMessage(
            `HowDoWeDrink: ${message.error ?? 'Unknown error'}`,
          );
          break;
      }
    });
  }

  /** Send a message to the webview. */
  postMessage(message: unknown): void {
    this.view?.webview.postMessage(message);
  }

  private getHtml(webview: vscode.Webview): string {
    const webviewDir = vscode.Uri.joinPath(
      this.extensionUri,
      'dist',
      'webview',
    );

    const scriptUri = webview.asWebviewUri(
      vscode.Uri.joinPath(webviewDir, 'main.js'),
    );

    const styleUri = webview.asWebviewUri(
      vscode.Uri.joinPath(webviewDir, 'style.css'),
    );

    const nonce = getNonce();

    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta http-equiv="Content-Security-Policy"
    content="default-src 'none';
    style-src ${webview.cspSource} 'unsafe-inline';
    script-src 'nonce-${nonce}';
    img-src ${webview.cspSource} blob: data:;
    media-src mediastream:;
    connect-src blob: data:;" />
  <link rel="stylesheet" href="${styleUri}" />
  <title>HowDoWeDrink</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    html, body { width: 100%; height: 100%; overflow: hidden; background: #1a1a2e; }
    #app {
      width: 100%; height: 100%;
      display: flex; align-items: center; justify-content: center;
    }
    #app canvas { image-rendering: pixelated; image-rendering: crisp-edges; }
  </style>
</head>
<body>
  <div id="app"></div>
  <script nonce="${nonce}" src="${scriptUri}"></script>
</body>
</html>`;
  }
}

function getNonce(): string {
  let text = '';
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  for (let i = 0; i < 32; i++) {
    text += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return text;
}
