import { exec } from "child_process";
import * as vscode from "vscode";

export class Browser {

    public open(url: string, browserPath = ""): void {

        if (browserPath.trim()) {

            exec(
                `"${browserPath}" "${url}"`,
                (error) => {

                    if (error) {

                        vscode.window.showErrorMessage(
                            `Cannot start browser: ${error.message}`
                        );

                    }

                }
            );

            return;

        }

        exec(
            `start "" "${url}"`,
            (error) => {

                if (error) {

                    vscode.window.showErrorMessage(
                        `Cannot start default browser: ${error.message}`
                    );

                }

            }
        );

    }

}