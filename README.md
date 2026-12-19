# CrossLinked — a weekly chemistry journal

A small, responsive journal on polymer science, organic chemistry and applied chemistry. Three pages — **Explore**, **The Network**, **Bond With Us** — plus a full-text command palette, a reading view for every article, and a pitch builder.

The site is plain HTML, CSS and JavaScript. No build step, no framework, no packages to install.

## The idea: text in Git, media in Drive

This repository is set up so that **article text lives in GitHub and photographs and video live in Google Drive**.

- **Text** is a Markdown file in `posts/`, committed to this repository. Every article is readable without any media: open `posts/<slug>.md`.
- **Media** (photos, clips, scans) is uploaded to Google Drive and linked by file ID. It never enters Git.

A post with no Drive media still looks finished. The site draws a deterministic diagram for each article in the house palette, derived from its topic and slug.

## Running locally

```sh
python3 -m http.server 8000
```

Open [http://localhost:8000](http://localhost:8000). (Opening `index.html` straight from Finder works except for one thing: the browser blocks reading `posts/*.md` over `file://`, so the article bodies will not load. Use the local server.)

## Adding an article

1. Create `posts/my-new-piece.md` in Markdown. It needs no front matter.
2. Add a record to the `POSTS` array in `posts/posts.js`:

   ```js
   {
     slug: "my-new-piece",            // must match the .md file name
     title: "…",
     deck: "One or two sentences shown on the card and at the top of the article.",
     topic: "Polymer Physics",         // one of the topics in the filter row
     authors: ["farbod", "kiarash"],   // ids from WRITERS
     date: "2026-12-18",               // YYYY-MM-DD
     read: 8,                          // minutes
     featured: false,                  // true pins it as the wide card
     keywords: ["membranes", "gas separation"], // feeds the palette's search
     cover: {
       drive: "1AbCdEfGhIjKlMnOp",      // Google Drive file ID, or "" for a drawn cover
       alt: "What the picture shows, for screen readers",
       caption: "Caption printed under the cover inside the article."
     }
   }
   ```

3. Commit both files and push to `main`. GitHub Pages republishes on the push.

## Adding a writer

Add an entry to `WRITERS` in `posts/posts.js` with `id`, `name`, `role`, `initials`, `bio`, and `topics`. Optional `graphName` sets the short label in the Network graph; `specialties` and `linkedin` appear in the writer's expandable profile. Graph connections trace shared fields. Writers appear on **The Network** page, in article bylines, in the command palette, and in the graph.

## Adding media from Google Drive

1. Upload the photo or the clip to your Google Drive account.
2. Right-click the file → **Share** → **General access** → **Anyone with the link**.
3. Copy the link. It looks like
   `https://drive.google.com/file/d/1AbCdEfGhIjKlMnOpQrStUv/view?usp=sharing`.
   The **file ID** is the long part between `/d/` and `/view`.
4. Paste that ID into one of three places:

   - **As a post's cover:** the `cover.drive` field in `posts/posts.js`.
   - **Inside an article's text:** anywhere in the `.md` file,

     ```
     {{drive-image: 1AbCdEfGhIjKlMnOp | Caption shown under the picture | 1600}}
     {{drive-video: 1AbCdEfGhIjKlMnOp | Caption shown under the clip}}
     ```

     The width (`1600`) is optional and is the size requested from Drive's image service.
   - **As a gallery:** write two or three `drive-image` lines in a row; each renders as its own figure.

Images are requested from Drive's public thumbnail endpoint (`https://drive.google.com/thumbnail?id=FILE_ID&sz=w1600`) and framed in a card labelled *Google Drive*. Videos are embedded from Drive's preview player (`https://drive.google.com/file/d/FILE_ID/preview`).

### What to expect from Drive hosting

- **Images** load anywhere, including the published GitHub Pages site, as long as the file is shared as *Anyone with the link*.
- **Videos** play in Drive's embedded preview. Drive may cap the resolution or downscale the stream for free accounts, and some browsers block the preview in an iframe unless you are signed in to Drive. For anything that must play reliably for everyone, export a compressed MP4, keep it in a public Drive folder, and link it directly — or keep the clip short (under a minute) and test it in a private window.
- **Drive is not a CDN.** Expect a slower first paint on image-heavy pages. That is the trade for keeping large files out of Git.

Nothing breaks if a Drive file is missing or private: the card falls back to the drawn cover, and an inline image shows a broken-image frame in place of the picture.

## How the site is built

| File | What it holds |
| --- | --- |
| `index.html` | The three pages, the header, the palette, the article view, the footer. |
| `styles.css` | Palette, type, layout, motion, responsive rules. |
| `app.js` | Routing, the Explore grid, the command palette, the article renderer, the network graph, the pitch builder. |
| `posts/posts.js` | The `WRITERS` and `POSTS` arrays — the whole content index. |
| `posts/*.md` | The text of each article. |
| `assets/marked.min.js` | Markdown parser, vendored so the site has no external dependencies. |
| `assets/raleway-*.woff2`, `fonts/*.ttf` | Typefaces, served from this repository. |

### The palette

| | |
| --- | --- |
| `#E4EEEA` | mint — page background, ink on dark |
| `#A9CDB8` | sage — highlights, hairlines, the palette's selection |
| `#3E8E7E` | teal — links, labels, the second voice in the diagrams |
| `#123B36` | ink — text, buttons, the dark panels |

### The type

- **Anthropic Serif Web** — headlines, article text, the brand.
- **Raleway** — interface, labels, cards, navigation.
- **Anthropic Mono Variable** — kickers, dates, counts, keyboard hints.

## Keyboard and interactions

| Action | Key or gesture |
| --- | --- |
| Open search | `⌘K` or `Ctrl+K`, or `/` anywhere outside a field |
| Move through results | `↑` `↓` |
| Open the highlighted result | `↵` |
| Close search or the article | `Esc` |
| Read a post | click a card, a timeline entry, or a graph node |
| Trace a writer's links | click a node on **The Network** |

Search covers titles, decks, topics, writers, keywords, and the full prose of every article (the Markdown files are fetched and indexed when the page loads).

## Publishing at CrossLinkedJournal.github.io

The site files belong to the public repository [CrossLinkedJournal/CrossLinkedJournal.github.io](https://github.com/CrossLinkedJournal/CrossLinkedJournal.github.io), whose free address is `https://crosslinkedjournal.github.io/`.

Because GitHub serves a user site only from a repository named exactly `<username>.github.io`, the repository name follows the account name. If the account is renamed, rename the repository to match and update `origin`, `sitemap.xml` and `robots.txt`.

One-time activation in GitHub:

1. Sign in to `CrossLinkedJournal` and open [the repository's Pages settings](https://github.com/CrossLinkedJournal/CrossLinkedJournal.github.io/settings/pages).
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select branch **main** and folder **/(root)**, then **Save**.
4. Wait for the deployment to finish. The settings screen shows the live URL.

### Publishing a change

```sh
git add -A
git commit -m "Describe the change"
git push
```

GitHub Pages republishes automatically after the push. Monitor it under **Actions** or **Settings → Pages**.

## Google Search

Google may discover the site on its own; inclusion and ranking are not guaranteed. After the site is live, add the URL-prefix property `https://crosslinkedjournal.github.io/` in [Google Search Console](https://search.google.com/search-console/about), complete verification, submit `https://crosslinkedjournal.github.io/sitemap.xml` under **Sitemaps**, and use **URL Inspection → Request indexing** for the home page. Crawling takes days to weeks.

Articles now have their own addresses (`#/post/<slug>`), but the `#` fragment is not a separate page to a crawler. If individual articles need to be indexed as landing pages, the next step is real paths (one HTML file per post, or a prerender step), not a change to the content files.

## Data notes

- The formulae, mechanisms and numbers in the articles are study-guide writing. Confirm anything you plan to cite, design with, or purchase against the original papers and supplier data sheets.
- Drive media is served by Google, not by this repository. If you move, rename, or unshare a file, the ID in `posts/posts.js` or in the post's Markdown stops resolving.
