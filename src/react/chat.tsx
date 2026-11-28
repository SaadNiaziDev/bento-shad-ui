import * as React from 'react';
import { autoGrow, followChat, isSendKey } from '../core';
import { composeRefs, cx, flag, useControllableState } from './utils';

/* ---------------------------------------------------------------- Chat log */

export interface ChatLogProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Accessible name of the conversation, e.g. "Conversation with Pip". */
  label: string;
}

/**
 * A scrolling list of messages. New and streamed content keeps it at the bottom while the reader
 * is there; scrolling up to read leaves them in place. `role="log"` lets screen readers hear new messages.
 */
export const ChatLog = React.forwardRef<HTMLDivElement, ChatLogProps>(function ChatLog({ label, className, ...props }, ref) {
  const own = React.useRef<HTMLDivElement>(null);
  React.useEffect(() => (own.current ? followChat(own.current) : undefined), []);
  return <div ref={composeRefs(own, ref)} role="log" aria-label={label} className={cx('bk-chat', className)} data-bk-react="" {...props} />;
});

/* ---------------------------------------------------------------- Message */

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

const STATUS_LABEL: Record<MessageStatus, string> = { sending: 'Sending', sent: 'Sent', delivered: 'Delivered', read: 'Read', failed: 'Not sent' };

/** One message in a `ChatLog`. Children are the content: plain text (line breaks kept), or paragraphs, lists and code. */
export const Message = React.forwardRef<HTMLDivElement, MessageProps>(function Message(
  { from, name, avatar, time, actions, streaming, status, continued, className, children, ...props },
  ref,
) {
  return (
    <div ref={ref} className={cx('bk-message', className)} data-from={from} data-continued={flag(continued)} data-streaming={flag(streaming)} aria-busy={streaming || undefined} {...props}>
      {avatar ? <span className="bk-message-avatar">{avatar}</span> : null}
      <div className="bk-message-body">
        {name || time || status ? (
          <div className="bk-message-meta">
            {name ? <span className="bk-message-name">{name}</span> : null}
            {time ? <span>{time}</span> : null}
            {status ? (
              <span className="bk-message-status" data-status={status}>
                <span className="bk-sr-only">{STATUS_LABEL[status]}</span>
              </span>
            ) : null}
          </div>
        ) : null}
        <div className="bk-message-content">
          {/* Plain text keeps its line breaks; elements (paragraphs, lists, code) are left as they are. */}
          {typeof children === 'string' ? <p className="bk-message-text">{children}</p> : children}
        </div>
        {actions ? <div className="bk-message-actions">{actions}</div> : null}
      </div>
    </div>
  );
});

/* ---------------------------------------------------------------- Typing indicator */

export interface TypingIndicatorProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Read by screen readers. Default "Typing". */
  label?: string;
}

/** Three dots while a reply is being written. Announced once through `role="status"`. */
export const TypingIndicator = React.forwardRef<HTMLSpanElement, TypingIndicatorProps>(function TypingIndicator(
  { label = 'Typing', className, ...props },
  ref,
) {
  return (
    <span ref={ref} role="status" className={cx('bk-typing', className)} {...props}>
      <span aria-hidden="true" />
      <span aria-hidden="true" />
      <span aria-hidden="true" />
      <span className="bk-sr-only">{label}</span>
    </span>
  );
});

/* ---------------------------------------------------------------- Prompt input */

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

function ArrowUp() {
  return (
    <svg className="bk-icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 19V5M5 12l7-7 7 7" />
    </svg>
  );
}

/**
 * A message box: Enter sends, Shift+Enter adds a line, and the field grows with the text.
 * It is a `<form>`, so it also works with your own submit handling. The ref points at the textarea.
 */
