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
    /** Who wrote it: `user` (the reader) on the right in a bubble, `other` (another person) on the left in a bubble, `assistant` on the left as plain text. */
    from: 'user' | 'other' | 'assistant';
    /** Follows a message from the same sender: hides the avatar and name and sits closer to the one before. */
    continued?: boolean;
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
    /** Delivery state of a sent message, shown after the time as ticks with a text label for screen readers. */
    status?: MessageStatus;
}
export type MessageStatus = 'sending' | 'sent' | 'delivered' | 'read' | 'failed';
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
export interface MessageQuoteProps extends React.BlockquoteHTMLAttributes<HTMLQuoteElement> {
    /** Who wrote the quoted message. */
    name: React.ReactNode;
    /** Link to the quoted message, e.g. `#message-42`, so it can be jumped to. */
    href?: string;
}
/** The message being replied to, shown at the top of a reply. Children are a short excerpt. */
export declare const MessageQuote: React.ForwardRefExoticComponent<MessageQuoteProps & React.RefAttributes<HTMLQuoteElement>>;
/** A line with a label across the log, for dates such as "Today". */
export declare const ChatDivider: React.ForwardRefExoticComponent<React.HTMLAttributes<HTMLDivElement> & React.RefAttributes<HTMLDivElement>>;
/** A centred note about the conversation itself, such as "Mira joined the trip". */
export declare const ChatNotice: React.ForwardRefExoticComponent<React.HTMLAttributes<HTMLParagraphElement> & React.RefAttributes<HTMLParagraphElement>>;
export interface MessageFileProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
    /** File name, e.g. "itinerary.pdf". */
    name: string;
    /** Where the file is. Also the download link. */
    href: string;
    /** Size as shown, e.g. "240 KB". */
    size?: string;
    /** Short type in the icon, e.g. "PDF". Default: the file extension. */
    kind?: string;
}
/** A file in a message, as a download link with its type, name and size. */
export declare const MessageFile: React.ForwardRefExoticComponent<MessageFileProps & React.RefAttributes<HTMLAnchorElement>>;
export interface MessageLocationProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
    /** Name of the place. */
    name: string;
    /** Address or area under the name. */
    address?: string;
    /** Link to the place on a map service of your choice. */
    href: string;
}
/** A place in a message, as a card linking to a map. No map is embedded, so nothing loads from a map service until the link is opened. */
export declare const MessageLocation: React.ForwardRefExoticComponent<MessageLocationProps & React.RefAttributes<HTMLAnchorElement>>;
export interface ConversationListProps extends React.HTMLAttributes<HTMLUListElement> {
    /** Accessible name, e.g. "Conversations". */
    label: string;
}
/** A list of conversations to choose from, usually beside the chat. */
export declare const ConversationList: React.ForwardRefExoticComponent<ConversationListProps & React.RefAttributes<HTMLUListElement>>;
export interface ConversationItemProps extends Omit<React.HTMLAttributes<HTMLElement>, 'title'> {
    /** Who or what the conversation is with. */
    name: React.ReactNode;
    /** Picture before the name, e.g. an `Avatar`. */
    avatar?: React.ReactNode;
    /** The last message, shortened to one line. */
    preview?: React.ReactNode;
    /** When the last message arrived, as shown. */
    time?: React.ReactNode;
    /** Number of unread messages. 0 or missing shows no badge. */
    unread?: number;
    /** The conversation currently open: sets `aria-current="page"`. */
    active?: boolean;
    /** Renders a link to this conversation. Without it the item is a button. */
    href?: string;
    /** Read after the unread count, e.g. "unread messages". */
    unreadLabel?: string;
}
/** One conversation in a `ConversationList`: a link (with `href`) or a button. */
export declare const ConversationItem: React.ForwardRefExoticComponent<ConversationItemProps & React.RefAttributes<HTMLElement>>;
/** A card that holds a chat: a `ChatHeader`, the `ChatLog` (which fills the space) and a `PromptInput`. Give it a height. */
export declare const ChatWindow: React.ForwardRefExoticComponent<React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>>;
export interface ChatHeaderProps extends Omit<React.HTMLAttributes<HTMLElement>, 'title'> {
    /** Who or what the chat is with. Rendered as a heading. */
    title: React.ReactNode;
    /** A line under the title, e.g. "Online" or "4 people". */
    subtitle?: React.ReactNode;
    /** Picture before the title, e.g. an `Avatar` with a status dot. */
    avatar?: React.ReactNode;
    /** Buttons at the end, e.g. call or more. */
    actions?: React.ReactNode;
}
/** The top of a `ChatWindow`: who the chat is with, and actions. */
export declare const ChatHeader: React.ForwardRefExoticComponent<ChatHeaderProps & React.RefAttributes<HTMLElement>>;
