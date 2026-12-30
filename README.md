# JDM Swiss Group — Complete Website Source

This package contains the currently published website reorganized into editable HTML, CSS, and JavaScript files, with local image and video assets.

## Pages

- Index.html is the homepage and main entry point. Brand areas and group sections are part of this page.
- editorial.html is the separate editorial page included in the current export.

## Folder layout

Index.html
editorial.html
assets/css/       page stylesheets
assets/js/        page behavior, responsive images, and local media loading
assets/icons/     shared SVG icon sprite
assets/images/    source images and responsive variants
assets/videos/    local MP4 files
assets/data/      image sizing manifest

## Preview

From this folder, run a local static server:

    python3 -m http.server 8080

Open http://localhost:8080/Index.html. Opening the HTML directly as a file:// URL can block local fetches used by the lazy-loaded gallery and videos.

## Deployment notes

Deploy the folder as a static site, preserving all relative paths and capitalization. Index.html is deliberately capitalized as requested; configure the host to use it as the default document, or rename it to index.html if the hosting platform requires lowercase. The site uses local image/video files and does not require a backend or database. Google Fonts and Lucide icons are still loaded from their existing external services.

Responsive image candidates are generated at up to 480, 960, 1600, and 2400 pixels wide for formats supported by the local image tools. AVIF source images are preserved in their original optimized format; this environment did not have an AVIF resize encoder, so those files currently have one size candidate.

This source was reconstructed from the published static export (Sites version 38, commit a7fb89dd7fedf1e086d7de6786b1b76ca0d3a053). It includes the complete deployed pages and media, not the original design-system project or private development history.
