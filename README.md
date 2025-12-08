# 💻 Code Sync IDE

A modern, collaborative code editor built with vanilla HTML, CSS, and JavaScript. Write, run, and share your code in real-time!

## ✨ Features

- 🎨 **Beautiful Dark Theme** - Easy on the eyes with VS Code-inspired design
- 📁 **File Management** - Create, switch, and manage multiple files
- 💻 **Code Editor** - Syntax highlighting, line numbers, and tab support
- ▶️ **Code Execution** - Run JavaScript and HTML code directly in the browser
- 💾 **Save & Share** - Save your code to file or copy to clipboard
- ⌨️ **Keyboard Shortcuts** - Boost your productivity with shortcuts
- 📱 **Responsive Design** - Works on desktop, tablet, and mobile devices
- 🔢 **Line Numbers** - Navigate your code easily
- 📊 **Status Bar** - Real-time stats about your code

## 📁 Project Structure

```
code-sync-IDE/
│
├── index.html              # Main HTML structure
├── css/
│   └── style.css          # Complete styling
├── js/
│   ├── editor.js          # Code editor functionality
│   ├── fileManager.js     # File management system
│   └── app.js             # Main application logic
└── README.md              # Documentation
```

## 🚀 How to Use

1. 📥 Clone or download this repository
2. 🌐 Open `index.html` in your web browser
3. ✍️ Start coding in the editor
4. ▶️ Click "Run" to execute your code
5. 💾 Click "Save" to download your code
6. 🔗 Click "Share" to copy code to clipboard

## ⌨️ Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `Ctrl/Cmd + S` | Save file |
| `Ctrl/Cmd + Enter` | Run code |
| `Ctrl/Cmd + Shift + K` | Clear output |
| `Tab` | Insert 4 spaces |

## 💻 Technologies Used

- ![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
- ![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
- ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)

## 🎯 Supported Languages

Currently supports:
- ✅ **JavaScript** - Full execution support
- ✅ **HTML** - Preview in iframe
- ⚠️ **CSS** - Editor support (execution requires HTML context)
- ⚠️ **Python, Java** - Editor support only (requires backend)

## 🎨 Features Breakdown

### Code Editor
- Monospace font (Fira Code)
- Line numbers that sync with scroll
- Tab key support (4 spaces)
- Real-time syntax coloring
- Cursor position tracking

### File Management
- Create new files with custom names
- Switch between multiple files
- Auto-detect file types with icons
- File content preservation

### Code Execution
- Run JavaScript in browser console
- Display console.log output
- HTML preview in output panel
- Error handling and display

### Status Bar
- Line count
- Character count
- Cursor position (line & column)
- Current status messages

## 🔧 Customization

### Changing Theme Colors
Edit the CSS variables in `css/style.css`:

```css
:root {
    --bg-primary: #1e1e1e;
    --bg-secondary: #252526;
    --accent-blue: #007acc;
    --accent-green: #4ec9b0;
    /* ... more colors */
}
```

### Adding Language Support
Edit `js/editor.js` and add your language execution logic:

```javascript
if (language === 'your-language') {
    this.runYourLanguage(code);
}
```

### Adding More File Types
Edit `js/fileManager.js` to add custom icons:

```javascript
const icons = {
    'your-ext': '🎯',
    // ... more icons
};
```

## 🔮 Future Enhancements

- 🔐 **User Authentication** - Save projects to cloud
- 🤝 **Real-time Collaboration** - Code with friends
- 🎨 **Syntax Highlighting** - Color-coded syntax
- 🔍 **Search & Replace** - Find in files
- 📦 **Package Manager** - Import libraries
- 🌙 **Theme Switcher** - Light/Dark modes
- 🔧 **Settings Panel** - Customize editor
- 📱 **PWA Support** - Install as app
- 🔗 **Git Integration** - Version control
- 🚀 **Code Deployment** - Deploy to hosting

## 📸 Screenshots

### Main Editor
![Code Sync IDE](https://via.placeholder.com/800x450/1e1e1e/007acc?text=Code+Sync+IDE+Editor)

### File Management
![File Explorer](https://via.placeholder.com/800x450/252526/4ec9b0?text=File+Explorer+%26+Management)

## 🌟 Demo

Try it live: [Code Sync IDE Demo](#)

## 📄 License

This project is open source and available for educational purposes. 📚

## 👨‍💻 Author

Created by **Yash** with ❤️ for developers!

### 🌟 Show Your Support

Give a ⭐️ if you like this project!

## 📞 Connect With Me

- 💼 GitHub: [@YashChotu](https://github.com/YashChotu)

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m '✨ Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

**Happy Coding! 💻✨**
