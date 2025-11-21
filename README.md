# Background Remover

A minimal, AI-powered web application for removing image backgrounds with no quality loss.

![Background Remover](https://img.shields.io/badge/AI-Powered-blue)
![No Quality Loss](https://img.shields.io/badge/Quality-Preserved-green)
![Client Side](https://img.shields.io/badge/Processing-Client%20Side-orange)

## ✨ Features

- **AI-Powered Background Removal** - Uses ONNX Runtime for high-quality results
- **No Quality Loss** - Outputs transparent PNG with full quality preservation
- **100% Client-Side** - All processing happens in your browser (privacy-first)
- **Drag & Drop Support** - Intuitive upload experience
- **Minimal UI** - Clean, modern design with smooth animations
- **Fully Responsive** - Works on all screen sizes

## 🚀 Quick Start

### Installation

```bash
# Clone the repository
git clone https://github.com/Parthasarathy-G/Background-remover.git

# Navigate to project directory
cd Background-remover

# Install dependencies
npm install

# Start development server
npm run dev
```

Visit `http://localhost:5173/` to use the application.

### Build for Production

```bash
npm run build
```

## 🎯 How to Use

1. **Upload an Image**
   - Drag an image onto the drop zone, or
   - Click to browse and select a file

2. **Wait for Processing**
   - The AI model processes the image automatically
   - First-time use may take longer (model download)

3. **Download Result**
   - Review the original vs processed comparison
   - Click "Download Image" to save as PNG
   - Transparent background preserved

## 🛠️ Tech Stack

- **Frontend**: HTML, CSS, JavaScript (ES6 Modules)
- **Build Tool**: Vite
- **Background Removal**: [@imgly/background-removal](https://www.npmjs.com/package/@imgly/background-removal)
- **AI Runtime**: ONNX Runtime (browser-based)

## 📁 Project Structure

```
Background-remover/
├── index.html          # Main HTML structure
├── style.css           # Styling with animations
├── script.js           # Background removal logic
├── package.json        # Dependencies and scripts
└── .gitignore         # Git ignore rules
```

## 🎨 Design Features

- Modern gradient color scheme
- Glassmorphism effects on cards
- Smooth animations and transitions
- Dark theme with vibrant accents
- Inter font family from Google Fonts

## 🌐 Browser Compatibility

- Modern browsers with ES6 module support
- WebGL recommended for optimal performance
- FileReader API for image preview
- Blob and URL.createObjectURL for downloads

## 📝 License

MIT License - feel free to use this project for personal or commercial purposes.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 👨‍💻 Author

**Parthasarathy Gunasekaran**

- GitHub: [@Parthasarathy-G](https://github.com/Parthasarathy-G)

---

**Note**: First-time usage requires downloading the AI model (~20MB), which is then cached for faster subsequent use.
