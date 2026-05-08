<img src="src/assets/img/icon-128.png" width="64"/>

# Go Incognito 🕵️

A powerful Chrome extension that lets you open any website in a private incognito window with a single click. Boost your privacy and productivity with intuitive controls to manage tabs and browsing history.

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Chrome Web Store](https://img.shields.io/badge/Chrome%20Web%20Store-Available-brightgreen)](https://chrome.google.com/webstore)
[![Built with React](https://img.shields.io/badge/Built%20with-React%2018-blue)](https://reactjs.org/)

---

## ✨ Features

- **One-Click Incognito** - Open any website in a new incognito window instantly
- **Smart Tab Management** - Optionally close the original tab after opening incognito mode
- **History Cleanup** - Remove visited URLs from your browser history automatically
- **Persistent Preferences** - Your settings are saved and remembered for future use
- **Clean UI** - Intuitive popup interface showing current website information
- **Privacy Focused** - Works only on regular web pages, not on Chrome system pages
- **Lightweight** - Minimal performance impact with optimized bundle size

---

## 🚀 Quick Start

### Installation from Source

1. **Clone the repository:**

   ```bash
   git clone https://github.com/yourusername/go-incognito.git
   cd go-incognito
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Build the extension:**

   ```bash
   npm run build
   ```

4. **Load in Chrome:**
   - Open `chrome://extensions/` in your browser
   - Enable "Developer mode" (top right corner)
   - Click "Load unpacked"
   - Select the `build` folder from this repository
   - Done! The extension is now active

### Usage

1. Navigate to any website you want to view privately
2. Click the **Go Incognito** extension icon
3. The popup will display:
   - Current website URL
   - Toggle: "Close the tab?" (removes current tab after opening incognito)
   - Toggle: "Remove site from history?" (erases visit from browser history)
4. Click **"Open this tab in incognito"** button
5. The website opens in a new incognito window with your selected options applied

---

## 📋 Requirements

- **Node.js** >= 18
- **Chrome/Chromium** browser (version 88 or later)
- **npm** or yarn package manager

---

## 🛠️ Development

### Available Scripts

```bash
# Build the extension
npm run build

# Start development server with hot reload
npm start

# Format code with Prettier
npm run prettier
```

### Project Structure

```
src/
├── pages/
│   ├── Background/      # Service worker - handles core logic
│   ├── Content/         # Content script
│   ├── Popup/          # Main popup UI (React)
│   ├── Options/        # Options page
│   ├── Devtools/       # Devtools page
│   └── Panel/          # Panel page
├── containers/         # React containers
├── assets/            # Images and icons
└── manifest.json      # Extension configuration
```

### How It Works

#### Popup Component (`src/pages/Popup/Popup.jsx`)

- Displays current website information
- Manages toggle switches for user preferences
- Uses `chrome.storage.local` API for persistent preference storage
- Sends messages to background script to perform incognito operations

#### Background Service Worker (`src/pages/Background/index.js`)

- Listens for messages from the popup
- Retrieves current active tab information
- Creates new incognito windows
- Closes original tabs (if enabled)
- Removes URLs from browser history (if enabled)

---

## 🔐 Permissions

The extension requires the following Chrome permissions:

- **`tabs`** - Access to tab information (current URL, tab ID)
- **`windows`** - Create new incognito windows
- **`history`** - Remove URLs from browser history
- **`storage`** - Store user preferences locally

These permissions are only used for the functionality described and respect user privacy.

---

## 🐛 Troubleshooting

### "local is undefined" Error

Make sure the `storage` permission is included in `src/manifest.json`:

```json
"permissions": ["tabs", "windows", "history", "storage"]
```

### Extension Not Loading

1. Check that `build` folder exists
2. Verify all dependencies are installed: `npm install`
3. Rebuild the extension: `npm run build`
4. Refresh the extension in Chrome or reload `chrome://extensions/`

### Button is Disabled

The button only works on regular websites (http/https). It's disabled on:

- New/default tabs
- Chrome system pages (chrome://\*)
- Extension pages

---

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 💡 Future Features

- [ ] Keyboard shortcuts for quick access
- [ ] Custom hotkeys configuration
- [ ] Right-click context menu integration
- [ ] Browser history analytics
- [ ] Support for other browsers (Firefox, Edge)

---

## 📧 Support

Found a bug or have a suggestion? Please [open an issue](https://github.com/yourusername/go-incognito/issues) on GitHub.

---

## 🙏 Acknowledgments

Built with:

- [React 18](https://reactjs.org/)
- [Webpack 5](https://webpack.js.org/)
- [Chrome Extension APIs](https://developer.chrome.com/docs/extensions/)

---

**Made with ❤️ for your privacy**
"matches": ["https://www.google.com/*"],
"js": ["myContentScript.bundle.js"]
}
]
}

```

## Intelligent Code Completion

Thanks to [@hudidit](https://github.com/lxieyang/chrome-extension-boilerplate-react/issues/4)'s kind suggestions, this boilerplate supports chrome-specific intelligent code completion using [@types/chrome](https://www.npmjs.com/package/@types/chrome).

## Packing

After the development of your extension run the command

```

$ NODE_ENV=production npm run build

````

Now, the content of `build` folder will be the extension ready to be submitted to the Chrome Web Store. Just take a look at the [official guide](https://developer.chrome.com/webstore/publish) to more infos about publishing.

## Secrets

If you are developing an extension that talks with some API you probably are using different keys for testing and production. Is a good practice you not commit your secret keys and expose to anyone that have access to the repository.

To this task this boilerplate import the file `./secrets.<THE-NODE_ENV>.js` on your modules through the module named as `secrets`, so you can do things like this:

_./secrets.development.js_

```js
export default { key: '123' };
````

_./src/popup.js_

```js
import secrets from 'secrets';
ApiCall({ key: secrets.key });
```

:point_right: The files with name `secrets.*.js` already are ignored on the repository.

## Resources:

- [Webpack documentation](https://webpack.js.org/concepts/)
- [Chrome Extension documentation](https://developer.chrome.com/extensions/getstarted)

---

Michael Xieyang Liu | [Website](https://lxieyang.github.io)
