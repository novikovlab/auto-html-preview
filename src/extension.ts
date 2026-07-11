import * as path from "path";
import * as vscode from "vscode";

import { Browser } from "./browser";
import { PreviewServer } from "./server";

export function activate(context: vscode.ExtensionContext): void {

    const browser = new Browser();
    const server = new PreviewServer();

    let browserOpened = false;

    const workspace =
        vscode.workspace.workspaceFolders?.[0]?.uri.fsPath;

    if (!workspace) {

        vscode.window.showErrorMessage(
            "Open the website folder."
        );

        return;

    }

    server.start(workspace);

    const openCurrentHtml = (): void => {

        const editor = vscode.window.activeTextEditor;

        if (!editor) {
            return;
        }

        const file = editor.document.fileName;

        if (
            !file.endsWith(".html") &&
            !file.endsWith(".htm")
        ) {
            return;
        }

        const relative = path
            .relative(workspace, file)
            .replace(/\\/g, "/");

        server.setCurrent(relative);

        if (!browserOpened) {

            const config =
                vscode.workspace.getConfiguration("auto-html-preview");

            const browserPath =
                config.get<string>("browserPath", "");

            browser.open(
                "http://127.0.0.1:3578",
                browserPath
            );

            browserOpened = true;

        }

    };

    context.subscriptions.push(

        vscode.commands.registerCommand(
            "auto-html-preview.start",
            openCurrentHtml
        )

    );

    context.subscriptions.push(

        vscode.commands.registerCommand(
            "auto-html-preview.selectBrowser",
            async () => {

                const result =
                    await vscode.window.showOpenDialog({

                        canSelectFiles: true,
                        canSelectFolders: false,
                        canSelectMany: false,

                        filters: {
                            Executable: ["exe"]
                        },

                        openLabel: "Select Browser"

                    });

                if (!result) {
                    return;
                }

                const config =
                    vscode.workspace.getConfiguration(
                        "auto-html-preview"
                    );

                await config.update(
                    "browserPath",
                    result[0].fsPath,
                    vscode.ConfigurationTarget.Global
                );

                vscode.window.showInformationMessage(
                    "Browser saved successfully."
                );

            }

        )

    );

<<<<<<< HEAD
    // Переключение между HTML-файлами
=======
>>>>>>> 33b1555e4bcf78b700feb898873eec0eef0774d1
    context.subscriptions.push(

        vscode.window.onDidChangeActiveTextEditor(
            openCurrentHtml
        )

    );

<<<<<<< HEAD
    // Автообновление браузера после сохранения
    context.subscriptions.push(

        vscode.workspace.onDidSaveTextDocument((document) => {

            const ext = path.extname(document.fileName).toLowerCase();

            if ([
                ".html",
                ".htm",
                ".css",
                ".js"
            ].includes(ext)) {

                server.reload();

            }

        })

    );

=======
>>>>>>> 33b1555e4bcf78b700feb898873eec0eef0774d1
    // Если HTML уже открыт при запуске расширения
    openCurrentHtml();

}

export function deactivate(): void {}