export const PromptInput = React.forwardRef<HTMLTextAreaElement, PromptInputProps>(function PromptInput(
  {
    value,
    defaultValue = '',
    onValueChange,
    onSubmit,
    label = 'Message',
    placeholder,
    loading,
    onStop,
    disabled,
    attachments,
    actions,
    sendLabel = 'Send',
    stopLabel = 'Stop',
    className,
    ...props
  },
  ref,
) {
  const [text, setText] = useControllableState<string>(value, defaultValue, onValueChange);
  const own = React.useRef<HTMLTextAreaElement>(null);
  React.useEffect(() => {
    if (own.current) autoGrow(own.current);
  }, [text]);

  const send = () => {
    const trimmed = text.trim();
    if (!trimmed || loading || disabled) return;
    onSubmit(trimmed);
    if (value === undefined) setText('');
  };

  return (
    <form
      className={cx('bk-prompt', className)}
      data-bk-react=""
      onSubmit={(e) => {
        e.preventDefault();
        send();
      }}
      {...props}
    >
      {attachments ? <div className="bk-prompt-attachments">{attachments}</div> : null}
      <textarea
        ref={composeRefs(own, ref)}
        className="bk-prompt-input"
        rows={1}
        aria-label={label}
        placeholder={placeholder}
        value={text}
        disabled={disabled}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => {
          if (!isSendKey(e.nativeEvent)) return;
          e.preventDefault();
          send();
        }}
      />
      <div className="bk-prompt-footer">
        {actions}
        {loading ? (
          <button type="button" className="bk-button bk-prompt-send" data-variant="outline" data-size="icon-sm" aria-label={stopLabel} disabled={disabled} onClick={onStop}>
            <svg className="bk-icon" viewBox="0 0 24 24" aria-hidden="true">
              <rect x="7" y="7" width="10" height="10" rx="1.5" />
            </svg>
          </button>
        ) : (
          <button type="submit" className="bk-button bk-prompt-send" data-size="icon-sm" aria-label={sendLabel} disabled={disabled || !text.trim()}>
            <ArrowUp />
          </button>
        )}
      </div>
    </form>
  );
});

/* ---------------------------------------------------------------- Reply quote, divider, notice */

export interface MessageQuoteProps extends React.BlockquoteHTMLAttributes<HTMLQuoteElement> {
  /** Who wrote the quoted message. */
  name: React.ReactNode;
  /** Link to the quoted message, e.g. `#message-42`, so it can be jumped to. */
  href?: string;
}

/** The message being replied to, shown at the top of a reply. Children are a short excerpt. */
export const MessageQuote = React.forwardRef<HTMLQuoteElement, MessageQuoteProps>(function MessageQuote({ name, href, className, children, ...props }, ref) {
  const inner = (
    <>
      <span className="bk-message-quote-name">{name}</span>
      <span className="bk-message-quote-text">{children}</span>
    </>
  );
  return (
    <blockquote ref={ref} className={cx('bk-message-quote', className)} {...props}>
      {href ? <a href={href}>{inner}</a> : inner}
    </blockquote>
  );
});

/** A line with a label across the log, for dates such as "Today". */
export const ChatDivider = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(function ChatDivider({ className, children, ...props }, ref) {
  return (
    <div ref={ref} className={cx('bk-chat-divider', className)} {...props}>
      <span>{children}</span>
    </div>
  );
});

/** A centred note about the conversation itself, such as "Mira joined the trip". */
export const ChatNotice = React.forwardRef<HTMLParagraphElement, React.HTMLAttributes<HTMLParagraphElement>>(function ChatNotice({ className, ...props }, ref) {
  return <p ref={ref} className={cx('bk-chat-notice', className)} {...props} />;
});

/* ---------------------------------------------------------------- Attachments */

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
export const MessageFile = React.forwardRef<HTMLAnchorElement, MessageFileProps>(function MessageFile({ name, href, size, kind, className, ...props }, ref) {
  const ext = kind ?? (name.includes('.') ? name.split('.').pop() ?? '' : '');
  return (
    <a ref={ref} href={href} download className={cx('bk-message-file', className)} {...props}>
      <span className="bk-message-file-kind" aria-hidden="true">{ext.slice(0, 4).toUpperCase()}</span>
      <span className="bk-message-file-text">
        <span className="bk-message-file-name">{name}</span>
        {size ? <span className="bk-message-file-meta">{size}</span> : null}
      </span>
    </a>
  );
});

