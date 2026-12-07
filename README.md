# MoMoneyMoProblems

A personal finance and budgeting web app built for college students. It helps them track what they earn and spend each month so they can make better day-to-day money decisions.

CS 1530 team project by the Super Cool Software Engineers: Graham Cohick, Nathan Morelli, Krish Batra, and Momrez Mohsin.

## Project overview

The app is a single page that shows the current month at a glance:

- **Spent this month**: the total of this month's expenses.
- **Total monthly income**: every income stream converted to a monthly amount.
- **Monthly budget**: total monthly income minus this month's expenses. It turns red when it goes below zero.

Below the summary are the expense list and the income list, where entries are added, edited, and deleted. Every change shows up in the lists and totals right away, without reloading the page.

Not built yet: setting an overall or per-category budget, savings goals, and user accounts. The full backlog is in [docs/user-stories.md](docs/user-stories.md).

## Tech stack

| Part | Technology |
|---|---|
| Language | TypeScript |
| Frontend | React 19, built with Vite, styled with Tailwind CSS |
| Backend and database | Convex (database, server functions, and live updates in one) |
| Tests | Vitest |
| Linting | ESLint |
| Continuous integration | GitHub Actions |

Planned in the design but not part of the current build: Convex Auth for sign-in, an AI assistant (Claude/Gemini through AWS Bedrock), and hosting on Vercel and Convex Cloud. See the diagrams in [docs/architecture](docs/architecture).

## Install and run

Prerequisites: Node.js 20.19+ or 22.12+, and npm. Works on macOS and Windows.

```
git clone https://github.com/MomrezNeemeri/CS1530_Project_1.git
cd CS1530_Project_1/App
npm install
npm run dev
```

`npm run dev` starts the Convex backend and the Vite frontend together, then opens the app in the browser. The first time, Convex asks whether to log in or continue without an account; either works.

The first run also creates `App/.env.local` (gitignored). You do not set these values by hand:

```
CONVEX_DEPLOYMENT
VITE_CONVEX_URL
VITE_CONVEX_SITE_URL
```

The frontend reads `VITE_CONVEX_URL` to connect to Convex. If that file is missing, run `npm run dev` again from `App` so Convex can rewrite it.

### Other commands

Run these from the `App` folder:

| Command | What it does |
|---|---|
| `npm test` | Runs the unit tests |
| `npm run lint` | Type-checks and lints the code |
| `npm run build` | Builds the production frontend |

## Features

### Expenses

**Add an expense.** On the main page, click Add Expense. Enter a positive amount and choose a category (Food, Transportation, Entertainment, Housing, School, or Other). Date and location are optional; leave the date blank and it is saved as today. Click Confirm. The expense shows up in the list, and Spent this month and Monthly budget update right away. An expense dated in another month still appears in the list and does not change this month's totals.

**Edit an expense.** In the Expenses list, click Edit next to an expense. The row turns into a form that already holds the current amount, category, date, and location. Change any field and click Save. The same rules as adding apply: the amount must be a positive number, a category must be picked, and the date must be a real date. Clear the location box to remove the location. Moving an expense to a different month takes it out of this month's totals. Click Cancel to close the form without changing anything.

**Delete an expense.** In the Expenses list, click Delete next to an expense and confirm in the prompt. The expense disappears from the list and the totals recalculate right away. Canceling the prompt leaves the expense unchanged.

### Income

**Add an income stream.** Under Income, click Add Income. Enter a name, a positive amount per paycheck, and how often it is paid (weekly, biweekly, or monthly). Click Confirm. The stream shows up in the income list with its monthly equivalent, and Total monthly income updates right away. Weekly pay is converted with 52 paychecks a year (amount × 52 ÷ 12) and biweekly pay with 26 (amount × 26 ÷ 12), rounded to the cent; monthly pay is used as entered.

**Edit an income stream.** Each stream in the income list has an Edit button. Click it and the stream turns into a form with its current name, amount, and frequency filled in. Change any of them and click Save; the stream and Total monthly income update right away. Click Cancel to close the form and leave the stream as it was.

**Delete an income stream.** Each stream in the income list has a Delete button. Click it and confirm in the prompt to remove the stream. The stream disappears from the list and Total monthly income recalculates right away. Canceling the prompt leaves the stream unchanged.

In every form, a missing required field or an amount that is not a positive number shows an error message, and nothing is saved.

## Repository layout

```
App/                  the application
  src/                React frontend (pages, forms, money helpers, unit tests)
  convex/             Convex backend (database schema, queries, mutations)
.github/workflows/    CI pipeline
docs/
  architecture/       subsystem and deployment diagrams
  sprints/            sprint documents
  user-stories.md     product backlog
scripts/
  stories_to_github.py  creates GitHub issues from the user stories
```

## Development workflow

- All work happens on a branch off `main`, named `feature/<description>`, `bug/<description>`, or `docs/<description>`.
- Changes reach `main` only through a pull request that a teammate reviews.
- CI ([.github/workflows/ci.yml](.github/workflows/ci.yml)) runs on every pull request to `main`: install, type-check, lint, unit tests, and build.

## Team and contributions

| Member | Contributions |
|---|---|
| Graham Cohick | Add an income stream (US4), edit an income stream (US5), initial Convex setup, README cleanup |
| Nathan Morelli | Add an expense (US1), CI pipeline, delete an income stream (US6), monthly budget overview fix |
| Krish Batra | Edit an expense (US2) |
| Momrez Mohsin | Delete an expense (US3), deployment diagram |

## Use of AI

Generative AI tools were used to help write code, tests, and drafts of this README. Team members reviewed the output and can explain the code merged under their names.
