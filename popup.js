document.addEventListener('DOMContentLoaded', () => {
  // Get the currently active tab
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    if (tabs.length === 0) {
      return;
    }
    const tabId = tabs[0].id;

    // Execute the element picker script in the context of the active tab
    chrome.scripting.executeScript({
      target: { tabId: tabId },
      function: activateElementPicker,
    });
  });

  // Close the popup window automatically
  window.close();
});

// This function will be executed on the web page
function activateElementPicker() {
  
  // Prevent the picker from being activated multiple times
  if (window.isElementPickerActive) {
    return;
  }
  window.isElementPickerActive = true;

  // Change cursor to indicate selection mode
  document.body.style.cursor = 'crosshair';

  const clickListener = (event) => {
    // Stop the click from performing its default action (e.g., following a link)
    event.preventDefault();
    event.stopPropagation();

    const targetElement = event.target;

    // --- Animation Logic ---
    const animationName = 'gemini-rotate-animation';
    const css = `
      @keyframes ${animationName} {
        from { transform: rotate(0deg); }
        to { transform: rotate(360deg); }
      }
    `;

    // Inject the animation keyframes if they don't already exist
    const styleElementId = 'gemini-rotator-styles';
    if (!document.getElementById(styleElementId)) {
      const style = document.createElement('style');
      style.id = styleElementId;
      style.textContent = css;
      document.head.appendChild(style);
    }
    
    // Apply the animation to the clicked element
    targetElement.style.animation = `${animationName} 2s linear infinite`;
    // --- End Animation Logic ---

    // --- Cleanup ---
    document.body.style.cursor = 'default';
    document.removeEventListener('click', clickListener, true); // Use capture phase
    window.isElementPickerActive = false;
  };

  // Add the click listener in the "capture" phase to ensure it runs before other listeners
  document.addEventListener('click', clickListener, true);
}