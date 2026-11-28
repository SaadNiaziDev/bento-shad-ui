---
title: Chat
description: A conversation log, messages, a typing indicator and a prompt box, for assistants and support chats.
group: Data display
---

```html preview full
<div
    class="bk-stack"
    style="--gap: 12px; max-width: 520px; margin-inline: auto; width: 100%"
>
    <div
        class="bk-chat"
        role="log"
        aria-label="Conversation with Pip"
        style="max-height: 320px"
        data-chat-demo
    >
        <div
            class="bk-message"
            data-from="user"
        >
            <div class="bk-message-body">
                <div class="bk-message-content">
                    <p>
                        What should I pack for Lisbon in March?
                    </p>
                </div>
            </div>
        </div>
        <div
            class="bk-message"
            data-from="assistant"
        >
            <span class="bk-message-avatar">
                <span
                    class="bk-illustration"
                    data-bk-character="pip"
                    data-mood="happy"
                ></span>
            </span>
            <div class="bk-message-body">
                <div class="bk-message-meta">
                    <span class="bk-message-name">Pip</span>
                    <span>09:30</span>
                </div>
                <div class="bk-message-content">
                    <p>
                        Layers. March in Lisbon is mild by day and cool in the
                        evening:
                    </p>
                    <ul>
                        <li>a light jacket</li>
                        <li>shoes with grip, for the polished stone streets</li>
                    </ul>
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
            placeholder="Ask about your trip"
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

Type a message and press Enter: the script above adds it to the log, and the log stays scrolled to the bottom. Shift+Enter adds a line. There's no model behind this preview, so connect your own.

## Usage

```tsx
import {
    ChatLog,
    Message,
    PencilCharacter,
    PromptInput,
    TypingIndicator,
} from 'bento-shad-ui/react';

<ChatLog label="Conversation with Pip">
    {messages.map((m) => (
        <Message
            key={m.id}
            from={m.role}
            name={m.role === 'assistant' ? 'Pip' : undefined}
            avatar={
                m.role === 'assistant' ? (
                    <PencilCharacter character="pip" mood="happy" />
                ) : undefined
            }
            streaming={m.streaming}
        >
            {m.text}
        </Message>
    ))}
    {waiting ? <TypingIndicator label="Pip is typing" /> : null}
</ChatLog>
<PromptInput
    placeholder="Ask about your trip"
    onSubmit={(text) => send(text)}
    loading={replying}
    onStop={stop}
/>
;
```

- **ChatLog** keeps to the bottom as messages arrive or stream in, but only while the reader is at the bottom. Scrolling up to read stops it, and scrolling back down starts it again. Give it a height (or put it in a flex column) so it scrolls.
- **Message**: user messages are bubbles on the right, assistant messages plain text on the left. Plain-text children keep their line breaks. Pass elements for paragraphs, lists or rendered Markdown. `streaming` shows a pulsing dot and sets `aria-busy`.
- **PromptInput** is a `<form>`. Enter sends and Shift+Enter adds a line; Enter while composing Japanese or Chinese text doesn't send. The field grows up to 200px. With `loading`, the send button becomes Stop.

### HTML

The classes are the same. Load the script and a `.bk-chat` follows new content, and Enter in a `.bk-prompt-input` submits its form. Your code adds the messages.

## Examples

### Streaming, attachments and actions

```tsx

<Message
    from="assistant"
    name="Pip"
    streaming
    actions={
        <Button variant="ghost" size="xs">
            Copy
        </Button>
    }
>
    {partialText}
</Message>

<PromptInput
    onSubmit={send}
    attachments={files.map((f) => (
        <span key={f.name} className="bk-chip">
            {f.name}
            <button
                type="button"
                className="bk-chip-remove"
                aria-label={`Remove ${f.name}`}
                onClick={() => remove(f)}
            />
        </span>
    ))}
    actions={
        <Button variant="ghost" size="icon-sm" aria-label="Attach a file">
            <Paperclip />
        </Button>
    }
/>
```

Show actions such as Copy once a message has finished streaming.

## API

<!-- props: ChatLogProps -->

<!-- props: MessageProps -->

<!-- props: PromptInputProps -->

<!-- props: TypingIndicatorProps -->

## Accessibility

- The log has `role="log"`, so screen readers announce new messages. While a message streams, `aria-busy` asks them to wait for the finished text instead of reading every fragment. How well that is honoured varies between screen readers.
- Name the log (`label`) and the prompt field (`label`, default "Message"). The send and stop buttons have names you can translate.
- Give assistant messages a `name` so they are announced with who said them. A character avatar is decorative.
- The typing indicator is a `role="status"` with text for screen readers; its dots are hidden from them.
