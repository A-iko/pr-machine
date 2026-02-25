chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "updateIcon") {
    if (request.status === "success") {
        chrome.action.setBadgeText({ text: "✓", tabId: sender.tab.id });
        chrome.action.setBadgeBackgroundColor({ color: "#4caf50", tabId: sender.tab.id });
        
        // Clear the badge after 2 seconds
        setTimeout(() => {
            // Check if tab still exists before clearing
            chrome.tabs.get(sender.tab.id, () => {
                if (chrome.runtime.lastError) return;
                chrome.action.setBadgeText({ text: "", tabId: sender.tab.id });
            });
        }, 2000);
    } else {
        chrome.action.setBadgeText({ text: "!", tabId: sender.tab.id });
        chrome.action.setBadgeBackgroundColor({ color: "#f44336", tabId: sender.tab.id });
    }
  }
});

chrome.action.onClicked.addListener((tab) => {
  if (!tab.id) return;

  chrome.scripting.executeScript({
    target: { tabId: tab.id },
    files: ['content_script.js']
  });
});
