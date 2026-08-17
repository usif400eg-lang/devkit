# ⚡ DevKit — Modern Developer Utility Platform

<p align="center">
  <img src="assets/logo.svg" alt="DevKit Logo" width="120" height="120" />
</p>

<p align="center">
  <strong>Powerful developer tools. One beautiful workspace.</strong>
</p>

<p align="center">
  <a href="https://opensource.org/licenses/MIT"><img src="https://img.shields.io/badge/License-MIT-blue.svg?style=for-the-badge" alt="License: MIT"></a>
  <img src="https://img.shields.io/badge/Platform-100%25%20Client--Side-00f2fe?style=for-the-badge" alt="Client Side">
  <img src="https://img.shields.io/badge/Dependencies-Zero-success?style=for-the-badge" alt="Zero Dependencies">
  <img src="https://img.shields.io/badge/Privacy-100%25%20Offline-9d4edd?style=for-the-badge" alt="100% Privacy">
  <img src="https://img.shields.io/badge/Deploy-GitHub%20Pages%20Ready-brightgreen?style=for-the-badge" alt="GitHub Pages Ready">
</p>

---

## 🌟 Overview

**DevKit** is a fast, elegant, and secure all-in-one developer utility platform. Built with vanilla HTML5, modern CSS3, and ES6+ JavaScript, DevKit delivers a snappy desktop-grade experience directly in your browser.

- 🔒 **100% Client-Side & Private**: No analytics, no tracking, and no external API requests. Your sensitive data (keys, JSON, passwords) never leaves your browser.
- ⚡ **Zero Dependencies**: Lightweight, lightning-fast load times, and works completely offline.
- 🎨 **Next-Gen Aesthetics**: Futuristic dark theme with glassmorphism cards, glowing neon accents, particle background, smooth animations, and light mode support.
- ⌨️ **Keyboard-Driven Workflow**: Global search (`Ctrl + K`), instant tool execution (`Ctrl + Enter`), and modal dismissal (`ESC`).

---

## 🛠️ Included Tools

| Category | Tool | Description |
| :--- | :--- | :--- |
| **Security** | 🔑 **Password Generator** | Custom length, character sets, real-time entropy calculation, and password strength analysis. |
| **Security** | 🔒 **Hash Generator** | Compute MD5, SHA-1, SHA-256, SHA-384, and SHA-512 hashes using native Web Crypto APIs. |
| **JSON** | { } **JSON Formatter & Validator** | Format (2/4 spaces), beautify, and validate JSON with line-number error highlights. |
| **JSON** | ⚡ **JSON Minifier** | Compress JSON to a single line with real-time compression savings statistics. |
| **Generators** | 🆔 **UUID Generator** | RFC 4122 v4 UUID generator with batch generation (1–100), uppercase, and hyphen toggles. |
| **Generators** | 📄 **Lorem Ipsum Generator** | Customizable placeholder paragraphs, sentences, words, and HTML markup. |
| **Encoding** | 🔤 **Base64 Encoder / Decoder** | Live text and binary file Base64 encoding/decoding with URL-safe Base64 mode. |
| **Web** | 🎨 **Color Converter** | Convert between HEX, RGB, HSL, and CMYK with WCAG contrast scoring and shade palettes. |
| **Web** | 🔗 **URL Encoder / Decoder** | Encode/decode URIs and parse query parameters into an organized table. |
| **Time** | ⏱️ **Timestamp Converter** | Unix epoch to ISO 8601 / UTC / Local / Relative time with a live epoch ticker. |
| **Text** | 📝 **Text Utilities** | Convert casing (camelCase, snake_case, kebab-case, UPPERCASE), slugify, and text analytics. |
| **Utilities** | 🧮 **Developer Calculator** | Live synchronized Decimal, Hexadecimal, Binary, and Octal base conversion + bitwise evaluator. |

---

## ⌨️ Keyboard Shortcuts

