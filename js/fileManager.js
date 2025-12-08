// File Manager functionality
class FileManager {
    constructor(editor) {
        this.editor = editor;
        this.files = {
            'index.js': '// Write your JavaScript code here\nconsole.log("Hello, World!");',
            'style.css': '/* Write your CSS code here */\nbody {\n    margin: 0;\n    padding: 0;\n}',
            'index.html': '<!DOCTYPE html>\n<html lang="en">\n<head>\n    <meta charset="UTF-8">\n    <title>My Page</title>\n</head>\n<body>\n    <h1>Hello, World!</h1>\n</body>\n</html>'
        };
        this.currentFile = 'index.js';
        this.fileList = document.getElementById('fileList');
        this.newFileBtn = document.getElementById('newFileBtn');
        this.newFileModal = document.getElementById('newFileModal');
        this.newFileName = document.getElementById('newFileName');
        this.createFileBtn = document.getElementById('createFileBtn');
        this.cancelModalBtn = document.getElementById('cancelModalBtn');

        this.init();
    }

    init() {
        // Load initial file
        this.loadFile(this.currentFile);

        // File item click handlers
        this.fileList.addEventListener('click', (e) => {
            const fileItem = e.target.closest('.file-item');
            if (fileItem) {
                const fileName = fileItem.dataset.file;
                this.switchFile(fileName);
            }
        });

        // New file button
        this.newFileBtn.addEventListener('click', () => {
            this.showNewFileModal();
        });

        // Modal buttons
        this.createFileBtn.addEventListener('click', () => {
            this.createNewFile();
        });

        this.cancelModalBtn.addEventListener('click', () => {
            this.hideNewFileModal();
        });

        // Enter key in modal
        this.newFileName.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.createNewFile();
            }
        });

        // Click outside modal to close
        this.newFileModal.addEventListener('click', (e) => {
            if (e.target === this.newFileModal) {
                this.hideNewFileModal();
            }
        });
    }

    loadFile(fileName) {
        if (this.files[fileName]) {
            this.editor.setCode(this.files[fileName]);
            this.currentFile = fileName;
        }
    }

    saveCurrentFile() {
        this.files[this.currentFile] = this.editor.getCode();
    }

    switchFile(fileName) {
        // Save current file
        this.saveCurrentFile();

        // Load new file
        this.loadFile(fileName);

        // Update UI
        document.querySelectorAll('.file-item').forEach(item => {
            item.classList.remove('active');
        });
        document.querySelector(`[data-file="${fileName}"]`).classList.add('active');

        // Update tab
        document.querySelector('.tab span').textContent = fileName;
    }

    showNewFileModal() {
        this.newFileModal.classList.add('show');
        this.newFileName.value = '';
        this.newFileName.focus();
    }

    hideNewFileModal() {
        this.newFileModal.classList.remove('show');
    }

    createNewFile() {
        const fileName = this.newFileName.value.trim();

        if (!fileName) {
            alert('Please enter a file name');
            return;
        }

        if (this.files[fileName]) {
            alert('File already exists');
            return;
        }

        // Create new file
        this.files[fileName] = '';

        // Add to file list
        const fileItem = document.createElement('li');
        fileItem.className = 'file-item';
        fileItem.dataset.file = fileName;

        const icon = this.getFileIcon(fileName);
        fileItem.innerHTML = `
            <span class="file-icon">${icon}</span>
            <span class="file-name">${fileName}</span>
        `;

        this.fileList.appendChild(fileItem);

        // Switch to new file
        this.switchFile(fileName);

        // Hide modal
        this.hideNewFileModal();
    }

    getFileIcon(fileName) {
        const ext = fileName.split('.').pop().toLowerCase();
        const icons = {
            'js': '📄',
            'css': '🎨',
            'html': '🌐',
            'json': '📋',
            'md': '📝',
            'txt': '📃',
            'py': '🐍',
            'java': '☕'
        };
        return icons[ext] || '📄';
    }

    getAllFiles() {
        return this.files;
    }
}

// Export for use in other files
window.FileManager = FileManager;
