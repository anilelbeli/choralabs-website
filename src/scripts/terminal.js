/**
 * Terminal typewriter animation — runs once on page load, no loop.
 */
export function initTerminal() {
  const terminalBody = document.getElementById('terminal-body');
  if (!terminalBody) return;

  const userPrompt = "> What's our best performing channel this month?";
  const llmResponse =
    "Based on 47,832 conversions analyzed across Google Ads, Meta, and programmatic — Branded Search delivered 3.2x lower CPA this month, with an anomaly detected in Display spend (+34% cost, -12% CVR). Recommend reallocating €8,400 to Branded Search immediately.";

  const badge = document.getElementById('irgatos-badge');

  // Clear terminal
  terminalBody.innerHTML = '';

  // Create user line
  const userLine = document.createElement('p');
  userLine.className = 'terminal-user-line';
  userLine.style.cssText = 'margin: 0; color: #FAFAFA; font-family: "Geist Mono", "Courier New", monospace; font-size: 0.82rem; line-height: 1.6; white-space: pre-wrap; word-break: break-word;';
  terminalBody.appendChild(userLine);

  // Cursor element
  const cursor = document.createElement('span');
  cursor.style.cssText = 'display: inline-block; width: 8px; height: 1em; background: #E8622A; vertical-align: text-bottom; margin-left: 1px; animation: blink 0.8s step-end infinite;';
  userLine.appendChild(cursor);

  // Inject blink keyframes once
  if (!document.getElementById('blink-style')) {
    const style = document.createElement('style');
    style.id = 'blink-style';
    style.textContent = '@keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }';
    document.head.appendChild(style);
  }

  let charIndex = 0;

  function typeUser() {
    if (charIndex < userPrompt.length) {
      // Insert text before cursor
      const text = document.createTextNode(userPrompt[charIndex]);
      userLine.insertBefore(text, cursor);
      charIndex++;
      setTimeout(typeUser, 40);
    } else {
      // Done typing user prompt — pause 800ms, then blink 600ms, then stream response
      cursor.style.animation = 'none';
      cursor.style.opacity = '1';
      setTimeout(() => {
        cursor.style.animation = 'blink 0.8s step-end infinite';
        setTimeout(() => {
          cursor.style.animation = 'none';
          cursor.style.opacity = '0';
          startLLMStream();
        }, 600);
      }, 800);
    }
  }

  function startLLMStream() {
    // Create response container
    const responseLine = document.createElement('p');
    responseLine.style.cssText = 'margin: 12px 0 0; color: #A8A8A8; font-family: "Geist Mono", "Courier New", monospace; font-size: 0.82rem; line-height: 1.7; white-space: pre-wrap; word-break: break-word;';
    terminalBody.appendChild(responseLine);

    // Response cursor
    const resCursor = document.createElement('span');
    resCursor.style.cssText = 'display: inline-block; width: 8px; height: 1em; background: #E8622A; vertical-align: text-bottom; margin-left: 1px; opacity: 1;';
    responseLine.appendChild(resCursor);

    let rIndex = 0;

    function streamChar() {
      if (rIndex < llmResponse.length) {
        const text = document.createTextNode(llmResponse[rIndex]);
        responseLine.insertBefore(text, resCursor);
        rIndex++;
        // Auto-scroll terminal
        const terminalEl = document.getElementById('terminal-window');
        if (terminalEl) terminalEl.scrollTop = terminalEl.scrollHeight;
        setTimeout(streamChar, 18);
      } else {
        // Done — remove cursor, show badge
        resCursor.remove();
        setTimeout(() => {
          if (badge) {
            badge.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            badge.style.opacity = '1';
            badge.style.transform = 'translateY(0)';
          }
        }, 400);
      }
    }

    streamChar();
  }

  // Small delay before starting
  setTimeout(typeUser, 600);
}
