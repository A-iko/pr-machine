# Copilot Instructions for PR Machine

This repository contains a Chrome Extension designed to scrape GitHub Pull Request pages and format a message for Slack.

## Chrome Extension Architecture

- **Manifest**: `manifest.json` (V3) defines the extension with `activeTab`, `scripting`, and `storage` permissions.
- **Background Script**: `background.js` listens for the extension icon click (`chrome.action.onClicked`) and injects `content_script.js`.
- **Content Script**: `content_script.js` contains the scraping logic and handles clipboard copying.
- **Options Page**: `options.html` and `options.js` allow users to configure the list of emojis.

## Key Conventions

- **Emoji Configuration**: Users can customize emojis via the extension options (Right-click icon -> Options).
- **DOM Scraping**: Uses `document.querySelector` to find elements. Selectors are brittle and based on GitHub's CSS classes (e.g., `.markdown-title`, `.State`, `.prc-PageHeader-Navigation--uLav`). Update these if GitHub changes their UI.
- **Jira Integration**: Extracts ticket IDs (e.g., `[PROJ-123]`) from the PR title.
    -   If ID exists and is NOT `SCOUT`: Links to `https://jira.coolblue.eu/browse/`.
    -   If ID is `SCOUT` or missing: Appends `:comment:` instead of a Jira link.
- **Emoji Usage**: Randomly selects an emoji from the configured list (or default list) for the message start.
- **Output Format**: The generated message is formatted for Slack, including links and status indicators.

## Development & Testing

### Extension
1.  Open `chrome://extensions/` (or `arc://extensions/`).
2.  Enable "Developer mode".
3.  Click "Load unpacked" and select this directory (`/Users/aiko.vanwingerden/Projects/prmachine`).
4.  Go to a GitHub PR page.
5.  Click the extension icon.
6.  Verify the icon shows a green checkmark badge.
7.  Verify the text is copied to clipboard.
