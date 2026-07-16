# React Cafe

A small feedback widget for a café. Visitors rate their experience as **Good**, **Neutral**, or **Bad**, and the app
instantly shows updated vote counts, the total number of votes, and the percentage of positive feedback.

Built with React, TypeScript, and Vite as part of a homework assignment on component architecture, lifting state up,
computed values, conditional rendering, and typed props.

## Live demo

Deployed on Vercel: [02-react-cafe-chi-two.vercel.app](https://02-react-cafe-chi-two.vercel.app/)

## Tech stack

- [Vite](https://vite.dev/) — build tool
- [React 19](https://react.dev/) + TypeScript
- CSS Modules for styling
- [modern-normalize](https://github.com/sindresorhus/modern-normalize) for consistent cross-browser base styles
- ESLint + Prettier for linting and formatting

## Project structure

```
src/
├── components/
│   ├── App/           # Root component, owns the votes state
│   ├── CafeInfo/       # Café title and description
│   ├── VoteOptions/    # Good / Neutral / Bad / Reset buttons
│   ├── VoteStats/      # Vote statistics (shown once there is at least one vote)
│   └── Notification/   # "No feedback yet" message
└── types/
    └── votes.ts        # Shared Votes and VoteType types
```

Each component lives in its own folder with a `.tsx` file and a matching `.module.css` file.

## How it works

- `App` holds the single source of truth: a `votes` state object (`{ good, neutral, bad }`).
- `VoteOptions` calls `onVote` (typed with `VoteType`) when a rating button is clicked, and `onReset` when the votes are
  cleared. The Reset button is only shown once there is at least one vote (`canReset`).
- `totalVotes` and `positiveRate` are not stored in state — they are derived from `votes` on every render and passed
  down to `VoteStats` as props.
- While there are no votes yet, `App` renders `Notification` instead of `VoteStats`.

## Getting started

Install dependencies:

```bash
npm install
```

Run the dev server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Lint and format:

```bash
npm run lint
npm run format
```
