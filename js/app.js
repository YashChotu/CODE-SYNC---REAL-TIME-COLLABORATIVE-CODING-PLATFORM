// Main application initialization
document.addEventListener('DOMContentLoaded', () => {
    // Initialize editor
    const editor = new CodeEditor();
    
    // Initialize file manager
    const fileManager = new FileManager(editor);

    // Button event listeners
    const saveBtn = document.getElementById('saveBtn');
    const runBtn = document.getElementById('runBtn');
    const shareBtn = document.getElementById('shareBtn');
    const clearOutputBtn = document.getElementById('clearOutputBtn');

    saveBtn.addEventListener('click', () => {
        fileManager.saveCurrentFile();
        editor.saveCode();
    });

    runBtn.addEventListener('click', () => {
        editor.runCode();
    });

    shareBtn.addEventListener('click', () => {
        editor.shareCode();
    });

    clearOutputBtn.addEventListener('click', () => {
        editor.clearOutput();
    });

    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        // Ctrl/Cmd + S to save
        if ((e.ctrlKey || e.metaKey) && e.key === 's') {
            e.preventDefault();
            fileManager.saveCurrentFile();
            editor.saveCode();
        }

        // Ctrl/Cmd + Enter to run
        if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
            e.preventDefault();
            editor.runCode();
        }

        // Ctrl/Cmd + Shift + K to clear output
        if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'K') {
            e.preventDefault();
            editor.clearOutput();
        }
    });

    // Welcome message
    console.log('%c💻 Code Sync IDE', 'font-size: 24px; font-weight: bold; color: #007acc;');
    console.log('%cWelcome to Code Sync IDE!', 'font-size: 14px; color: #4ec9b0;');
    console.log('%cKeyboard shortcuts:', 'font-size: 12px; color: #858585;');
    console.log('  Ctrl/Cmd + S: Save file');
    console.log('  Ctrl/Cmd + Enter: Run code');
    console.log('  Ctrl/Cmd + Shift + K: Clear output');
});
