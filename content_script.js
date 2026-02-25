(function() {
  function getTitle() {
    const titleEl = document.querySelector(".markdown-title");
    if (!titleEl) return ["Unknown Title", ""];
    const title = titleEl.innerText;
    const match = title.match(/\[(.*?)\]/);
    const jiraTicketId = match ? match[1] : "";
    return [title, jiraTicketId];
  }

  function getEmoji(customEmojis) {
    const defaultEmojis = [
      ":cb-package:",
      ":meow_box:",
      ":ship:",
      ":dancing-ducky:",
      ":rubberduck2:",
      ":duck-walk:",
      ":package:",
      ":cool-waddle:",
      ":rubberduck:",
      ":1up:",
      ":pepe-mtg:",
      ":peepo-cowboy:",
    ];
    
    const emojis = (customEmojis && customEmojis.length > 0) ? customEmojis : defaultEmojis;
    const chosenEmojiIndex = Math.floor(Math.random() * emojis.length);
    return emojis[chosenEmojiIndex];
  }

  function getDraftState() {
    const stateElement = document.querySelector(".State");
    if (stateElement) {
      return stateElement.innerText.trim().toLocaleUpperCase() === "DRAFT";
    }
    return false;
  }

  function getDiffLines() {
    const diffStat = document.querySelector(".prc-PageHeader-Navigation--uLav");
    if (diffStat) {
      const addedLines = diffStat.querySelector(".fgColor-success")?.innerText.trim() || "0";
      const removedLines = diffStat.querySelector(".fgColor-danger")?.innerText.trim() || "0";
      const filesChanged = document.querySelector(".prc-CounterLabel-CounterLabel-X-kRU")?.innerText.trim() || "0";
      return [addedLines, removedLines, filesChanged];
    } else {
      console.warn("Element with ID 'diffstat' not found. Returning default values.");
      return ["0", "0", "0"];
    }
  }

  function getJiraLink(jiraTicketId) {
    return `https://jira.coolblue.eu/browse/${jiraTicketId}`;
  }

  function buildText(title, emojiBegin, emojiEnd, githubLink, jiraTicketId) {
    const isDraft = getDraftState();
    const isScout = jiraTicketId.includes("SCOUT");
    const prEmoji = isDraft ? ":draft_pull_request:" : ":pr:";
    const [addedLines, removedLines, filesChanged] = getDiffLines();

    let lastLine = "";
    if (isScout || !jiraTicketId) {
        lastLine = ":comment:";
    } else {
        lastLine = `:jira2: ${getJiraLink(jiraTicketId)}`;
    }

    // Using actual newlines in template literal for better readability and safety
    const text = `${emojiBegin} ${title} (${addedLines}/${removedLines}, ${filesChanged} files)
${prEmoji} ${githubLink}
${lastLine}`.trim();
    return text;
  }

  try {
    // Fetch options first
    chrome.storage.sync.get({
        emojis: []
    }, (items) => {
        const [title, jiraTicketId] = getTitle();
        // Use stored emojis if available, otherwise default list inside getEmoji
        const emojiBegin = getEmoji(items.emojis);
        const emojiEnd = getEmoji(items.emojis);
        
        const text = buildText(title, emojiBegin, emojiEnd, window.location.href, jiraTicketId);
        
        // Copy to clipboard
        const copyToClipboard = async (str) => {
            try {
                await navigator.clipboard.writeText(str);
                return true;
            } catch (err) {
                console.error('Clipboard API failed', err);
                return false;
            }
        };
        
        // Fallback copy
        const fallbackCopy = (str) => {
            const textArea = document.createElement("textarea");
            textArea.value = str;
            textArea.style.position = "fixed"; // Avoid scrolling to bottom
            document.body.appendChild(textArea);
            textArea.focus();
            textArea.select();
            let success = false;
            try {
                success = document.execCommand('copy');
            } catch (err) {
                console.error('Fallback copy failed', err);
            }
            document.body.removeChild(textArea);
            return success;
        };

        // Execute copy
        copyToClipboard(text).then(success => {
            if (!success) {
                success = fallbackCopy(text);
            }
            
            if (success) {
                // Send message to background script to update icon
                chrome.runtime.sendMessage({ action: "updateIcon", status: "success" });
            } else {
                 chrome.runtime.sendMessage({ action: "updateIcon", status: "error" });
                 prompt("Auto-copy failed. Please copy manually:", text);
            }
        });
    });

  } catch (e) {
    console.error("PR Machine Error:", e);
    alert("Error running PR Machine script: " + e.message);
  }
})();