export interface MessageLocationProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  /** Name of the place. */
  name: string;
  /** Address or area under the name. */
  address?: string;
  /** Link to the place on a map service of your choice. */
  href: string;
}

/** A place in a message, as a card linking to a map. No map is embedded, so nothing loads from a map service until the link is opened. */
export const MessageLocation = React.forwardRef<HTMLAnchorElement, MessageLocationProps>(function MessageLocation({ name, address, href, className, ...props }, ref) {
  return (
    <a ref={ref} href={href} className={cx('bk-message-location', className)} {...props}>
      <span className="bk-message-location-pin" aria-hidden="true" />
      <span className="bk-message-file-text">
        <span className="bk-message-file-name">{name}</span>
        {address ? <span className="bk-message-file-meta">{address}</span> : null}
      </span>
    </a>
  );
});

/* ---------------------------------------------------------------- Conversation list */

export interface ConversationListProps extends React.HTMLAttributes<HTMLUListElement> {
  /** Accessible name, e.g. "Conversations". */
  label: string;
}

/** A list of conversations to choose from, usually beside the chat. */
export const ConversationList = React.forwardRef<HTMLUListElement, ConversationListProps>(function ConversationList({ label, className, ...props }, ref) {
  return <ul ref={ref} aria-label={label} className={cx('bk-conversations', className)} {...props} />;
});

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
export const ConversationItem = React.forwardRef<HTMLElement, ConversationItemProps>(function ConversationItem(
  { name, avatar, preview, time, unread, active, href, unreadLabel = 'unread messages', className, ...props },
  ref,
) {
  const inner = (
    <>
      {avatar}
      <span className="bk-conversation-text">
        <span className="bk-conversation-name">{name}</span>
        {preview ? <span className="bk-conversation-preview">{preview}</span> : null}
      </span>
      {time || unread ? (
        <span className="bk-conversation-meta">
          {time ? <span>{time}</span> : null}
          {unread ? (
            <span className="bk-conversation-unread">
              {unread}
              <span className="bk-sr-only"> {unreadLabel}</span>
            </span>
          ) : null}
        </span>
      ) : null}
    </>
  );
  const shared = {
    className: cx('bk-conversation', className),
    'data-unread': flag(!!unread),
    'aria-current': active ? ('page' as const) : undefined,
  };
  return (
    <li>
      {href ? (
        <a ref={ref as React.Ref<HTMLAnchorElement>} href={href} {...shared} {...(props as React.HTMLAttributes<HTMLAnchorElement>)}>
          {inner}
        </a>
      ) : (
        <button ref={ref as React.Ref<HTMLButtonElement>} type="button" {...shared} {...(props as React.HTMLAttributes<HTMLButtonElement>)}>
          {inner}
        </button>
      )}
    </li>
  );
});

/* ---------------------------------------------------------------- Chat window */

/** A card that holds a chat: a `ChatHeader`, the `ChatLog` (which fills the space) and a `PromptInput`. Give it a height. */
export const ChatWindow = React.forwardRef<HTMLElement, React.HTMLAttributes<HTMLElement>>(function ChatWindow({ className, ...props }, ref) {
  return <section ref={ref} className={cx('bk-chat-window', className)} {...props} />;
});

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
export const ChatHeader = React.forwardRef<HTMLElement, ChatHeaderProps>(function ChatHeader({ title, subtitle, avatar, actions, className, ...props }, ref) {
  return (
    <header ref={ref} className={cx('bk-chat-header', className)} {...props}>
      {avatar}
      <div className="bk-chat-header-text">
        <h2 className="bk-chat-header-title">{title}</h2>
        {subtitle ? <p className="bk-chat-header-subtitle">{subtitle}</p> : null}
      </div>
      {actions ? <div className="bk-chat-header-actions">{actions}</div> : null}
    </header>
  );
});
