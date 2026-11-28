---
title: Message attachments
description: Photos, files, audio and places inside a message.
group: Chat
---

```html preview full
<div
    class="bk-chat"
    style="width: 100%; max-width: 520px; margin-inline: auto"
>
    <div
        class="bk-message"
        data-from="assistant"
    >
        <span class="bk-message-avatar"><span class="bk-avatar">ZH</span></span>
        <div class="bk-message-body">
            <div class="bk-message-meta">
                <span class="bk-message-name">Zara</span>
            </div>
            <div class="bk-message-content">
                <p>Tickets and the meeting point for tomorrow:</p>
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
                            tram-28-tickets.pdf
                        </span>
                        <span class="bk-message-file-meta">96 KB</span>
                    </span>
                </a>
                <a
                    class="bk-message-location"
                    href="#"
                >
                    <span
                        class="bk-message-location-pin"
                        aria-hidden="true"
                    ></span>
                    <span class="bk-message-file-text">
                        <span class="bk-message-file-name">Martim Moniz</span>
                        <span class="bk-message-file-meta">
                            Tram stop, Lisbon
                        </span>
                    </span>
                </a>
            </div>
        </div>
    </div>
</div>
```

Attachments go inside `.bk-message-content`, before or after text, and get space between them.

## Usage

```tsx
import { Message, MessageFile, MessageLocation } from 'bento-shad-ui/react';

<Message
    from="assistant"
    name="Zara"
>
    <p>Tickets and the meeting point for tomorrow:</p>
    <MessageFile
        name="tram-28-tickets.pdf"
        href="/files/tickets.pdf"
        size="96 KB"
    />
    <MessageLocation
        name="Martim Moniz"
        address="Tram stop, Lisbon"
        href="https://www.openstreetmap.org/?mlat=38.7167&mlon=-9.1357"
    />
</Message>;
```

## Kinds

| Kind | Markup | Notes |
|---|---|---|
| File | `a.bk-message-file[download]` | The type in the square comes from the extension, or `kind` in React |
| Place | `a.bk-message-location` | A card linking to the map service you choose. No map is embedded, so nothing loads from a map provider until someone opens the link |
| Photo | `figure.bk-message-image > img` | Rounded, up to 300px wide. In a user bubble, a photo on its own drops the bubble background |
| Audio | `audio.bk-message-audio[controls]` | The browser's own player, so playback and keyboard controls work everywhere |

### Photo and audio

```html
<figure class="bk-message-image">
    <img
        src="/photos/alfama.jpg"
        alt="Washing lines over a narrow street in Alfama"
        width="1200"
        height="900"
    />
    <figcaption>Our street</figcaption>
</figure>

<audio
    class="bk-message-audio"
    controls
    src="/voice/note-12.m4a"
></audio>
```

Set `width` and `height` on photos so the log doesn't jump when they load. For video, use `<video controls>` inside a `.bk-message-image` figure.

## API

<!-- props: MessageFileProps -->

<!-- props: MessageLocationProps -->

## Accessibility

- Photos need `alt` text that says what matters in the picture. A caption doesn't replace it.
- The file link is announced with its name and size. The type square is hidden from screen readers because the name already includes it.
- Give voice notes a text alternative where you can, such as a transcript in the message.
