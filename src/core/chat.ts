import { $$, isBrowser, isManaged } from './dom';

const NEAR_BOTTOM = 48;

/**
 * Keeps a scrolling chat log at the bottom while new content arrives, including streamed text,
 * but only while the reader is already at the bottom: scrolling up to read stops it. A new message
 * from the reader (`[data-from="user"]`) always scrolls to the bottom.
 * Returns a function that stops following. Shared with the React `ChatLog`.
 */
export function followChat(log: HTMLElement): () => void {
  if (!isBrowser || typeof MutationObserver === 'undefined') return () => {};
  let pinned = true;
  const atBottom = () => log.scrollHeight - log.scrollTop - log.clientHeight < NEAR_BOTTOM;
  const onScroll = () => {
    pinned = atBottom();
  };
  const observer = new MutationObserver((records) => {
    // A message the reader just sent always brings them to the bottom, wherever they were reading.
    const sent = records.some((r) => Array.from(r.addedNodes).some((n) => n instanceof Element && n.matches('.bk-message[data-from="user"]')));
    if (sent) pinned = true;
    if (pinned) log.scrollTop = log.scrollHeight;
  });
  log.addEventListener('scroll', onScroll, { passive: true });
  observer.observe(log, { childList: true, subtree: true, characterData: true });
  log.scrollTop = log.scrollHeight;
  return () => {
    observer.disconnect();
    log.removeEventListener('scroll', onScroll);
  };
}

/** Grows a textarea with its text, up to its CSS `max-height`. Browsers with `field-sizing: content` do this in CSS. */
export function autoGrow(textarea: HTMLTextAreaElement): void {
  if (!isBrowser || (typeof CSS !== 'undefined' && CSS.supports?.('field-sizing', 'content'))) return;
  textarea.style.height = 'auto';
  textarea.style.height = `${textarea.scrollHeight}px`;
}

/**
 * True when a keydown in a prompt should send it: Enter without Shift, outside an IME composition
 * (so confirming Japanese or Chinese input doesn't send half a message).
 */
export function isSendKey(event: KeyboardEvent): boolean {
  return event.key === 'Enter' && !event.shiftKey && !event.isComposing && event.keyCode !== 229;
}

/* ---------- Chat: .bk-chat log + form.bk-prompt with textarea.bk-prompt-input ---------- */
export function initChat(root: ParentNode, once: (el: Element, key: string) => boolean): void {
  for (const log of $$('.bk-chat', root)) {
    if (isManaged(log) || !once(log, 'chat')) continue;
    followChat(log);
  }
  for (const input of $$<HTMLTextAreaElement>('.bk-prompt-input', root)) {
    if (isManaged(input) || !once(input, 'prompt')) continue;
    autoGrow(input);
    input.addEventListener('input', () => autoGrow(input));
    input.addEventListener('keydown', (event) => {
      if (!isSendKey(event)) return;
      event.preventDefault();
      if (input.value.trim()) (input.form ?? input.closest('form'))?.requestSubmit();
    });
  }
}
