# Responsive Web Design: 3-day ITI course

Slides at `/day-1`, `/day-2`, `/day-3`. Deep link with `?slide=<id>`; `/` opens Day 1.
Keys: arrows / Space / PageUp / PageDown, Home, End, F (fullscreen).

## Structure

- `src/content/` slide data, one file per day (the only place to add course material)
- `src/components/slides/` templates, `CodeExample`, `ViewportDemo`
- `src/components/deck/Deck.tsx` navigation, progress, 16:9 scaling and small-screen reflow
- `src/routes/$day.tsx` one route serving every day

## Add a slide

Append to the day's `slides` array; order in the array is order on screen.

```tsx
{ id: "d1-my-topic", title: "My topic", render: () => <Concept lead="..." /> }
```

Ids must be unique and stable. For progressive reveal set `steps: n` and use
`render: (step) => <Reveal show={step > 0}>...</Reveal>`.
Templates: `Cover`, `Section`, `Concept`, `Comparison`, `Devices`, `Practice`, `Recap`,
`CodeExample` (tabs, `preview`, `editable` with Run/Reset), `ViewportDemo`.
Any React node also works. A slide is 1280x720; split content rather than letting it overflow,
and check it on a phone too.

## Add a day

Create `src/content/day-4.tsx` and add it to `days` in `src/content/index.ts`.

## Checks

`bun run test && bun run lint && bun run build`

This repository is connected to Lovable: see `AGENTS.md` and never rewrite published history.
