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
export const Message = React.forwardRef<HTMLDivElement, MessageProps>(function Message(
  { from, name, avatar, time, actions, streaming, className, children, ...props },
  ref,
) {
  return (
    <div ref={ref} className={cx('bk-message', className)} data-from={from} data-streaming={flag(streaming)} aria-busy={streaming || undefined} {...props}>
      {avatar ? <span className="bk-message-avatar">{avatar}</span> : null}
      <div className="bk-message-body">
        {name || time ? (
          <div className="bk-message-meta">
            {name ? <span className="bk-message-name">{name}</span> : null}
            {time ? <span>{time}</span> : null}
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
