# Repeat / Unit — Polymer Field Guide

A small, responsive polymer-chemistry website for looking up common commodity, engineering, and specialty polymers. It includes idealized repeat-unit notation, empirical repeat formulae, common monomers, a polymerization-route explanation, and broad indicative resin-price ranges.

## Run locally in VS Code

This is a plain HTML/CSS/JavaScript site: it has no build step and no packages to install.

1. Install [Visual Studio Code](https://code.visualstudio.com/) and Python 3 if they are not already installed.
2. In VS Code, choose **File → Open Folder…** and open the `Polymer Atlas` project folder.
3. Choose **Terminal → New Terminal**.
4. Start a local web server:
   - macOS/Linux: `python3 -m http.server 8000`
   - Windows: `py -m http.server 8000`
5. Open **http://localhost:8000** in a browser. Keep the terminal running while you use the site; press **Ctrl+C** in that terminal to stop it.

You can also open `index.html` directly, but using the local server is recommended so the live online lookup behaves consistently.

## Publish at FarbodFarjadi.github.io

The site files have been uploaded to the public repository [FarbodFarjadi/FarbodFarjadi.github.io](https://github.com/FarbodFarjadi/FarbodFarjadi.github.io). The repository name is the GitHub Pages user-site name, so its free address is `https://farbodfarjadi.github.io/`.

One-time activation is still needed in GitHub:

1. Sign in to the `FarbodFarjadi` GitHub account and open [the repository's Pages settings](https://github.com/FarbodFarjadi/FarbodFarjadi.github.io/settings/pages).
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select branch **main** and folder **/(root)**, then click **Save**.
4. Wait for GitHub Pages to finish publishing. The Pages settings screen shows the deployment status and the live URL, `https://farbodfarjadi.github.io/`.

This GitHub-provided address and static hosting are free; it is not a separately purchased custom domain. A custom domain such as `www.example.com` normally requires buying that domain. The repository is public, so its source code is public too. This static site needs no build step or server.

## Google Search

Google may discover the site automatically, but inclusion and ranking are not guaranteed. After the site is live, open [Google Search Console](https://search.google.com/search-console/about), add the URL-prefix property `https://farbodfarjadi.github.io/`, and complete its verification steps. Then submit `https://farbodfarjadi.github.io/sitemap.xml` under **Sitemaps** and use **URL Inspection → Request indexing** for the home page. Crawling may take days or weeks. Search Console is free.

The polymer details are generated in the browser after a visitor searches, so Google may index the home page without indexing each polymer result as a separate search landing page. The current site has no distinct URL per polymer.

## How to control and update the site

- **Change the text or page structure:** edit `index.html` in VS Code.
- **Change colors, spacing, typography, or layout:** edit `styles.css`.
- **Add or edit a polymer:** edit the `POLYMERS` array near the top of `app.js`. Copy one record and update its unique `id`, `name`, `short`, `aliases`, `category`, formula, repeat unit, monomers, route, price, and `wikiTitle`. Use `commodity`, `engineering`, or `specialty` for `category`.
- **Update price estimates:** edit that polymer record's `price` and `priceNote` in `app.js`. These are manually maintained estimate bands, not live prices.
- **Preview changes:** run `python3 -m http.server 8000` in the VS Code terminal and open `http://localhost:8000/`.
- **Publish from VS Code:** in the project folder's terminal, stage changed files, commit, then push to `main`. Example: `git add app.js && git commit -m "Update polymer data" && git push`. GitHub Pages republishes automatically after the push.
- **Edit without Git commands:** on GitHub, open a file, click the pencil icon, make the edit, and commit it to `main`; Pages will publish that commit too.
- **Monitor publishing:** open the repository's **Actions** tab or **Settings → Pages**.
- **Undo a change:** revert its commit in the repository history or restore the earlier file contents, then commit and push again.

The live Wikipedia overview and outbound research/supplier searches need an internet connection.

## Data notes

- The Wikipedia excerpt is fetched live from its public API and is provided only as an orientation.
- The built-in formulae, repeat-unit descriptions, monomers, and route notes are concise study-guide references. For copolymers, thermosets, and route-dependent polymers, a single formula or route may not apply.
- Price bands are broad illustrative estimates in USD/kg, not a live market feed or supplier quote. Resin grade, region, volume, and date can change the price substantially; use the supplier-search link to check current prices.
- Confirm chemical details against primary literature and supplier technical data before citing, designing, or purchasing.
