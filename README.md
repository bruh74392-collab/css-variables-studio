# 🎨 CSS Variables & Theme Design Studio

> Visual design tokens manager. Modify CSS variable lists, apply custom values to live components previews, test pre-configured theme presets, and export stylesheets declarations.

**Theme Studio** is a zero-dependency, pure client-side utility designed to handle CSS Variables configurations. It schedules layout tokens keys, processes color inputs edits, maps properties to inline document nodes styling, and generates copyable stylesheets rules.

---

## ⭐ Why Star This Project?
If you're using this tool to structure variable databases, compile website themes, or test colors configurations, **please give it a star!** Your star helps show appreciation and keeps the repository active.

---

## ✨ Features

- 🎨 **Design Tokens Manager Table**: Add, edit, or delete custom CSS variable tokens names and values dynamically.
- ⚙️ **Themed Component Viewport**: Real-time visual panel applying variable property overrides on elements live.
- 🚀 **Preloaded Theme Presets**: One-click imports for custom styling (Sleek Dark, Neon Cyber, Nordic Frost).
- 📋 **CSS Stylesheet Exporter**: Instantly copy structured `:root` styling configurations declarations.
- 🔒 **100% Client-Side**: Safe details parameters. All variable bindings happen inside the local browser context.

---

## 🚀 Quick Start (Run Locally)

Since Theme Studio is a static single-page app, you can run it locally in seconds:

1. **Clone the repository**:
   ```bash
   git clone https://github.com/bruh74392-collab/css-variables-studio.git
   cd css-variables-studio
   ```

2. **Open in browser**:
   Simply open `index.html` directly in your browser:
   ```bash
   # On macOS
   open index.html
   ```

3. **Or run with a local server (Optional)**:
   ```bash
   python -m http.server 8000
   ```
   Then open `http://localhost:8000`.

---

## 🛠️ Built With

- **HTML5 native style API (`style.setProperty`)**: Dynamic CSS variables binding.
- **Vanilla ES6+ JavaScript**: List bindings and presets handlers.

---

## 📄 License

MIT License. Feel free to modify and share!
