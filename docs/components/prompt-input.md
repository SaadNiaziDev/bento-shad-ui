---
title: Prompt input
description: The box for writing a message. Enter sends, Shift+Enter adds a line, and it grows with the text.
group: Chat
---

```html preview
<form
    class="bk-prompt"
    style="width: 100%; max-width: 480px"
    data-prompt-demo
>
    <div class="bk-prompt-attachments">
        <span class="bk-chip">
            alfama-flat.pdf
            <button
                class="bk-chip-remove"
                type="button"
                aria-label="Remove alfama-flat.pdf"
            ></button>
        </span>
    </div>
    <textarea
        class="bk-prompt-input"
        rows="1"
        aria-label="Message"
        placeholder="Write a message"
    ></textarea>
    <div class="bk-prompt-footer">
        <button
            class="bk-button"
            data-variant="ghost"
            data-size="icon-sm"
            type="button"
            aria-label="Attach a file"
        >
            <svg
                class="bk-icon"
                aria-hidden="true"
            >
                <use href="#i-plus" />
            </svg>
        </button>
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
```

```js demo
document
    .querySelector('[data-prompt-demo]')
    .addEventListener('submit', (event) => {
        event.preventDefault();
        const input = event.currentTarget.querySelector('textarea');
        if (!input.value.trim()) return;
        window.BentoUI.toast({
            title: 'Sent',
            description: input.value.trim(),
        });
        input.value = '';
        input.dispatchEvent(new Event('input'));
    });
```

It is a `<form>`, so it submits the usual way and works with your own submit handling. Enter while composing Japanese or Chinese text confirms the characters instead of sending.

## Usage

```tsx
import { Button, PromptInput } from 'bento-shad-ui/react';

<PromptInput
    placeholder="Write a message"
    onSubmit={(text) => send(text)}
    loading={replying}
    onStop={stop}
    attachments={files.map((f) => (
        <span
            key={f.name}
            className="bk-chip"
        >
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
        <Button
            variant="ghost"
            size="icon-sm"
            aria-label="Attach a file"
        >
            <Paperclip />
        </Button>
    }
/>;
```

`onSubmit` gets the trimmed text, and an uncontrolled field is then cleared. With `loading`, the send button becomes a Stop button that calls `onStop`.

### HTML

Use the classes above. The script makes Enter submit the form (Shift+Enter adds a line), and grows the field in browsers without CSS `field-sizing`.

## API

<!-- props: PromptInputProps -->

## Accessibility

- The field needs a name: `label` in React (default "Message"), `aria-label` in HTML.
- The send, stop and attach buttons are icon buttons with names you can translate.
- The field grows up to 200px and then scrolls, so the send button stays in view.
