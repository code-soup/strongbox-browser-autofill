# Strongbox AutoFill (Code Soup) — unofficial fork

This repository is **not** the official Strongbox Browser AutoFill extension. It is an **unofficial, custom fork** maintained separately from Phoebe Code / Strongbox. For production use, support, and updates, use the **official** releases:

| Channel | Link |
|---------|------|
| Chrome / Chromium | [Strongbox AutoFill on the Chrome Web Store](https://chrome.google.com/webstore/detail/strongbox-autofill/mnilpkfepdibngheginihjpknnopchbn) |
| Firefox | [Strongbox AutoFill on Firefox Add-ons](https://addons.mozilla.org/firefox/addon/strongbox-autofill/) |
| Upstream source | [strongbox-password-safe/strongbox-browser-autofill](https://github.com/strongbox-password-safe/strongbox-browser-autofill) |
| Strongbox desktop app | [strongboxsafe.com](https://strongboxsafe.com/) |

---

## What this fork changes

- **Display name:** `Strongbox AutoFill (Code Soup)` (short name `Strongbox CS`) so it is distinguishable from the store build in the browser UI.
- **Inline padlock / inline menu:** On pages with recognized username or password fields, a small Strongbox padlock appears **inside** the field (not only in the toolbar). Click it to open an inline credential picker next to the field instead of hunting through the full extension popup. Turn it on under **Inline menu** → **Show inline icon and popup menu**.

  **How it looks**

  On a login form, the padlock sits in the password (or username) input so you can autofill from the page itself:

  ![Password field with an inline Strongbox padlock icon inside the input](src/assets/screenshots/strongbox-01.webp)

  After you click the padlock, a compact menu lists matching vault entries; pick one to fill the form:

  ![Inline dropdown menu beside the field showing Strongbox credentials to autofill](src/assets/screenshots/strongbox-02.webp)

- **Local / unsigned builds:** Intended for development and personal installs from this tree. Outputs land in `bundled/chrome` and `bundled/firefox` after `npm run build`.
- **Extension IDs (native messaging):** Chrome and Firefox IDs match the **official** extension so the existing Strongbox desktop native-messaging host configuration continues to work when you run the official Strongbox app. You should still remove the **store** Strongbox extension from a profile before loading this fork, so only one autofill extension is active.

This fork may be ahead of or behind upstream `main`; it is not reviewed or signed by Mozilla or Google.

---

## Permanent setup (from source)

**Requirements**

1. [Strongbox](https://strongboxsafe.com/) installed and running when you autofill.
2. Official native-messaging setup (normally created when you install the **official** browser extension once, or via Strongbox’s own setup). This fork expects the same `com.markmcguill.strongbox` host and official extension IDs.
3. Node.js and npm for building.

**Build**

```bash
git clone <this-repo-url>
cd strongbox-browser-autofill
npm install
npm run build
```

Artifacts: `bundled/chrome/`, `bundled/firefox/`, and (optional) a zip you create from `bundled/firefox/` for sideloading.

### Chrome / Chromium (persistent)

1. Quit the browser completely.
2. Open `chrome://extensions`, turn on **Developer mode**.
3. Remove any existing **Strongbox AutoFill** extension (store or old unpacked).
4. **Load unpacked** → select `bundled/chrome/`.
5. Confirm name **Strongbox AutoFill (Code Soup)** and that autofill works with Strongbox open.

Reload the unpacked folder after rebuilding; the install persists across restarts.

### Firefox and Firefox-based browsers (persistent)

**Mozilla Firefox Release** (the default public build) **does not load unsigned extensions**, including this fork. Use one of:

- **Firefox Developer Edition** (recommended on macOS; same `~/Library/Application Support/Firefox` profiles as Release), or
- **Waterfox** / **LibreWolf**, which allow unsigned profile installs with the usual prefs.

Do **not** rely on **Load Temporary Add-on** in `about:debugging` if you want the extension after quit; temporary loads are removed when the browser exits.

**Profile install (survives quit)**

1. Quit the browser.
2. Find your profile directory (`about:support` → **Profile Folder**).
3. Remove any old `extensions/strongbox@phoebecode.com.xpi` or symlink for that ID.
4. Copy the **contents** of `bundled/firefox/` into  
   `{profile}/extensions/strongbox@phoebecode.com/`  
   (must be real files inside the profile, not a symlink to another disk path).
5. Append to `{profile}/user.js` (create if missing):

   ```js
   user_pref("xpinstall.signatures.required", false);
   user_pref("extensions.langpacks.signatures.required", false);
   user_pref("extensions.autoDisableScopes", 0);
   user_pref("extensions.enabledScopes", 15);
   ```

   On **Firefox Release**, these preferences are **ignored**; use Developer Edition or another build above.

6. Ensure  
   `NativeMessagingHosts/com.markmcguill.strongbox.json`  
   exists under that browser’s application support directory and allows `strongbox@phoebecode.com`.
7. Restart the browser → `about:addons` → **Strongbox AutoFill (Code Soup)**.

On macOS, avoid keeping both **Firefox Release** and **Firefox Developer Edition** in Applications if you want to prevent opening the wrong one; Developer Edition reuses the same Firefox profile data.

### After code changes

```bash
npm run build
```

Then reload the Chrome unpacked extension or re-copy / rsync into the Firefox profile `extensions/strongbox@phoebecode.com/` directory and restart.

---

## Use at your own risk

- This fork is **unofficial**, **not** endorsed by Strongbox / Phoebe Code, and **not** distributed through Mozilla or Google signing for this custom build.
- You use it **at your own risk**. The authors provide **no warranty**; you are responsible for security, backups, and compliance with store policies and local law.
- Autofill touches credentials. Review the code, keep Strongbox and the OS updated, and prefer the **official** store extensions for everyday use unless you accept the risk of running an unsigned, self-built extension.
- Upstream licensing (AGPL) still applies to the underlying project; see upstream repository and license files.