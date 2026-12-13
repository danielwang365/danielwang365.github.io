# Publishing

Add a Markdown file such as `writing/first-note.md` or `creative/field-sketches.md` here.
Use a lowercase filename with hyphens. It becomes the last part of the URL.

```md
---
title: Field sketches
date: 2026-12-13
summary: A few drawings from a walk.
draft: true
---

Write the entry here.
```

Remove `draft: true` to include the entry in the next build. Draft files committed
to a public repository are still public on GitHub. Each section appears on the
homepage with its first published entry. Newer dates appear first.

For images, put the file under `public/images/` and use
`![Description of the image](/images/sketch.jpg)`. Run `npm run dev` to preview.
