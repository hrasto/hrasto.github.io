# Post front matter (preamble)

Posts live as Hugo **page bundles** under `content/posts/<slug>/index.md`. Each bundle may also contain image resources (e.g. `thumb-01.png`) that are rendered as thumbnails on the post listing.

## General page fields

These fields apply to all pages (posts, CV, publications, etc.).

| Field | Type | Notes |
|-------|------|-------|
| `showPrintButton` | boolean | If `true`, displays a "Print" button in the header to the left of the theme toggle. Hidden by default. |

## Required fields

| Field | Type | Notes |
|-------|------|-------|
| `title` | string | Post title. Shown on the listing and the single page. |
| `date` | date | Publication date. Shown on the listing (left column) and the single page. |
| `draft` | boolean | Set `false` to publish; `true` hides it from builds. |

## Optional fields

| Field | Type | Notes |
|-------|------|-------|
| `desc` | string | Short description shown below the title on both the listing and the single page. Uses the same muted styling as the date. |
| `external_url` | string | If set, the listing link opens this URL in a new tab (`target="_blank"`) instead of the internal post page. The post page itself still exists and renders normally. Use this for link-only posts (external papers, repos, videos, etc.). |
| `links` | array of tables | External links shown below the description (and underneath the date on the single page). Each entry has `label` (display text) and `url` (destination). Rendered as muted, underlined chips; individually clickable. |

## Example preamble

```toml
+++
title = 'Word Frequency Calibration Using External Information and Topic Models'
date = 2026-07-01
draft = false
desc = 'Hronský, R., & Keuleers, E. A. AMLaP 2026 (Presented as a poster).'
external_url = 'https://github.com/hrasto/amlap26-word-frequency-calibration'

[[links]]
label = 'Github repository'
url = 'https://github.com/hrasto/amlap26-word-frequency-calibration'

[[links]]
label = 'Paper'
url = '/amlap2026-word-frequency.pdf'
+++
```

## Layout behavior

- **Listing (`/posts/`)**: each item shows date (left, clickable), title (right, clickable). Below, indented to the title's left edge: optional thumbnail row (up to 5 × 40px images from the bundle), optional `desc`, optional `links`.
- **Single page**: title, then date, then optional `links` underneath.
- If `external_url` is set, clicking the listing row opens that URL in a new tab; otherwise it opens the internal post page.
- If `.Permalink` is empty, the title renders as bold text instead of a link (not used by current posts).
