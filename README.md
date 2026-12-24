# Recipe Box

An installable, offline phone app (PWA) for your recipes: import them from screenshots
or pasted text, save, search, tag and favorite
recipes, paste one in from any website, scale ingredient amounts, cook step by step with the
screen kept on, and keep a grocery checklist.

All recipes are stored on the device (localStorage). Use **Back up or restore → Copy backup** to move data.

**Install:** open the site on your phone → Share → Add to Home Screen (iPhone) or ⋮ → Install app (Android).

**Updating:** after changing any file, bump `VERSION` in `sw.js` (and `APPV` in `index.html`) so installed copies pick up the change.

**Screenshots:** Add recipe → Read from screenshots reads text on the phone with Tesseract.js
(loaded from jsDelivr the first time, about 10 MB with the English data, then cached). Pick several
screenshots at once for recipes that span more than one screen; they're put in order automatically
(title, ingredients, then steps by number) and overlapping screenshots are merged. Ads, the address
bar and floating buttons are left out by their layout: recipe text sits on the page's plain background.
The title comes from the page heading (the largest text on screen) when a screenshot shows it.
