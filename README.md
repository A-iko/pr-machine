# PR Machine

A Chrome extension that scrapes the current GitHub Pull Request and copies a formatted summary to your clipboard, ready for posting in Slack.

## Features

- **One-Click Copy**: Click the extension icon to instantly copy the PR details.
- **Smart Formatting**: Includes PR title, diff stats, file count, and links.
- **Jira Integration**: Automatically links Jira tickets found in the title (e.g., `[PROJ-123]`).
  - Handles `SCOUT` tickets or missing IDs by appending `:comment:` instead of a link.
- **Custom Emojis**: Randomly selects an emoji for the message start. You can customize the list in Options.
- **Draft Detection**: Uses specific emojis for Draft vs. Open PRs.

## Installation

1.  Clone or download this repository.
2.  Open your browser's extensions page:
    -   Chrome: `chrome://extensions`
    -   Arc: `arc://extensions`
3.  Enable **Developer mode** (usually a toggle in the top right).
4.  Click **Load unpacked**.
5.  Select the folder containing this repository.

## Usage

1.  Navigate to any GitHub Pull Request page.
2.  Click the **PR Machine** icon in your toolbar.
3.  The icon will show a green checkmark (✓) if successful.
4.  Paste the result into Slack!

**Example Output:**
```
:rubberduck: [PROJ-123] Fix login bug (+10/-5, 2 files)
:pr: https://github.com/org/repo/pull/1
:jira2: https://jira.coolblue.eu/browse/PROJ-123
```

## Configuration

To change the list of random emojis:
1.  Right-click the extension icon.
2.  Select **Options**.
3.  Add or remove emojis (one per line) and click **Save**.
