# Knowledge Portal

A personal knowledge portal with three sections:

- Information Technology
- Philosophy / Western esoteric tradition
- Magic: The Gathering

The site is intentionally plain HTML, CSS, and JavaScript. There is no build step.

## Run locally

Open `index.html` in a browser, or serve the folder with any static file server:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Publish with GitHub Pages

1. Create a GitHub repository and push these files to its `main` branch.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select `main` and `/ (root)`, then save.
5. GitHub will show the published URL after deployment finishes.

## Project structure

```text
.
├── index.html
├── assets/
│   ├── css/
│   │   └── styles.css
│   └── js/
│       └── main.js
├── .nojekyll
└── README.md
```

`.nojekyll` tells GitHub Pages to publish the files as-is rather than processing the site with Jekyll.
