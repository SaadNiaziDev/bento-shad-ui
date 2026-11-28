---
title: Message
description: One message in a chat, with a reply quote, delivery status, dividers, notices and the typing indicator.
group: Chat
---

```html preview full
<div
    class="bk-chat"
    role="log"
    aria-label="Messages"
    style="max-width: 520px; margin-inline: auto; width: 100%"
>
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
                    March in Lisbon is mild by day and cool in the evening.
                    Pack:
                </p>
                <ul>
                    <li>a light jacket</li>
                    <li>shoes with grip, for the polished stone streets</li>
                </ul>
            </div>
            <div class="bk-message-actions">
                <button
                    class="bk-button"
                    data-variant="ghost"
                    data-size="xs"
                    type="button"
                    data-bk-copy="March in Lisbon is mild by day and cool in the evening."
                >
                    Copy
                </button>
            </div>
        </div>
    </div>
    <div
        class="bk-message"
        data-from="user"
    >
        <div class="bk-message-body">
            <div class="bk-message-meta">
                <span>09:31</span>
                <span
                    class="bk-message-status"
                    data-status="delivered"
                >
                    <span class="bk-sr-only">Delivered</span>
                </span>
            </div>
            <div class="bk-message-content"><p>Will it rain?</p></div>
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
                data-mood="thinking"
            ></span>
        </span>
        <div class="bk-message-body">
            <span
                class="bk-typing"
                role="status"
            >
                <span aria-hidden="true"></span>
                <span aria-hidden="true"></span>
                <span aria-hidden="true"></span>
                <span class="bk-sr-only">Pip is typing</span>
            </span>
        </div>
    </div>
</div>
```

`data-from` says who wrote a message: `user` (the reader) on the right in a `--primary` bubble, `other` (another person) on the left in a muted bubble, and `assistant` on the left as plain text, which suits long AI replies.

## Usage

```tsx
import {
    Button,
    Message,
    PencilCharacter,
    TypingIndicator,
} from 'bento-shad-ui/react';

<Message
    from="assistant"
    name="Pip"
    time="09:30"
    avatar={<PencilCharacter character="pip" mood="happy" />}
    actions={
        <Button variant="ghost" size="xs">
            Copy
        </Button>
    }
>
    March in Lisbon is mild by day and cool in the evening.
</Message>
<Message from="user" time="09:31" status="delivered">
    Will it rain?
</Message>
<TypingIndicator label="Pip is typing" />;
```

Plain-text children keep their line breaks. Pass elements for paragraphs, lists or rendered Markdown. `streaming` shows a pulsing dot under text that is still arriving and sets `aria-busy`.

## Examples

### Between people, grouped

Messages in a row from the same person take `continued` (`data-continued`): the avatar and name aren't repeated and the bubbles sit closer.

```html preview
<div
    class="bk-chat"
    style="width: 100%; max-width: 440px"
>
    <div
        class="bk-message"
        data-from="other"
    >
        <span class="bk-message-avatar"><span class="bk-avatar">KM</span></span>
        <div class="bk-message-body">
            <div class="bk-message-meta">
                <span class="bk-message-name">Kofi</span>
                <span>10:02</span>
            </div>
            <div class="bk-message-content"><p>Landed!</p></div>
        </div>
    </div>
    <div
        class="bk-message"
        data-from="other"
        data-continued
    >
        <span class="bk-message-avatar"><span class="bk-avatar">KM</span></span>
        <div class="bk-message-body">
            <div class="bk-message-content">
                <p>Which exit for the taxis?</p>
            </div>
        </div>
    </div>
    <div
        class="bk-message"
        data-from="user"
    >
        <div class="bk-message-body">
            <div class="bk-message-content">
                <p>Arrivals hall, then left.</p>
            </div>
            <div class="bk-message-meta">
                <span>10:04</span>
                <span
                    class="bk-message-status"
                    data-status="delivered"
                >
                    <span class="bk-sr-only">Delivered</span>
                </span>
            </div>
        </div>
    </div>
</div>
```

```tsx

<Message
    from="other"
    name="Kofi"
    time="10:02"
    avatar={<Avatar fallback="KM" />}
>
    Landed!
</Message>
<Message from="other" continued avatar={<Avatar fallback="KM" />}>
    Which exit for the taxis?
</Message>
<Message from="user" time="10:04" status="delivered">
    Arrivals hall, then left.
</Message>
```

Pass the avatar to continued messages too: it's hidden but keeps the bubbles lined up.


### Delivery status

`status` (`data-status` on `.bk-message-status`) shows where a sent message is: `sending` (a circle), `sent` (one tick), `delivered` (two), `read` (two in `--info`) or `failed` (a red “!”). Each has a text label for screen readers, so the ticks aren't the only signal.

```html preview
<div
    class="bk-stack"
    style="--gap: 6px; font-size: 13px"
>
    <span class="bk-row">
        Sending
        <span
            class="bk-message-status"
            data-status="sending"
        >
            <span class="bk-sr-only">Sending</span>
        </span>
    </span>
    <span class="bk-row">
        Sent
        <span
            class="bk-message-status"
            data-status="sent"
        >
            <span class="bk-sr-only">Sent</span>
        </span>
    </span>
    <span class="bk-row">
        Delivered
        <span
            class="bk-message-status"
            data-status="delivered"
        >
            <span class="bk-sr-only">Delivered</span>
        </span>
    </span>
    <span class="bk-row">
        Read
        <span
            class="bk-message-status"
            data-status="read"
        >
            <span class="bk-sr-only">Read</span>
        </span>
    </span>
    <span class="bk-row">
        Not sent
        <span
            class="bk-message-status"
            data-status="failed"
        >
            <span class="bk-sr-only">Not sent</span>
        </span>
    </span>
</div>
```

When a message fails, say so in words near it as well, with a way to retry.

### Reply, divider and notice

```html preview
<div
    class="bk-chat"
    style="width: 100%; max-width: 460px"
>
    <div class="bk-chat-divider"><span>Today</span></div>
    <p class="bk-chat-notice">Kofi joined the trip</p>
    <div
        class="bk-message"
        data-from="user"
    >
        <div class="bk-message-body">
            <div class="bk-message-content">
                <blockquote class="bk-message-quote">
                    <a href="#">
                        <span class="bk-message-quote-name">Kofi</span>
                        <span class="bk-message-quote-text">
                            Can someone send me the flat's address?
                        </span>
                    </a>
                </blockquote>
                <p>Rua dos Remédios 12, third floor.</p>
            </div>
        </div>
    </div>
</div>
```

```tsx

<ChatDivider>Today</ChatDivider>
<ChatNotice>Kofi joined the trip</ChatNotice>
<Message from="user">
    <MessageQuote name="Kofi" href="#message-41">
        Can someone send me the flat's address?
    </MessageQuote>
    <p>Rua dos Remédios 12, third floor.</p>
</Message>
```

The quote is cut to two lines. With `href`, it links to the original message.

## API

<!-- props: MessageProps -->

<!-- props: MessageQuoteProps -->

<!-- props: TypingIndicatorProps -->

`ChatDivider` and `ChatNotice` take the attributes of a `<div>` and a `<p>`.

## Accessibility

- Give messages from others a `name`, so screen readers say who wrote them. An avatar, whether a photo or a character, is decorative.
- The delivery status is read as text ("Delivered"). The ticks themselves are hidden from screen readers.
- While a message streams, `aria-busy` asks screen readers to wait for the finished text. Support for this varies.
- The typing indicator is a `role="status"` with text; its dots are hidden from screen readers.
