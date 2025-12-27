function showPolicePopup() {
  if (document.getElementById('procrastination-police-overlay')) return;

  const overlay = document.createElement('div');
  overlay.id = 'procrastination-police-overlay';
  overlay.style.position = 'fixed';
  overlay.style.top = '0';
  overlay.style.left = '0';
  overlay.style.width = '100%';
  overlay.style.height = '100%';
  overlay.style.backgroundColor = 'rgba(0, 0, 0, 0.9)';
  overlay.style.zIndex = '999999';
  overlay.style.display = 'flex';
  overlay.style.flexDirection = 'column';
  overlay.style.alignItems = 'center';
  overlay.style.justifyContent = 'center';
  overlay.style.color = 'white';
  overlay.style.fontFamily = 'sans-serif';

  overlay.innerHTML = `
    <h1 style="font-size: 3rem; margin-bottom: 2rem;">Are you learning or lying again?</h1>
    <div style="display: flex; gap: 2rem;">
      <button id="swear-work" style="padding: 1rem 2rem; font-size: 1.5rem; cursor: pointer; background: #4CAF50; color: white; border: none; border-radius: 8px;">I swear it’s work</button>
      <button id="block-me" style="padding: 1rem 2rem; font-size: 1.5rem; cursor: pointer; background: #f44336; color: white; border: none; border-radius: 8px;">Fine, block it for 30 minutes</button>
    </div>
  `;

  document.body.appendChild(overlay);

  document.getElementById('swear-work').onclick = () => {
    overlay.remove();
  };

  document.getElementById('block-me').onclick = () => {
    chrome.runtime.sendMessage({ action: "blockSite" }, (response) => {
      if (response.success) {
        window.location.href = "about:blank";
      }
    });
  };
}

// Check if we should show the popup
chrome.storage.local.get(['blockExpiry'], (result) => {
  const now = Date.now();
  if (result.blockExpiry && now < result.blockExpiry) {
    window.location.href = "about:blank";
  } else {
    showPolicePopup();
  }
});
