document.addEventListener('DOMContentLoaded', () => {
  const selectorInput = document.getElementById('selector-input');
  const rotateButton = document.getElementById('rotate-button');

  rotateButton.addEventListener('click', () => {
    const selector = selectorInput.value;
    if (!selector) {
      return; // Do nothing if the input is empty
    }

    // Get the currently active tab
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      const tabId = tabs[0].id;

      // Execute a script in the context of the active tab
      chrome.scripting.executeScript({
        target: { tabId: tabId },
        function: rotateElements,
        args: [selector]
      });
    });
  });
});

// This function will be executed on the web page
function rotateElements(selector) {
  // Define the rotation animation as a CSS string
  const animationName = 'gemini-rotate-animation';
  const css = `
    @keyframes ${animationName} {
      from {
        transform: rotate(0deg);
      }
      to {
        transform: rotate(360deg);
      }
    }
  `;

  // Create a <style> element and add the animation rule to the page's head
  // This ensures the animation is available for use
  const style = document.createElement('style');
  if (!document.head.querySelector(`style[data-animation-name="${animationName}"]`)) {
      style.dataset.animationName = animationName;
      style.textContent = css;
      document.head.appendChild(style);
  }


  // Find all elements matching the selector
  const elements = document.querySelectorAll(selector);

  // Apply the animation to each element
  elements.forEach(element => {
    element.style.animation = `${animationName} 2s linear infinite`;
  });
}
