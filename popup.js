document.addEventListener('DOMContentLoaded', () => {
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    if (tabs.length === 0) return;
    chrome.scripting.executeScript({
      target: { tabId: tabs[0].id },
      function: toggleElementPicker,
    });
  });
  window.close();
});

function toggleElementPicker() {
  const animationName = 'gemini-rotate-animation';

  // --- Helper Functions ---
  const cleanup = () => {
    document.body.style.cursor = 'default';
    document.removeEventListener('click', clickHandler, true);
    document.removeEventListener('keydown', keydownHandler, true);
    window.isElementPickerActive = false;
    console.log('Element picker deactivated.');
  };

  const clickHandler = (event) => {
    event.preventDefault();
    event.stopPropagation();
    const targetElement = event.target;

    // Toggle animation for the clicked element
    if (targetElement.style.animation) {
      targetElement.style.animation = '';
    } else {
      targetElement.style.animation = `${animationName} 2s linear infinite`;
    }
  };

  const keydownHandler = (event) => {
    if (event.key === 'Escape') {
      cleanup();
    }
  };

  // --- Main Toggling Logic ---
  if (window.isElementPickerActive) {
    cleanup();
    return;
  }
  
  window.isElementPickerActive = true;
  console.log('Element picker activated.');

  // Inject animation styles if not already present
  const styleElementId = 'gemini-rotator-styles';
  if (!document.getElementById(styleElementId)) {
    const style = document.createElement('style');
    style.id = styleElementId;
    style.textContent = `
      @keyframes ${animationName} {
        from { transform: rotate(0deg); }
        to { transform: rotate(360deg); }
      }
    `;
    document.head.appendChild(style);
  }

  // Activate selection mode
  document.body.style.cursor = 'crosshair';
  document.addEventListener('click', clickHandler, true);
  document.addEventListener('keydown', keydownHandler, true);
}
