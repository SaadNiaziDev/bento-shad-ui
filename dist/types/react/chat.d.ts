import * as React from 'react';
export interface ChatLogProps extends React.HTMLAttributes<HTMLDivElement> {
    /** Accessible name of the conversation, e.g. "Conversation with Pip". */
    label: string;
}
/**
 * A scrolling list of messages. New and streamed content keeps it at the bottom while the reader
 * is there; scrolling up to read leaves them in place. `role="log"` lets screen readers hear new messages.
 */
export declare const ChatLog: React.ForwardRefExoticComponent<ChatLogProps & React.RefAttributes<HTMLDivElement>>;
export interface MessageProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
    /** Who wrote it. User messages sit on the right in a bubble; assistant messages are plain text. */
    from: 'user' | 'assistant';
    /** Name above the message. Screen readers also hear it before the text. */
    name?: React.ReactNode;
    /** Picture beside the message, e.g. an `Avatar` or a `PencilCharacter`. */
    avatar?: React.ReactNode;
    /** When it was sent, as shown. */
    time?: React.ReactNode;
    /** Buttons under the message, such as copy or retry. */
    actions?: React.ReactNode;
    /** The text is still arriving: shows a pulsing dot and sets `aria-busy`. */
    streaming?: boolean;
}
/** One message in a `ChatLog`. Children are the content: plain text (line breaks kept), or paragraphs, lists and code. */
export declare const Message: React.ForwardRefExoticComponent<MessageProps & React.RefAttributes<HTMLDivElement>>;
export interface TypingIndicatorProps extends React.HTMLAttributes<HTMLSpanElement> {
    /** Read by screen readers. Default "Typing". */
    label?: string;
}
/** Three dots while a reply is being written. Announced once through `role="status"`. */
export declare const TypingIndicator: React.ForwardRefExoticComponent<TypingIndicatorProps & React.RefAttributes<HTMLSpanElement>>;
export interface PromptInputProps extends Omit<React.FormHTMLAttributes<HTMLFormElement>, 'onSubmit' | 'defaultValue'> {
    /** Text in the field. Controlled: pair with `onValueChange`. */
    value?: string;
    /** Initial text when uncontrolled. */
    defaultValue?: string;
    /** Called as the text changes. */
    onValueChange?: (value: string) => void;
    /** Called with the trimmed text when it is sent with Enter or the send button. Uncontrolled fields are then cleared. */
    onSubmit: (text: string) => void;
    /** Accessible name of the field. Default "Message". */
    label?: string;
    /** Shown while the field is empty. */
    placeholder?: string;
    /** A reply is being written: the send button becomes a stop button. */
    loading?: boolean;
    /** Called by the stop button while `loading`. */
    onStop?: () => void;
    /** Disables the field and buttons. */
    disabled?: boolean;
    /** Shown above the field, e.g. attached files as chips. */
    attachments?: React.ReactNode;
    /** Buttons at the start of the footer, e.g. attach. */
    actions?: React.ReactNode;
    /** Name of the send button. Default "Send". */
    sendLabel?: string;
    /** Name of the stop button. Default "Stop". */
    stopLabel?: string;
}
/**
 * A message box: Enter sends, Shift+Enter adds a line, and the field grows with the text.
 * It is a `<form>`, so it also works with your own submit handling. The ref points at the textarea.
 */
export declare const PromptInput: React.ForwardRefExoticComponent<PromptInputProps & React.RefAttributes<HTMLTextAreaElement>>;
