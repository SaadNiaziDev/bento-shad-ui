/**
 * Keeps a scrolling chat log at the bottom while new content arrives, including streamed text,
 * but only while the reader is already at the bottom: scrolling up to read stops it. A new message
 * from the reader (`[data-from="user"]`) always scrolls to the bottom.
 * Returns a function that stops following. Shared with the React `ChatLog`.
 */
export declare function followChat(log: HTMLElement): () => void;
/** Grows a textarea with its text, up to its CSS `max-height`. Browsers with `field-sizing: content` do this in CSS. */
export declare function autoGrow(textarea: HTMLTextAreaElement): void;
/**
 * True when a keydown in a prompt should send it: Enter without Shift, outside an IME composition
 * (so confirming Japanese or Chinese input doesn't send half a message).
 */
export declare function isSendKey(event: KeyboardEvent): boolean;
export declare function initChat(root: ParentNode, once: (el: Element, key: string) => boolean): void;
