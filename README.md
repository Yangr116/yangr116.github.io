# yangr116.github.io

Personal academic homepage at <https://yangr116.github.io>, built with plain HTML/CSS/JS and GitHub Pages (Jekyll) for the blog.

```
index.html          homepage content (plain HTML, edit directly)
style.css           shared styles for homepage and blog (light & dark themes)
script.js           theme toggle, publication filters, BibTeX drawers & copy helpers
blog/index.html     Jekyll post list
_posts/             Markdown blog posts
_layouts/post.html  post template
_config.yml         Jekyll settings
images/  files/     portrait photo and local PDFs
```

## Updating Publications

Add an `<article class="pub-item" data-category="...">` block inside `.pub-list` in `index.html`:

- `data-category="selected"` — appears in **Selected** and **All**
- `data-category="coauthor"` — appears in **All**

Venue badge variants:
- Default `.venue-badge` — conferences (ECCV, ICML, NeurIPS, CVPR, ICCV, etc.)
- `.venue-badge.venue-badge--journal` — journal articles
- `.venue-badge.venue-badge--preprint` — arXiv preprints

## Blog

Add one Markdown file per post in `_posts/`, named `YYYY-MM-DD-slug.md`:

```markdown
---
title: "Post title"
---

Body in Markdown.
```

## Preview and Deploy

Preview `index.html` locally without installing Ruby/Jekyll:

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

For full Jekyll blog preview:

```bash
brew install ruby
gem install jekyll
jekyll serve   # http://localhost:4000
```

Deploy by pushing to `master`:

```bash
git add -A && git commit -m "update homepage" && git push
```
