# Xourelm Fitness

A premium, mobile-first, dark fitness website built with React 19, TypeScript, TanStack Start (Vite), Tailwind CSS v4, Motion for React (Framer Motion), and Lucide icons.

## Run locally

```sh
bun install
bun run dev
```

## Customize

- Change `--primary` and `--primary-foreground` in `src/styles.css` to change the accent. Tokens are OKLCH colors.
- Edit `src/data/gym.ts` for the brand, programs, trainers, schedule, testimonials, and membership prices.
- Section presentation lives in `src/sections/fitness-sections.tsx`; navigation, hero, and footer live in the index route.
- Photography comes from Unsplash and is served through project asset pointers.

## Interactive features

Metric/imperial BMI calculation, seven-day class selection, program and coach detail dialogs, testimonial carousel, yearly membership pricing with 20% savings, accessible FAQ disclosures, validated join and newsletter forms, and developer-credit modal.

## Preview limitations

Join and newsletter forms validate locally; they do not send or store submissions. Selecting a class fills the join form but does not reserve a place. Connect a delivery service before collecting real requests. Prices, coaches, availability, testimonials, history, and membership figures are illustrative content for owner approval. Training images are not claimed to be genuine before/after transformations. The address and staffed hours remain unconfirmed. The Facebook link is the supplied developer link; other social destinations have not been provided.

## Tests

```sh
bunx vitest run --maxWorkers=2
```
