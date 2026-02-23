// Transcription Extractor - Content Script

let extractionButton = null;
let transcriptionPreview = null;

/**
 * Extract transcription from the page
 */
function extractTranscription() {
  const container = document.getElementById('transcript-container');

  if (!container) {
    return null;
  }

  // Find the wrapper div with the specific classes
  const wrapper = container.querySelector('.flex.flex-1.flex-col.gap-2');

  if (!wrapper) {
    return null;
  }

  // Find all paragraph blocks
  const paragraphs = wrapper.querySelectorAll('p[data-index]');

  if (!paragraphs || paragraphs.length === 0) {
    return null;
  }

  const transcription = [];

  paragraphs.forEach(p => {
    // Extract speaker name
    const speakerElement = p.querySelector('span[data-speaker="true"]');
    if (!speakerElement) return;

    const speakerNameElement = speakerElement.querySelector('.text-base-800');
    if (!speakerNameElement) return;

    const speaker = speakerNameElement.textContent.trim();

    // Extract all text spans (the actual speech)
    const textSpans = p.querySelectorAll('span[data-speaker="false"]');
    const words = [];

    textSpans.forEach(span => {
      const text = span.textContent.trim();
      if (text) {
        words.push(text);
      }
    });

    // Join words into a sentence
    const sentence = words.join(' ');

    if (speaker && sentence) {
      transcription.push({
        speaker,
        text: sentence
      });
    }
  });

  // Format as Markdown
  let markdown = '# Transcrição\n\n';

  transcription.forEach(({ speaker, text }) => {
    markdown += `**${speaker}**: ${text}\n\n`;
  });

  return {
    markdown,
    count: transcription.length
  };
}

/**
 * Copy text to clipboard
 */
async function copyToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (err) {
    console.error('Failed to copy:', err);
    return false;
  }
}

/**
 * Show notification
 */
function showNotification(message, type = 'success') {
  const notification = document.createElement('div');
  notification.className = `transcription-extractor-notification ${type}`;
  notification.textContent = message;
  document.body.appendChild(notification);

  setTimeout(() => {
    notification.classList.add('show');
  }, 10);

  setTimeout(() => {
    notification.classList.remove('show');
    setTimeout(() => {
      notification.remove();
    }, 300);
  }, 3000);
}

/**
 * Create extraction button
 */
