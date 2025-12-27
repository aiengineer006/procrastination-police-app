chrome.commands.onCommand.addListener((command) => {
  if (command === "open-management") {
    // Open the management web app
    // We'll use the public URL of the Next.js app once we have it.
    // For now, we'll use a placeholder or localhost:3000
    chrome.storage.local.get(['managementUrl'], (result) => {
      const url = result.managementUrl || 'https://soft-bottles-join.lindy.site';
      chrome.tabs.create({ url: url });
    });
  }
});

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "blockSite") {
    const duration = 30 * 60 * 1000; // 30 minutes
    const expiry = Date.now() + duration;
    chrome.storage.local.set({ blockExpiry: expiry }, () => {
      sendResponse({ success: true });
    });
    return true;
  }
});
