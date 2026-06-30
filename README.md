# Flight Deals Homework — Vue 3 / Nuxt Refactoring Challenge

This exercise is about modernising an existing Nuxt app while keeping the user-facing behaviour intact.

The repository intentionally contains outdated patterns, dead code, and a few broken pieces. Treat it like a legacy codebase that needs a careful refactor rather than a greenfield rebuild.

## What the app does

The app shows a list of flight deals with:

- destination cards with image and pricing information
- sorting by destination or price-related fields
- simple price-range filtering

## The task

Refactor the project to current Vue 3 / Nuxt conventions, deploy it to the web so it's publicly available (use free hosting solutions) and share the link with us.

### Requirements

1. Move the codebase to TypeScript.
   - Use TypeScript in component scripts and relevant project files.
   - Introduce shared types and use them consistently.
   - Avoid `any`.

2. Replace legacy component patterns with Composition API and `<script setup>`.
   - Remove Options API component definitions.
   - Use idiomatic Vue 3 reactivity and lifecycle patterns.

3. Extract reusable logic out of components.
   - Centralise deal-related state and UI logic in a composable.
   - Centralise price-formatting / savings-related logic in a composable.
   - Keep page and presentational components focused on rendering.

4. Modernise supporting utilities and integrations.
   - Type the existing pricing utilities properly.
   - Remove legacy global/plugin-based patterns where a direct composable or utility is a better fit.
   - Improve component APIs where typing is currently weak.

5. Add the missing currency-selection feature.
   - Add a currency selector for currencies HUF, EUR, GBP, PLN in the UI.
   - Convert displayed prices based on the selected currency.
   - The price formatting should become currency-aware (decimals, symbol placement)
   - Persist the selected currency alongside the existing user preferences.
   - Keep the implementation consistent with the rest of the refactor.

6. Finish the styling migration.
   - Make the project run cleanly with SCSS.
   - Consolidate styling in a maintainable way using SCSS features such as variables and nesting.

7. Clean up the repo as part of the refactor.
   - Remove dead code and obsolete assets that are no longer needed.
   - Keep the implementation clear and consistent with the existing UI.

## Constraints

- Do **not** change the intended visible behaviour of the app.
- Prefer focused, maintainable refactoring over large rewrites.
- Assume the codebase may contain stale hints or outdated implementation choices.

## What we expect in the result

- A working Nuxt app
- A TypeScript-based, Composition API-driven implementation
- Cleaner component boundaries
- Legacy patterns removed
- Currency selection implemented coherently
- Styling migrated cleanly to SCSS

## Business logic hint

For savings and price comparison logic, use the correct baseline for the user type:

- regular users compare **regular price** against **sale price**
- Discount Club users compare **sale price** against **DC price**

## Submission checklist

- [ ] The app starts locally
- [ ] Production build succeeds
- [ ] Components use modern Vue 3 patterns
- [ ] Shared types are used consistently
- [ ] Business logic has been extracted from components
- [ ] Currency selection works and persists correctly
- [ ] Dead code and obsolete assets have been removed
- [ ] The project is hosted publicly on the internet

Good luck.
