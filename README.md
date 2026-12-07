# hazuki

A quiet little corner of the internet, full of floating kaomoji.

**Website:** https://hazuki.uk/

This is a standalone static site for GitHub Pages. No packages, framework, build step, external fonts, analytics, or backend are required.

- `index.html`: page and metadata
- `style.css`: responsive paper-like design
- `script.js`: floating kaomoji, click-to-smile, shuffle, and pause controls
- `favicon.svg`: original flower icon
- `CNAME`: custom domain
- `.nojekyll`: publish files without Jekyll processing

Publish the root of the `main` branch with GitHub Pages. The repository and domain are independent of the existing blog.

For a local preview, run `python3 -m http.server 8000` from this directory and open `http://localhost:8000`.

Animations pause while the tab is hidden, and start paused when the visitor prefers reduced motion. Decorative particles are hidden from screen readers, and both controls can be operated with a keyboard. All animation content is local and ephemeral; no input is sent to a server.
