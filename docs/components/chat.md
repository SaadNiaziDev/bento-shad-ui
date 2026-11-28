---
title: Chat
description: The chat parts together, and the log that holds a conversation and stays at its latest message.
group: Chat
---

```html preview full
<div
    class="bk-stack"
    style="--gap: 12px; max-width: 540px; margin-inline: auto; width: 100%"
>
    <div
        class="bk-chat"
        role="log"
        aria-label="Trip chat with Mira"
        style="max-height: 380px"
        data-chat-demo
    >
        <div class="bk-chat-divider"><span>Yesterday</span></div>
        <p class="bk-chat-notice">Mira created the trip “Lisbon in March”</p>
        <div
            class="bk-message"
            data-from="assistant"
        >
            <span class="bk-message-avatar">
                <span class="bk-avatar">MO</span>
            </span>
            <div class="bk-message-body">
                <div class="bk-message-meta">
                    <span class="bk-message-name">Mira</span>
                    <span>18:02</span>
                </div>
                <div class="bk-message-content">
                    <p>Booked the flat in Alfama. Here's the confirmation:</p>
                    <a
                        class="bk-message-file"
                        href="#"
                        download
                    >
                        <span
                            class="bk-message-file-kind"
                            aria-hidden="true"
                        >
                            PDF
                        </span>
                        <span class="bk-message-file-text">
                            <span class="bk-message-file-name">
                                alfama-flat.pdf
                            </span>
                            <span class="bk-message-file-meta">184 KB</span>
                        </span>
                    </a>
                </div>
            </div>
        </div>
        <div class="bk-chat-divider"><span>Today</span></div>
        <div
            class="bk-message"
            data-from="user"
        >
            <div class="bk-message-body">
                <div class="bk-message-meta">
                    <span>09:14</span>
                    <span
                        class="bk-message-status"
                        data-status="read"
                    >
                        <span class="bk-sr-only">Read</span>
                    </span>
                </div>
                <div class="bk-message-content">
                    <blockquote class="bk-message-quote">
                        <span class="bk-message-quote-name">Mira</span>
                        <span class="bk-message-quote-text">
                            Booked the flat in Alfama.
                        </span>
                    </blockquote>
                    <p>
                        Great, it's close to the tram. I'll sort the airport
                        transfer.
                    </p>
                </div>
            </div>
        </div>
    </div>
    <form
        class="bk-prompt"
        data-chat-demo-form
    >
        <textarea
            class="bk-prompt-input"
            rows="1"
            aria-label="Message"
            placeholder="Write a message"
        ></textarea>
        <div class="bk-prompt-footer">
            <button
                class="bk-button bk-prompt-send"
                data-size="icon-sm"
                type="submit"
                aria-label="Send"
            >
                <svg
                    class="bk-icon"
                    aria-hidden="true"
                >
                    <use href="#i-arrow-right" />
                </svg>
            </button>
        </div>
    </form>
</div>
```

```js demo
const log = document.querySelector('[data-chat-demo]');
document
    .querySelector('[data-chat-demo-form]')
    .addEventListener('submit', (event) => {
        event.preventDefault();
        const input = event.currentTarget.querySelector('textarea');
        const text = input.value.trim();
        if (!text) return;
        const message = document.createElement('div');
        message.className = 'bk-message';
        message.dataset.from = 'user';
        message.innerHTML =
            '<div class="bk-message-body"><div class="bk-message-content"><p class="bk-message-text"></p></div></div>';
        message.querySelector('p').textContent = text;
        log.append(message);
        input.value = '';
        input.dispatchEvent(new Event('input'));
    });
```

Type a message and press Enter: the script above adds it to the log, and the log stays at the bottom. There's nothing behind this preview, so connect your own messages.

## The parts

| Part | Page |
|---|---|
| The scrolling log | this page |
| Messages, reply quotes, delivery status, dividers, notices and the typing indicator | [Message](message.md) |
| Photos, files, audio and places in a message | [Message attachments](message-attachments.md) |
| The box to write in | [Prompt input](prompt-input.md) |
| The list of conversations beside the chat | [Conversation list](conversation-list.md) |

The same parts suit a chat with an assistant (plain-text replies, a pencil character as its avatar) and a chat between people (bubbles, names, delivery status).

## Usage

```tsx
import {
    ChatDivider,
    ChatLog,
    Message,
    PromptInput,
} from 'bento-shad-ui/react';

<ChatLog label="Trip chat with Mira">
    <ChatDivider>Today</ChatDivider>
    {messages.map((m) => (
        <Message
            key={m.id}
            from={m.mine ? 'user' : 'assistant'}
            name={m.mine ? undefined : m.author}
            time={m.time}
            status={m.mine ? m.status : undefined}
        >
            {m.text}
        </Message>
    ))}
</ChatLog>
<PromptInput onSubmit={send} />;
```

`ChatLog` keeps to the latest message as messages arrive or stream in, but only while the reader is at the bottom. Scrolling up to read stops it, and scrolling back down starts it again. Give it a height, or make it the growing child of a flex column, so it scrolls.

### HTML

The classes are the same. Load the script, and a `.bk-chat` follows new content while the reader is at the bottom. Your code adds the messages.

## API

<!-- props: ChatLogProps -->

## Accessibility

- The log has `role="log"`, so screen readers announce new messages. Give it a name with `label`.
- Messages are announced in the order they're added. Keep the newest at the end of the log, not the start.
