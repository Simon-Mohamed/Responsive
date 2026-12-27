# Responsive Web Design: 3-day ITI course

Slides at `/day-1`, `/day-2`, `/day-3`. Deep link with `?slide=<id>`; `/` opens Day 1.
Keys: arrows / Space / PageUp / PageDown, Home, End, F (present), G (overview), ? (shortcuts).

## Visual identity

Ported from the ITI JavaScript deck (`Simon-Mohamed/screenshot-perfect`): `src/presentation/`
and the `.slide-*` / `.ls-*` rules in `src/styles.css`. Slides are a 1920x1080 canvas;
portrait phones reflow instead.

## Day 1

`/day-1` is the CSS course deck, unchanged: slides in `src/css-deck/slides/` and
`src/css-deck.css` are adapted from `iti-css-slides`; the editorial identity is in `src/css-deck/editorial.css`. Order is set in
`src/css-deck/frames.tsx`; `?slide=N` counts build steps. The sections below cover Days 2 and 3.

## Structure

- `src/content/` one file per day (the only place to add course material)
- `src/components/slides/` templates, `CodeExample`, `ViewportDemo`
- `src/presentation/` shell, navigation, slide frame

## Add a slide

Append to the day's `slides` array, with a unique id that never changes:

```tsx
lesson("d1-my-topic", "My topic", () => <Concept lead="..." />);
```

Also: `cover`, `section`, and `Rules`, `Comparison`, `Practice`, `Devices`, `CodeExample`,
`ViewportDemo`. For reveals pass `{ steps: n }` and use the `step` argument.

## Add a day

Create `src/content/day-4.tsx` and add it to `days` in `src/content/index.ts`.

## Checks

`bun run test && bun run lint && bun run build`

This repository is connected to Lovable: see `AGENTS.md` and never rewrite published history.
