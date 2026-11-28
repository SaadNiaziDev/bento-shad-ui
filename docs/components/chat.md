---
title: Chat
description: A chat window with its header, the log that stays at the latest message, and the prompt.
group: Chat
---

```html preview full
<section
    class="bk-chat-window"
    style="height: 520px; max-width: 560px; margin-inline: auto; width: 100%"
>
    <header class="bk-chat-header">
        <span
            class="bk-avatar"
            data-status="online"
        >
            LT
        </span>
        <div class="bk-chat-header-text">
            <h2 class="bk-chat-header-title">Lisbon trip</h2>
            <p class="bk-chat-header-subtitle">Mira, Kofi and you</p>
        </div>
        <div class="bk-chat-header-actions">
            <button
                class="bk-button"
                data-variant="ghost"
                data-size="icon-sm"
                type="button"
                aria-label="More options"
            >
                <svg
                    class="bk-icon"
                    aria-hidden="true"
                >
                    <use href="#i-more" />
                </svg>
            </button>
        </div>
    </header>
    <div
        class="bk-chat"
        role="log"
        aria-label="Lisbon trip"
        data-chat-demo
    >
        <div class="bk-chat-divider"><span>Yesterday</span></div>
        <p class="bk-chat-notice">Mira created the trip</p>
        <div
            class="bk-message"
            data-from="other"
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
                    <p>Booked the flat in Alfama 🎉</p>
                </div>
            </div>
        </div>
        <div
            class="bk-message"
            data-from="other"
            data-continued
        >
            <span class="bk-message-avatar">
                <span class="bk-avatar">MO</span>
            </span>
            <div class="bk-message-body">
                <div class="bk-message-content">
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
                <div class="bk-message-content">
                    <blockquote class="bk-message-quote">
                        <span class="bk-message-quote-name">Mira</span>
                        <span class="bk-message-quote-text">
                            Booked the flat in Alfama
                        </span>
                    </blockquote>
                    <p>Great, it's close to the tram.</p>
                </div>
            </div>
        </div>
        <div
            class="bk-message"
            data-from="user"
            data-continued
        >
            <div class="bk-message-body">
                <div class="bk-message-content">
                    <p>I'll sort the airport transfer.</p>
                </div>
                <div class="bk-message-meta">
                    <span>09:14</span>
                    <span
                        class="bk-message-status"
                        data-status="read"
                    >
                        <span class="bk-sr-only">Read</span>
                    </span>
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
</section>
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
        const last = log.lastElementChild;
        const message = document.createElement('div');
        message.className = 'bk-message';
        message.dataset.from = 'user';
        if (last && last.dataset.from === 'user')
            message.dataset.continued = '';
        message.innerHTML =
            '<div class="bk-message-body"><div class="bk-message-content"><p class="bk-message-text"></p></div></div>';
        message.querySelector('p').textContent = text;
        log.append(message);
        input.value = '';
        input.dispatchEvent(new Event('input'));
    });
```

Type a message and press Enter: the script above adds it to the log, grouped with your previous message, and the log stays at the bottom. There's nothing behind this preview, so connect your own messages.

## The parts

| Part | Page |
|---|---|
| The window, header and scrolling log | this page |
| Messages, grouping, reply quotes, delivery status, dividers, notices and the typing indicator | [Message](message.md) |
| Photos, files, audio and places in a message | [Message attachments](message-attachments.md) |
| The box to write in | [Prompt input](prompt-input.md) |
| The list of conversations beside the chat | [Conversation list](conversation-list.md) |

## Usage

```tsx
import {
    Avatar,
    ChatDivider,
    ChatHeader,
    ChatLog,
    ChatWindow,
    Message,
    PromptInput,
} from 'bento-shad-ui/react';

<ChatWindow style={{ height: 520 }}>
    <ChatHeader
        avatar={
            <Avatar
                fallback="LT"
                status="online"
            />
        }
        title="Lisbon trip"
        subtitle="Mira, Kofi and you"
    />
    <ChatLog label="Lisbon trip">
        <ChatDivider>Today</ChatDivider>
        {messages.map((m, i) => (
            <Message
                key={m.id}
                from={m.mine ? 'user' : 'other'}
                continued={messages[i - 1]?.author === m.author}
                name={m.mine ? undefined : m.author}
                time={m.time}
                status={m.mine ? m.status : undefined}
            >
                {m.text}
            </Message>
        ))}
    </ChatLog>
    <PromptInput onSubmit={send} />
</ChatWindow>;
```

- `ChatWindow` is a card that lays out a header, the log (which takes the free space and scrolls) and the prompt. Give it a height.
- `ChatLog` keeps to the latest message as messages arrive or stream in, but only while the reader is at the bottom. Scrolling up to read stops it, and scrolling back down starts it again.
- Use `from="user"` for the reader, `other` for other people and `assistant` for an AI assistant, whose replies are plain text instead of bubbles.

### HTML

The classes are the same. Load the script, and a `.bk-chat` follows new content while the reader is at the bottom. Your code adds the messages.

## API

<!-- props: ChatLogProps -->

<!-- props: ChatHeaderProps -->

`ChatWindow` is a `<section>` and takes its attributes.

## Accessibility

- The log has `role="log"`, so screen readers announce new messages. Give it a name with `label`.
- The header title is a heading, so screen-reader users can jump to the chat.
- Messages are announced in the order they're added. Keep the newest at the end of the log.