function createExtractionButton() {
  const container = document.getElementById('transcript-container');

  if (!container) {
    return;
  }

  if (extractionButton) {
    return;
  }

  // Find the button toolbar with all specific classes
  let toolbar = null;
  const requiredClasses = ['flex', 'justify-end', 'mr-6', 'gap-s', 'my-2'];

  // Helper function to check if element has all required classes
  const hasAllClasses = (element) => {
    return requiredClasses.every(cls => element.classList.contains(cls));
  };

  // Search in the entire document for the toolbar
  const allDivs = document.querySelectorAll('div');
  for (let div of allDivs) {
    if (hasAllClasses(div)) {
      toolbar = div;
      break;
    }
  }

  // Create button wrapper and button based on whether toolbar was found
  let buttonWrapper, button;

  if (toolbar) {
    // Create button wrapper (to match the existing button structure in toolbar)
    buttonWrapper = document.createElement('div');
    buttonWrapper.className = '';
    buttonWrapper.setAttribute('data-state', 'closed');

    // Create extract button (matching tldv.io button style)
    button = document.createElement('button');
    button.setAttribute('data-size', 'sm');
    button.setAttribute('data-loading', 'false');
    button.className = 'group/button rounded-lg items-center select-none box-border flex flex-row flex-shrink-0 min-w-fit focus:outline-none focus-visible:ring transition-colors duration-200 ease-in-out whitespace-nowrap disabled:pointer-events-none data-[disabled=true]:pointer-events-none data-[loading=true]:pointer-events-none disabled:cursor-not-allowed data-[disabled=true]:cursor-not-allowed data-[loading=true]:cursor-not-allowed disabled:opacity-50 data-[disabled=true]:opacity-50 data-[loading=true]:opacity-30 font-semibold text-[12px] leading-[1.16] gap-2 h-8 px-4 py-2 border-base-300 border-0 bg-transparent hover:bg-base-200 active:bg-base-200 ring-base-200 text-base-500 has-[svg:first-child]:pl-2 has-[svg:first-child]:pr-4 has-[svg:last-child]:pl-4 has-[svg:last-child]:pr-2';
    button.innerHTML = `
      <div class="relative flex shrink-0 group-data-[size=&quot;sm&quot;]/button:w-4 group-data-[size=&quot;sm&quot;]/button:h-4 group-data-[size=&quot;md&quot;]/button:w-5 group-data-[size=&quot;md&quot;]/button:h-5 group-data-[size=&quot;lg&quot;]/button:w-6 group-data-[size=&quot;lg&quot;]/button:h-6 group-data-[size=&quot;xl&quot;]/button:w-7 group-data-[size=&quot;xl&quot;]/button:h-7">
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 24 24" role="img" class="sc-bRKDuR bCZExY text-base-500">
          <path d="M15.7273 2H4.81818C3.81818 2 3 2.81818 3 3.81818V16.5455H4.81818V3.81818H15.7273V2ZM18.4545 5.63636H8.45455C7.45455 5.63636 6.63636 6.45455 6.63636 7.45455V20.1818C6.63636 21.1818 7.45455 22 8.45455 22H18.4545C19.4545 22 20.2727 21.1818 20.2727 20.1818V7.45455C20.2727 6.45455 19.4545 5.63636 18.4545 5.63636ZM18.4545 20.1818H8.45455V7.45455H18.4545V20.1818Z"/>
        </svg>
      </div>
      <span>Copiar Transcrição</span>
    `;
  } else {
    // Floating button fallback
    buttonWrapper = document.createElement('div');
    buttonWrapper.className = 'transcription-extractor-floating';

    button = document.createElement('button');
    button.className = 'transcription-extractor-floating-button';
    button.innerHTML = `
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
        <path d="M15.7273 2H4.81818C3.81818 2 3 2.81818 3 3.81818V16.5455H4.81818V3.81818H15.7273V2ZM18.4545 5.63636H8.45455C7.45455 5.63636 6.63636 6.45455 6.63636 7.45455V20.1818C6.63636 21.1818 7.45455 22 8.45455 22H18.4545C19.4545 22 20.2727 21.1818 20.2727 20.1818V7.45455C20.2727 6.45455 19.4545 5.63636 18.4545 5.63636ZM18.4545 20.1818H8.45455V7.45455H18.4545V20.1818Z"/>
      </svg>
      <span>Copiar</span>
    `;
  }

  button.addEventListener('click', async () => {
    button.disabled = true;
    button.textContent = 'Extraindo...';

    const result = extractTranscription();

    if (!result) {
      showNotification('Erro ao extrair transcrição', 'error');
      button.disabled = false;
      button.innerHTML = `
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M13.5 2H6.5C5.67 2 5 2.67 5 3.5V10.5C5 11.33 5.67 12 6.5 12H13.5C14.33 12 15 11.33 15 10.5V3.5C15 2.67 14.33 2 13.5 2ZM13.5 10.5H6.5V3.5H13.5V10.5ZM2.5 5H4V6.5H2.5V13.5H9.5V12H11V13.5C11 14.33 10.33 15 9.5 15H2.5C1.67 15 1 14.33 1 13.5V6.5C1 5.67 1.67 5 2.5 5Z" fill="currentColor"/>
        </svg>
        Copiar Transcrição
      `;
      return;
    }

    const success = await copyToClipboard(result.markdown);

    if (success) {
      showNotification(`✅ ${result.count} falas copiadas!`, 'success');
      button.innerHTML = `
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M6.5 11.5L3 8L4.41 6.59L6.5 8.67L11.59 3.58L13 5L6.5 11.5Z" fill="currentColor"/>
        </svg>
        Copiado!
      `;

      setTimeout(() => {
        button.disabled = false;
        button.innerHTML = `
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M13.5 2H6.5C5.67 2 5 2.67 5 3.5V10.5C5 11.33 5.67 12 6.5 12H13.5C14.33 12 15 11.33 15 10.5V3.5C15 2.67 14.33 2 13.5 2ZM13.5 10.5H6.5V3.5H13.5V10.5ZM2.5 5H4V6.5H2.5V13.5H9.5V12H11V13.5C11 14.33 10.33 15 9.5 15H2.5C1.67 15 1 14.33 1 13.5V6.5C1 5.67 1.67 5 2.5 5Z" fill="currentColor"/>
          </svg>
          Copiar Transcrição
        `;
      }, 2000);
    } else {
      showNotification('Erro ao copiar para área de transferência', 'error');
      button.disabled = false;
      button.innerHTML = `
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M13.5 2H6.5C5.67 2 5 2.67 5 3.5V10.5C5 11.33 5.67 12 6.5 12H13.5C14.33 12 15 11.33 15 10.5V3.5C15 2.67 14.33 2 13.5 2ZM13.5 10.5H6.5V3.5H13.5V10.5ZM2.5 5H4V6.5H2.5V13.5H9.5V12H11V13.5C11 14.33 10.33 15 9.5 15H2.5C1.67 15 1 14.33 1 13.5V6.5C1 5.67 1.67 5 2.5 5Z" fill="currentColor"/>
        </svg>
        Copiar Transcrição
      `;
    }
  });

  buttonWrapper.appendChild(button);

  // Insert button into the toolbar if found, otherwise use fallback
  if (toolbar) {
    // Insert at the beginning of the toolbar
    toolbar.insertBefore(buttonWrapper, toolbar.firstChild);
  } else {
    // Fallback: insert before transcript container
    if (container.parentNode) {
      container.parentNode.insertBefore(buttonWrapper, container);
    }
  }

  extractionButton = button;
}

/**
 * Initialize the extension
 */
function init() {
  // Wait for the transcript container to appear
  const observer = new MutationObserver((mutations, obs) => {
    const container = document.getElementById('transcript-container');

    if (container && !extractionButton) {
      createExtractionButton();
    }
  });

  observer.observe(document.body, {
    childList: true,
    subtree: true
  });

  // Try to create button immediately if container already exists
  const existingContainer = document.getElementById('transcript-container');
  if (existingContainer) {
    createExtractionButton();
  }
}

// Start when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
