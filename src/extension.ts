import * as vscode from 'vscode';

export function activate(context: vscode.ExtensionContext) {
    const provider = vscode.languages.registerDocumentFormattingEditProvider(
        [{ language: 'gradle' }, { language: 'groovy' }],
        {
            provideDocumentFormattingEdits(document: vscode.TextDocument): vscode.TextEdit[] {
                const formattedLines: string[] = [];
                let indentLevel = 0;
                const tabSize = 4;
                let consecutiveEmptyLines = 0;

                for (let i = 0; i < document.lineCount; i++) {
                    const trimmed = document.lineAt(i).text.trim();

                    if (trimmed.length === 0) {
                        consecutiveEmptyLines++;
                        if (consecutiveEmptyLines === 1 && formattedLines.length > 0) {
                            formattedLines.push('');
                        }
                        continue;
                    }

                    consecutiveEmptyLines = 0;

                    if (trimmed.startsWith('}') || trimmed.startsWith(']') || trimmed.startsWith(')')) {
                        if (formattedLines.length > 0 && formattedLines[formattedLines.length - 1] === '') {
                            formattedLines.pop();
                        }
                        indentLevel = Math.max(0, indentLevel - 1);
                    }

                    const expectedIndent = ' '.repeat(indentLevel * tabSize);
                    formattedLines.push(expectedIndent + trimmed);

                    const withoutStrings = trimmed.replace(/(['"])(?:(?=(\\?))\2.)*?\1/g, '');
                    const openBraces = (withoutStrings.match(/[\{\[\(]/g) || []).length;
                    const closeBraces = (withoutStrings.match(/[\}\]\)]/g) || []).length;

                    const startsWithClose = trimmed.startsWith('}') || trimmed.startsWith(']') || trimmed.startsWith(')');
                    indentLevel += openBraces - (startsWithClose ? closeBraces - 1 : closeBraces);
                    indentLevel = Math.max(0, indentLevel);
                }

                while (formattedLines.length > 0 && formattedLines[formattedLines.length - 1] === '') {
                    formattedLines.pop();
                }

                const fullRange = new vscode.Range(
                    document.positionAt(0),
                    document.positionAt(document.getText().length)
                );

                return [vscode.TextEdit.replace(fullRange, formattedLines.join('\n') + '\n')];
            }
        }
    );

    context.subscriptions.push(provider);
}

export function deactivate() {}