| Shortcut | Action |
| :--- | :--- |
| <kbd>Ctrl</kbd> + <kbd>K</kbd> / <kbd>Cmd</kbd> + <kbd>K</kbd> | Focus global tool search |
| <kbd>ESC</kbd> | Close active tool modal |
| <kbd>Ctrl</kbd> + <kbd>Enter</kbd> | Run / execute active tool action |

---

## 🚀 Quickstart & Local Development

DevKit does not require Node.js, npm, or any build setup. You can run it instantly using any of the methods below:

### Option 1: Direct Browser Access
Simply double-click `index.html` or open it in any modern browser (Chrome, Firefox, Edge, Safari).

### Option 2: Python HTTP Server
```bash
# Python 3
python -m http.server 8080
```
Then navigate to `http://localhost:8080`.

### Option 3: Node.js (npx)
```bash
npx serve .
```

### Option 4: VS Code Live Server
Right-click `index.html` in VS Code and select **"Open with Live Server"**.

---

## 🌐 Deploy to GitHub Pages

DevKit is designed to deploy to **GitHub Pages** in seconds:

1. Create a new repository on GitHub (e.g. `devkit`).
2. Push the files to your repository:
   ```bash
   git init
   git add .
   git commit -m "feat: initial DevKit release"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/devkit.git
   git push -u origin main
   ```
3. Go to **Settings** → **Pages** in your GitHub repository.
4. Under **Source**, select `Deploy from a branch` and choose the `main` branch with folder `/ (root)`.
5. Click **Save**. Your site will be live at `https://YOUR_USERNAME.github.io/devkit/`!

---

## 📁 Project Structure

```
devkit/
├── index.html                  # Main application layout & modal containers
├── README.md                   # Repository documentation
├── LICENSE                     # MIT License
│
├── assets/
│   ├── logo.svg                # Vector geometric branding logo
│   └── favicon.svg             # Web favicon
│
├── css/
│   ├── main.css                # Design system, CSS variables, glassmorphism & typography
│   ├── animations.css          # Keyframes, glow effects & micro-interactions
│   └── responsive.css          # Mobile drawer & adaptive breakpoints
│
└── js/
    ├── app.js                  # Main entrypoint, tool registry & particle canvas
    ├── storage.js              # LocalStorage helper (Theme, Favorites, Recent History)
    ├── search.js               # Global search & shortcut manager
    ├── toast.js                # Toast notification system
    ├── modal.js                # Modal dialog manager
    └── tools/
        ├── password.js         # Password generator with entropy analysis
        ├── json.js             # JSON formatter, validator & minifier
        ├── uuid.js             # UUID v4 batch generator
        ├── base64.js           # Base64 text & file encoder/decoder
        ├── hash.js             # Web Crypto cryptographic hash generator
        ├── color.js            # HEX / RGB / HSL / CMYK converter & palette generator
        ├── timestamp.js        # Unix timestamp <-> Human date converter
        ├── url.js              # URL encoder/decoder & Query parser
        ├── text.js             # Case transformers & reading stats
        ├── lorem.js            # Lorem ipsum dummy text generator
        └── calculator.js       # Base converter (Dec, Hex, Bin, Oct) & bitwise evaluator
```

---

## 🛡️ Security & Privacy Guarantee

All cryptographic computations, text manipulation, and formatting are executed **locally in your browser**:
- **Zero Network Calls**: No user inputs or files are transmitted across the internet.
- **Web Crypto Standard**: Hashes and random tokens utilize browser-native, cryptographically secure `crypto.getRandomValues()` and `crypto.subtle`.

---

## 🤝 Contributing

Contributions are welcome! If you'd like to add a new tool or improve existing features:

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/NewTool`)
3. Commit your Changes (`git commit -m 'Add new developer tool'`)
4. Push to the Branch (`git push origin feature/NewTool`)
5. Open a Pull Request

---

## 📄 License

Distributed under the **MIT License**. See `LICENSE` for more information.

<p align="center">
  Crafted with ❤️ for developers worldwide.
</p>
