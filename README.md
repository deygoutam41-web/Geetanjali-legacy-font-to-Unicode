# Geetanjali Legacy Font ↔ Unicode Converter

A lightweight browser-based Assamese text converter. It runs locally in the browser; it does not upload input text to a server.

## Features

- Unicode → Geetanjali legacy text conversion
- Geetanjali legacy text → Unicode conversion
- Editable character mapping table
- Import/export mapping as JSON
- Copy output and download as a UTF-8 text file
- Legacy font preview (requires the matching font to be installed)
- Mapping saved in browser local storage

## Important accuracy note

There is no mapping included by default. Legacy font encodings can vary across font releases, keyboard layouts, and typing tools. Add or import a mapping verified against the exact Geetanjali font/version you use. Do not rely on a generic mapping for official or production documents without testing.

### Mapping JSON format

Use a JSON object where each key is a Unicode sequence and each value is its corresponding legacy-font sequence:

```json
{
  "অ": "a",
  "আ": "b",
  "কা": "k"
}
```

The values above are format examples only, not verified Geetanjali mappings.

## Run locally

Open `index.html` in a modern browser. For clipboard permissions, it may work best when hosted over HTTPS (for example, GitHub Pages).

## Publish with GitHub Pages

1. Open the repository's **Settings**.
2. Select **Pages** in the left sidebar.
3. Under **Build and deployment**, select **Deploy from a branch**.
4. Choose branch **main** and folder **/(root)**, then save.
5. Wait for GitHub Pages to publish the site. The published URL will appear in the Pages section.

## License

No license has been specified. Add a LICENSE file if you intend to grant reuse permissions.
