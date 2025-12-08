// Editor functionality
class CodeEditor {
    constructor() {
        this.editor = document.getElementById('codeEditor');
        this.lineNumbers = document.getElementById('lineNumbers');
        this.output = document.getElementById('outputContent');
        this.statusText = document.getElementById('statusText');
        this.lineCount = document.getElementById('lineCount');
        this.charCount = document.getElementById('charCount');
        this.cursorPosition = document.getElementById('cursorPosition');
        
        this.init();
    }

    init() {
        // Update line numbers on input
        this.editor.addEventListener('input', () => {
            this.updateLineNumbers();
            this.updateStats();
        });

        // Update cursor position
        this.editor.addEventListener('click', () => this.updateCursorPosition());
        this.editor.addEventListener('keyup', () => this.updateCursorPosition());

        // Handle tab key
        this.editor.addEventListener('keydown', (e) => {
            if (e.key === 'Tab') {
                e.preventDefault();
                const start = this.editor.selectionStart;
                const end = this.editor.selectionEnd;
                this.editor.value = 
                    this.editor.value.substring(0, start) + 
                    '    ' + 
                    this.editor.value.substring(end);
                this.editor.selectionStart = this.editor.selectionEnd = start + 4;
                this.updateLineNumbers();
            }
        });

        // Sync scroll
        this.editor.addEventListener('scroll', () => {
            this.lineNumbers.scrollTop = this.editor.scrollTop;
        });

        // Initial update
        this.updateLineNumbers();
        this.updateStats();
        this.updateCursorPosition();
    }

    updateLineNumbers() {
        const lines = this.editor.value.split('\n').length;
        const numbers = Array.from({ length: lines }, (_, i) => i + 1).join('\n');
        this.lineNumbers.textContent = numbers;
    }

    updateStats() {
        const lines = this.editor.value.split('\n').length;
        const chars = this.editor.value.length;
        this.lineCount.textContent = `Lines: ${lines}`;
        this.charCount.textContent = `Characters: ${chars}`;
    }

    updateCursorPosition() {
        const text = this.editor.value.substring(0, this.editor.selectionStart);
        const lines = text.split('\n');
        const line = lines.length;
        const col = lines[lines.length - 1].length + 1;
        this.cursorPosition.textContent = `Ln ${line}, Col ${col}`;
    }

    getCode() {
        return this.editor.value;
    }

    setCode(code) {
        this.editor.value = code;
        this.updateLineNumbers();
        this.updateStats();
        this.updateCursorPosition();
    }

    clearEditor() {
        this.editor.value = '';
        this.updateLineNumbers();
        this.updateStats();
        this.updateCursorPosition();
    }

    runCode() {
        const code = this.getCode();
        const language = document.getElementById('languageSelect').value;

        this.output.textContent = '';
        this.statusText.textContent = 'Running...';

        try {
            if (language === 'javascript') {
                this.runJavaScript(code);
            } else if (language === 'python') {
                this.output.textContent = '⚠️ Python execution requires a backend server.\nThis is a demo - JavaScript only for now.';
            } else if (language === 'html') {
                this.runHTML(code);
            } else {
                this.output.textContent = `⚠️ ${language} execution not supported in this demo.`;
            }
            this.statusText.textContent = 'Completed';
        } catch (error) {
            this.output.textContent = `❌ Error: ${error.message}`;
            this.statusText.textContent = 'Error';
        }
    }

    runJavaScript(code) {
        const originalLog = console.log;
        const logs = [];

        console.log = (...args) => {
            logs.push(args.map(arg => 
                typeof arg === 'object' ? JSON.stringify(arg, null, 2) : String(arg)
            ).join(' '));
        };

        try {
            eval(code);
            this.output.textContent = logs.length > 0 
                ? logs.join('\n') 
                : '✅ Code executed successfully (no output)';
        } catch (error) {
            this.output.textContent = `❌ Error: ${error.message}`;
        } finally {
            console.log = originalLog;
        }
    }

    runHTML(code) {
        this.output.innerHTML = `<iframe srcdoc="${code.replace(/"/g, '&quot;')}" 
            style="width: 100%; height: 100%; border: none; background: white;"></iframe>`;
    }

    clearOutput() {
        this.output.textContent = 'Output cleared.';
        this.statusText.textContent = 'Ready';
    }

    saveCode() {
        const code = this.getCode();
        const blob = new Blob([code], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'code.txt';
        a.click();
        URL.revokeObjectURL(url);
        this.statusText.textContent = 'File saved!';
        setTimeout(() => this.statusText.textContent = 'Ready', 2000);
    }

    shareCode() {
        const code = this.getCode();
        if (navigator.clipboard) {
            navigator.clipboard.writeText(code).then(() => {
                this.statusText.textContent = '✅ Code copied to clipboard!';
                setTimeout(() => this.statusText.textContent = 'Ready', 2000);
            });
        } else {
            alert('Clipboard API not supported. Please copy manually.');
        }
    }
}

// Export for use in other files
window.CodeEditor = CodeEditor;
