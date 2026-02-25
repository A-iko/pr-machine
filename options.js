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

function saveOptions() {
  const emojiText = document.getElementById('emojis').value;
  // Filter empty lines
  const emojis = emojiText.split('\n').map(e => e.trim()).filter(e => e);
  
  chrome.storage.sync.set({
    emojis: emojis
  }, () => {
    const status = document.getElementById('status');
    status.textContent = 'Options saved.';
    setTimeout(() => {
      status.textContent = '';
    }, 1500);
  });
}

function restoreOptions() {
  chrome.storage.sync.get({
    emojis: defaultEmojis
  }, (items) => {
    document.getElementById('emojis').value = items.emojis.join('\n');
  });
}

document.addEventListener('DOMContentLoaded', restoreOptions);
document.getElementById('save').addEventListener('click', saveOptions);
