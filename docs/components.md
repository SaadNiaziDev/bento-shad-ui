# Components

47 components and 8 illustrated characters, each with a live preview, HTML markup, React usage, a props table generated from the TypeScript source, and accessibility notes.

## Layout

- [Bento grid](components/bento-grid.md): the grid, tiles, spans, rows and tones
- [Card](components/card.md): header, action, content and footer for standalone content
- [Stack and Row](components/stack.md): spacing helpers
- [Masonry](components/masonry.md): cards of different heights in balanced columns
- [Separator](components/separator.md): horizontal and vertical rules
- [Media](components/media.md): aspect-ratio box for images and video

## Actions

- [Button](components/button.md): seven variants, seven sizes, loading, `asChild`
- [Button group](components/button-group.md): joined buttons and split buttons
- [Toggle](components/toggle.md): pressed buttons and segmented controls
- [Kbd](components/kbd.md): keyboard keys
- [Tooltip](components/tooltip.md): CSS-only labels on hover and focus

## Forms

- [Field](components/field.md): label, help text and error, wired automatically
- [Input](components/input.md), [Textarea](components/textarea.md), [Select](components/select.md)
- [Combobox](components/combobox.md): type to filter a list; one value or several as chips
- [Tags input](components/tags-input.md): free-text values as chips, added with Enter or a comma
- [Number input](components/number-input.md): a native number field with − and + buttons
- [Rating](components/rating.md): stars as radio buttons, or a read-only score
- [Input group](components/input-group.md): icons and hints inside an input
- [Checkbox](components/checkbox.md), [Radio group](components/radio-group.md), [Choice card](components/choice-card.md), [Switch](components/switch.md)
- [Slider](components/slider.md), [Input OTP](components/input-otp.md), [Dropzone](components/dropzone.md)

## Dates

- [Calendar](components/calendar.md): a month to pick one day or a range
- [Date picker](components/date-picker.md): a field that opens a calendar; a native date input in HTML

## Data display

- [Badge](components/badge.md), [Avatar](components/avatar.md)
- [Table](components/table.md), [List](components/list.md), [Data list](components/data-list.md)
- [Timeline](components/timeline.md): events with markers, times and icons
- [Progress](components/progress.md) with ring
- [Accordion](components/accordion.md)

## Charts

- [Stat](components/stat.md): a number with its change and a sparkline
- [Bar chart](components/bar-chart.md): bars to scale, with meter and legend
- [Line chart](components/line-chart.md): lines over shared labels, with a readout and a data table

## Chat

- [Chat](components/chat.md): the parts together, and the log that stays at the latest message
- [Message](components/message.md): messages, reply quotes, delivery status, dividers, notices, typing indicator
- [Message attachments](components/message-attachments.md): photos, files, audio and places
- [Prompt input](components/prompt-input.md): the box to write in
- [Conversation list](components/conversation-list.md): chats to choose from, with unread counts

## Feedback

- [Alert](components/alert.md), [Toast](components/toast.md), [Empty state](components/empty.md), [Skeleton](components/skeleton.md), [Spinner](components/spinner.md)
- [Tip](components/tip.md): a pencil character with a speech bubble for hints and announcements

## Overlays

- [Dialog](components/dialog.md), [Sheet](components/sheet.md), [Dropdown menu](components/dropdown-menu.md), [Popover](components/popover.md), [Hover card](components/hover-card.md), [Command](components/command.md)

## Navigation

- [Tabs](components/tabs.md), [Steps](components/steps.md), [Breadcrumb](components/breadcrumb.md), [Pagination](components/pagination.md), [Navbar](components/navbar.md), [Sidebar](components/sidebar.md), [Bottom nav](components/bottom-nav.md)

## Illustrations

- [Characters](components/characters.md): eight pencil-drawn people and animals with six moods each, for empty states, errors, loading and success

## Conventions

- **HTML**: every component is markup plus `bk-` classes. Variants are `data-variant`, `data-size` and `data-tone` attributes. The optional script ([JavaScript API](javascript-api.md)) adds behaviour through `data-bk-*` attributes.
- **React**: `import { … } from 'bento-shad-ui/react'`. Every component forwards `ref` and passes unknown props (`id`, `aria-*`, `data-*`, event handlers) to its root element. Stateful components work controlled (`value` + `onValueChange`) or uncontrolled (`defaultValue`). Link-like components take `asChild` for router links.
- **Icons**: the library ships none. Any 24px stroke icon works; lucide-react matches best. In HTML, give inline SVGs `class="bk-icon"`; in React, pass the icon element, and SVGs inside buttons, menu items and similar are sized for you.
