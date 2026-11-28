---
title: Conversation list
description: The list of chats to choose from, with the last message, time and unread count.
group: Chat
---

```html preview
<ul
    class="bk-conversations"
    aria-label="Conversations"
    style="width: 100%; max-width: 340px"
>
    <li>
        <a
            class="bk-conversation"
            href="#"
            aria-current="page"
        >
            <span class="bk-avatar">MO</span>
            <span class="bk-conversation-text">
                <span class="bk-conversation-name">Mira Okafor</span>
                <span class="bk-conversation-preview">
                    Booked the flat in Alfama
                </span>
            </span>
            <span class="bk-conversation-meta"><span>18:02</span></span>
        </a>
    </li>
    <li>
        <a
            class="bk-conversation"
            href="#"
            data-unread
        >
            <span class="bk-avatar">LT</span>
            <span class="bk-conversation-text">
                <span class="bk-conversation-name">Lisbon trip</span>
                <span class="bk-conversation-preview">
                    Kofi: can someone send me the address?
                </span>
            </span>
            <span class="bk-conversation-meta">
                <span>09:12</span>
                <span class="bk-conversation-unread">
                    3
                    <span class="bk-sr-only">unread messages</span>
                </span>
            </span>
        </a>
    </li>
    <li>
        <a
            class="bk-conversation"
            href="#"
        >
            <span class="bk-avatar">TL</span>
            <span class="bk-conversation-text">
                <span class="bk-conversation-name">Theo Lindqvist</span>
                <span class="bk-conversation-preview">Thanks!</span>
            </span>
            <span class="bk-conversation-meta"><span>Mon</span></span>
        </a>
    </li>
</ul>
```

The open conversation is marked with `aria-current="page"`. Unread conversations have a bold name and preview, and a count.

## Usage

```tsx
import {
    Avatar,
    ConversationItem,
    ConversationList,
} from 'bento-shad-ui/react';

<ConversationList label="Conversations">
    {chats.map((c) => (
        <ConversationItem
            key={c.id}
            href={`/chats/${c.id}`}
            avatar={<Avatar fallback={c.initials} />}
            name={c.name}
            preview={c.lastMessage}
            time={c.time}
            unread={c.unread}
            active={c.id === openId}
        />
    ))}
</ConversationList>;
```

With `href` each item is a link. Without it, it's a button: handle `onClick` to switch conversations in place.

## API

<!-- props: ConversationListProps -->

<!-- props: ConversationItemProps -->

## Accessibility

- Each item is one link or button, named by everything in it: name, preview, time and the unread count with its label ("3 unread messages").
- The open conversation has `aria-current="page"`, and is marked with a background as well as for screen readers.
- Previews are cut to one line on screen; screen readers still hear them in full.
