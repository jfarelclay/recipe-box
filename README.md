# Recipe Box

An installable, offline phone app (PWA) for your recipes: save, search, tag and favorite
recipes, paste one in from any website, scale ingredient amounts, cook step by step with the
screen kept on, and keep a grocery checklist.

All recipes are stored on the device (localStorage). Use **Back up or restore → Copy backup** to move data.

**Install:** open the site on your phone → Share → Add to Home Screen (iPhone) or ⋮ → Install app (Android).

**Updating:** after changing any file, bump `VERSION` in `sw.js` (and `APPV` in `index.html`) so installed copies pick up the change.
