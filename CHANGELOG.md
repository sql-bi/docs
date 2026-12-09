# Docs0 Changelog

## 1.4.0 (2026-09-21)

- Add an optional vanilla-cookieconsent banner with the complete OKVIZ cookie catalog and a fixed cookie button
- Include Vimeo player cookies in the Necessary, Functionality, and Performance categories
- Add the OKVIZ location check and consent placeholders for Vimeo and YouTube embeds
- Maintain browser integrations directly in JavaScript, with video consent and Draper initialization in the main script
- Add `<draper size="WIDTHxHEIGHT" />` placeholders rendered by Draper, with targeting consent when the banner is enabled
- Include the Draper browser library locally and document configuration and consent behavior

## 1.3.0 (2026-08-26)

- Generate the documentation tree once in `/assets/nav.json`, then render and cache it client-side
- Preserve navigation expansion and scroll state while reducing flashing during page loads
- Add canonical, Open Graph, Twitter Card, and `TechArticle` JSON-LD metadata
- Add static `robots.txt` and sitemap generation for GitHub Pages
- Add an automatically generated visual sitemap linked from the footer
- Add local validation for metadata, machine-readable resources, navigation, internal links, anchors, media, and rate-limited external links
- Improve image alternative-text and video-description guidance

## 1.2.2 (2026-07-03)

- Fix navigation URL normalization so `index` is treated as a special segment only when it is the final page name

## 1.2.1 (2026-05-06)

- Improve responsive layout

## 1.2.0 (2026-04-13)

- Improve update dates script

## 1.1.9 (2025-12-02)

- Add Mermaid diagrams support

## 1.1.8 (2025-10-24)

- Improve search indexing robustness

## 1.1.7 (2025-04-05)

- Add `terms_url` to the footer
- Add Markdown Linter rules

## 1.1.6 (2025-02-25)

- Add ***no_date*** front-matter property
- Improve styles

## 1.1.5 (2025-02-03)

- Add image zoom feature

## 1.1.4 (2024-12-16)

- Fix loading style with no script

## 1.1.3 (2024-10-13)

- Hide redirects and unlisted pages from "Next Reading" list and search index

## 1.1.2 (2024-10-06)

- Improve PDF generation

## 1.1.1 (2024-10-04)

- Theme fixes
- Support checkboxes in markdown

## 1.1.0 (2024-10-04)

- Change icons
- Reduce search index size
- Allow site-wide pdf generation

## 1.0.9 (2024-09-24)

- Allow to generate PDFs from pages
- Fix search index with special characters

## 1.0.8 (2024-05-26)

- Improve dark mode styles

## 1.0.7 (2024-05-18)

- Fix related links
- Add badges

## 1.0.6 (2024-05-11)

- Add visible TODOs
- Add new alert note
- Update README.md

## 1.0.5 (2024-04-20)

- Add Prism for syntax highlighting

## 1.0.4 (2024-03-26)

- Remove unlisted pages from search index
- Make file modified date action manually only
- Change page-list style
- Fix page-list sorting

## 1.0.3 (2024-03-09)

- Add automatic file modified date

## 1.0.2 (2024-03-08)

- Add unlisted property

## 1.0.1 (2024-03-02)

- Make <todo> hidden

## 1.0.0 (2024-02-28)

- Initial commit
