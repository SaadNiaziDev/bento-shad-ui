---
title: Masonry
description: Cards of different heights in balanced columns, for galleries, notes and testimonials.
group: Layout
---

```html preview full
<div
    class="bk-masonry"
    style="--columns: 3; --column-min: 160px"
>
    <article class="bk-tile">
        <h3 class="bk-tile-title">Alfama at dusk</h3>
        <p class="bk-tile-description">
            Tiled walls, washing lines and the river below.
        </p>
    </article>
    <article class="bk-tile">
        <h3 class="bk-tile-title">Pastéis de nata</h3>
    </article>
    <article class="bk-tile">
        <h3 class="bk-tile-title">Tram 28</h3>
        <p class="bk-tile-description">
            Get on at Martim Moniz before nine and you'll find a seat. Later it
            fills with people going the whole way round.
        </p>
    </article>
    <article class="bk-tile">
        <h3 class="bk-tile-title">LX Factory</h3>
        <p class="bk-tile-description">Bookshops in an old print works.</p>
    </article>
    <article class="bk-tile">
        <h3 class="bk-tile-title">Miradouro da Graça</h3>
    </article>
    <article class="bk-tile">
        <h3 class="bk-tile-title">Belém</h3>
        <p class="bk-tile-description">
            The tower, the monastery, and a queue worth joining.
        </p>
    </article>
</div>
```

Items fill the first column from top to bottom, then the next. The layout uses CSS columns, so it needs no script and works in every current browser.

## Usage

```tsx
import { Masonry, Tile, TileTitle } from 'bento-shad-ui/react';

<Masonry
    columns={3}
    columnMin="220px"
>
    {notes.map((n) => (
        <Tile key={n.id}>
            <TileTitle>{n.title}</TileTitle>
        </Tile>
    ))}
</Masonry>;
```

`columns` is the most columns; fewer are used when a column would be narrower than `columnMin`, down to one on phones.

### HTML

Set `--columns`, `--column-min` and `--gap` on `.bk-masonry`. Children are kept whole and never split across columns.

## When to use it

Use masonry when the order of items doesn't matter, such as photos, quotes or saved places. Reading order and Tab order go down each column, not across rows, so a list that is sorted (newest first, by price) belongs in a [Bento grid](bento-grid.md) or a [List](list.md) instead.

## API

<!-- props: MasonryProps -->

## Accessibility

- Screen readers and the Tab key follow the source order, which runs down the first column, then the second. Visually the items look like rows, so keep the order meaningless or use a grid.
