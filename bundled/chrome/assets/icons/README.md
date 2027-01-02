# Extension icons

The public Strongbox Browser AutoFill repository does not ship upstream store artwork. The PNGs here are derived for local and CI builds from the official Strongbox app icon on the [Apple App Store listing](https://apps.apple.com/app/strongbox-password-safe/id897283731) (Phoebe Code Limited). Trademark remains with Strongbox; these files exist only so `webpack` can copy working assets into `bundled/`.

| File | Use |
|------|-----|
| `app-icon-circle.svg` | Inline field padlock (`InlineMiniFieldIcon`, dialogs); preferred — sharp at small sizes |
| `app-icon-circle.png` | Raster fallback / legacy |
| `app-icon-blue-{19,38,128}.png` | Toolbar / manifest default |
| `app-icon-grey-{19,38}.png` | Disconnected toolbar state |
| `app-icon-all-locked-{19,38}.png` | All databases locked toolbar state |
| `my-icon.png` | Legacy placeholder filename |

Regenerate from a 512×512 source (e.g. App Store icon URL in webpack docs) with standard resize; grey/locked variants use desaturation/colorize.