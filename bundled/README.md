# Browser bundles (load these in the browser)

Built output from webpack. Regenerate after source changes:

```bash
npm install
npm run build          # chrome + firefox
# or: npm run build:chrome | npm run build:firefox
```

| Browser | Load |
|---------|------|
| **Chrome** | `chrome://extensions` → Developer mode → **Load unpacked** → `bundled/chrome/` |
| **Firefox** | `about:debugging#/runtime/this-firefox` → **Load Temporary Add-on…** → `bundled/firefox/manifest.json` |

Extension popup → **Inline menu** → **Show inline icon and popup menu** for the padlock on login fields. Strongbox desktop must be running for vault access.